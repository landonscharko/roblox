"""Moses: The Exodus - vertical TikTok shots, rendered in EEVEE.

    blender -b -noaudio --python scripts/exodus.py -- shot=4 dur=9 w=720 h=1280 render=1
    shot: 1 bush, 2 pharaoh, 3 passover, 4 sea parts, 5 walls of water, 6 sinai
    render=0 renders three test stills (start, middle, end); render=1 renders every frame
"""
import bpy, sys, os, math, random, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "lib"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import reset, arg, ROOT
from mathutils import Vector, Quaternion, Euler
import character as ch
import cinema as cn

SHOT = arg("shot", "1")
FPS = 24
DUR = float(arg("dur", 8))
W, H = int(arg("w", 720)), int(arg("h", 1280))
N = int(round(DUR * FPS))
sc = reset()
sc.frame_start, sc.frame_end = 1, N
cn.render_setup(sc, W, H, FPS, engine=arg("engine", "CYCLES"), samples=int(arg("samples", 14)), motion_blur=False)
if sc.render.engine == "CYCLES":   # Cycles on this CPU is ~10x faster than EEVEE (software GL)
    c = sc.cycles
    c.use_adaptive_sampling = True; c.adaptive_threshold = 0.03
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 4
    c.volume_bounces = 0; c.transparent_max_bounces = 10
    c.use_animated_seed = True
    sc.render.use_persistent_data = True
random.seed(7)


# ------------------------------------------------------------------ helpers
def fcurves(ob):
    a = ob.animation_data.action
    if hasattr(a, "fcurves"):
        try:
            return a.fcurves
        except Exception:
            pass
    from bpy_extras import anim_utils
    return anim_utils.action_get_channelbag_for_slot(a, ob.animation_data.action_slot).fcurves


def key(ob, path, frames_vals, interp="BEZIER"):
    for f, v in frames_vals:
        setattr(ob, path, v) if not isinstance(v, (int, float)) or path != "energy" else None
        if path == "energy":
            ob.energy = v
        ob.keyframe_insert(path, frame=f)
    if interp != "BEZIER":
        for fc in fcurves(ob):
            if fc.data_path == path:
                for kp in fc.keyframe_points:
                    kp.interpolation = interp


def noise_mod(ob, path, index, strength, scale=8.0, phase=None):
    for fc in fcurves(ob):
        if fc.data_path == path and fc.array_index == index:
            m = fc.modifiers.new("NOISE"); m.strength = strength; m.scale = scale
            m.phase = phase if phase is not None else random.uniform(0, 100)


def pose(p, fr, origin, fwd, rh=None, lh=None, look=None, crouch=0.0, breathe=0.0):
    """Key a standing pose. Hand positions are in the person's own space: x left, y back, z up."""
    F = p.frame_of(Vector(origin), Vector(fwd)); Rf = F.to_quaternion()
    rig = p.rig
    rest = {n: rig.data.bones[n].matrix_local.copy() for n in ("hips", "foot.L", "foot.R", "hand.L", "hand.R")}
    p._key(p.ctl["pelvis"], fr, F @ (rest["hips"].translation + Vector((0, 0, -crouch + breathe))),
           Rf @ rest["hips"].to_quaternion())
    for s in "LR":
        p._key(p.ctl["foot." + s], fr, F @ rest["foot." + s].translation, Rf @ rest["foot." + s].to_quaternion())
        p._key(p.ctl["knee." + s], fr, F @ (p.J["knee." + s] + Vector((0, -0.6, 0))))
    cy = p.J["chest"].y
    for s, sg, h in (("L", 1, lh), ("R", -1, rh)):
        if h is None:
            h = (-0.24, cy - 0.20, 1.02) if (s == "R" and p.staff) else (sg * 0.25, cy + 0.01, 0.86)
        p._key(p.ctl["hand." + s], fr, F @ Vector(h), Rf @ rest["hand." + s].to_quaternion())
        p._key(p.ctl["elbow." + s], fr, F @ (p.J["elbow." + s] + Vector((sg * 0.2, 0.45, 0))))
    p._key(p.ctl["look"], fr, Vector(look) if look is not None else F @ Vector((0, -4, 1.55)))


def idle(p, f0, f1, origin, fwd, **kw):
    """Standing with slow breathing so nobody freezes."""
    for f in range(f0, f1 + 1, 24):
        pose(p, f, origin, fwd, breathe=0.006 * math.sin(f / 24 * 2.2), **kw)


_pawn_lib = []


def pawn_lib():
    if _pawn_lib:
        return _pawn_lib
    cols = [((0.55, 0.45, 0.33), (0.80, 0.74, 0.62)), ((0.42, 0.33, 0.25), (0.62, 0.55, 0.45)),
            ((0.62, 0.57, 0.47), (0.35, 0.30, 0.40)), ((0.36, 0.30, 0.32), (0.80, 0.76, 0.66)),
            ((0.52, 0.27, 0.20), (0.70, 0.64, 0.52)), ((0.27, 0.32, 0.40), (0.78, 0.72, 0.60))]
    skin = ch.flat("pawn_skin", (0.45, 0.30, 0.21), rough=0.5)
    for i, (robe, head) in enumerate(cols):
        mr = ch.pbr(f"pawn_robe{i}", "rough_linen", tint=robe, scale=5, lum=1.8)
        mh = ch.pbr(f"pawn_head{i}", "rough_linen", tint=head, scale=6, lum=1.8)
        parts = []
        bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=0.27, radius2=0.17, depth=1.30, location=(0, 0, 0.65))
        b = bpy.context.object; b.data.materials.append(mr); parts.append(b)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.2, location=(0, 0, 1.30))
        sh = bpy.context.object; sh.scale = (1.15, 0.8, 0.45); sh.data.materials.append(mr); parts.append(sh)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.115, location=(0, -0.01, 1.53))
        hd = bpy.context.object; hd.data.materials.append(skin); parts.append(hd)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.13, location=(0, 0.02, 1.56))
        hc = bpy.context.object; hc.scale = (1.0, 1.05, 1.15); hc.data.materials.append(mh); parts.append(hc)
        bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=0.19, radius2=0.12, depth=0.35, location=(0, 0.05, 1.38))
        dr = bpy.context.object; dr.data.materials.append(mh); parts.append(dr)
        for o in parts:
            o.select_set(True)
        bpy.context.view_layer.objects.active = b
        bpy.ops.object.join(); bpy.ops.object.shade_smooth()
        b.name = f"pawn{i}"; b.location.z = -1000; b.hide_render = True
        _pawn_lib.append(b)
        for o in bpy.context.view_layer.objects:
            o.select_set(False)
    return _pawn_lib


def crowd(n, area, z_of=None, walk=None, seed=1, scale=(0.9, 1.08), face=None, avoid=None, f1=None):
    """Simple robed figures. walk=(dx,dy) metres per second makes them walk with a bob."""
    random.seed(seed)
    lib = pawn_lib()
    out = []
    if z_of == "scene":                              # stand on whatever surface is below
        dg = bpy.context.evaluated_depsgraph_get()
        def z_of(x, y):
            o = Vector((x, y, 200))
            for _ in range(8):
                hit, loc, nrm, idx, ob, mtx = sc.ray_cast(dg, o, Vector((0, 0, -1)))
                if not hit:
                    return 0.0
                if ob.name.startswith(("haze", "smoke", "pawn", "dust")) or ob.hide_render:
                    o = loc - Vector((0, 0, 0.01)); continue
                return loc.z
            return 0.0
    elif z_of is not None and not callable(z_of):     # an object: stand on its surface
        from mathutils.bvhtree import BVHTree
        _b = BVHTree.FromObject(z_of, bpy.context.evaluated_depsgraph_get())
        z_of = lambda x, y, _b=_b: (_b.ray_cast(Vector((x, y, 60)), Vector((0, 0, -1)))[0] or Vector((0, 0, 0))).z
    while len(out) < n:
        x = random.uniform(area[0], area[1]); y = random.uniform(area[2], area[3])
        if avoid and any(math.hypot(x - a, y - b) < r for a, b, r in avoid):
            continue
        src = random.choice(lib)
        o = src.copy(); o.data = src.data; sc.collection.objects.link(o); o.hide_render = False
        s = random.uniform(*scale); o.scale = (s, s, s * random.uniform(0.95, 1.05))
        z = z_of(x, y) if z_of else 0.0
        o.location = (x, y, z)
        yaw = math.atan2(walk[1], walk[0]) - math.pi / 2 if walk else (face if face is not None else random.uniform(0, 6.28))
        o.rotation_euler = (0, 0, yaw + random.uniform(-0.15, 0.15) + (math.pi if not walk else 0))
        if walk:
            sp = random.uniform(0.8, 1.2)
            end = f1 or N
            o.keyframe_insert("location", frame=1)
            o.location = (x + walk[0] * sp * end / FPS, y + walk[1] * sp * end / FPS, z)
            o.keyframe_insert("location", frame=end)
            for fc in fcurves(o):
                for kp in fc.keyframe_points:
                    kp.interpolation = "LINEAR"
                if fc.array_index == 2:
                    m = fc.modifiers.new("FNGENERATOR"); m.function_type = "SIN"; m.amplitude = 0.025
                    m.phase_multiplier = 2 * math.pi * 1.8 / FPS; m.phase_offset = random.uniform(0, 6.28)
                    m.use_additive = True
        out.append(o)
    return out


def emit(name, rgb, strength):
    m = bpy.data.materials.new(name)
    bs = m.node_tree.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value = (0, 0, 0, 1)
    bs.inputs["Emission Color"].default_value = (*rgb, 1)
    bs.inputs["Emission Strength"].default_value = strength
    return m


def flame_mat(name="flame", strength=18.0):
    """Animated flame: 4D noise shapes it, vertical gradient fades the top, transparent elsewhere."""
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.noise_dimensions = "4D"
    nz.inputs["Scale"].default_value = 4.5; nz.inputs["Detail"].default_value = 4; nz.inputs["Roughness"].default_value = 0.6
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1, 1, 0.45)
    nt.links.new(tc.outputs["Object"], mp.inputs[0]); nt.links.new(mp.outputs[0], nz.inputs[0])
    sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    fade = nt.nodes.new("ShaderNodeMapRange"); fade.inputs["From Min"].default_value = 0.0; fade.inputs["From Max"].default_value = 1.0
    fade.inputs["To Min"].default_value = 0.35; fade.inputs["To Max"].default_value = -0.55
    nt.links.new(sep.outputs[2], fade.inputs[0])
    base = nt.nodes.new("ShaderNodeMapRange"); base.inputs["From Min"].default_value = 0.0; base.inputs["From Max"].default_value = 0.22
    base.inputs["To Min"].default_value = -0.7; base.inputs["To Max"].default_value = 0.0
    nt.links.new(sep.outputs[2], base.inputs[0])
    add0 = nt.nodes.new("ShaderNodeMath"); add0.operation = "ADD"
    nt.links.new(fade.outputs[0], add0.inputs[0]); nt.links.new(base.outputs[0], add0.inputs[1])
    add = nt.nodes.new("ShaderNodeMath"); add.operation = "ADD"
    nt.links.new(nz.outputs[0], add.inputs[0]); nt.links.new(add0.outputs[0], add.inputs[1])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    cr = ramp.color_ramp
    cr.elements[0].position = 0.62; cr.elements[0].color = (0, 0, 0, 0)
    cr.elements[1].position = 0.95; cr.elements[1].color = (1, 1, 1, 1)
    e = cr.elements.new(0.74); e.color = (0.35, 0.35, 0.35, 1)
    nt.links.new(add.outputs[0], ramp.inputs[0])
    col = nt.nodes.new("ShaderNodeValToRGB")
    cc = col.color_ramp
    cc.elements[0].position = 0.0; cc.elements[0].color = (1.0, 0.25, 0.03, 1)
    cc.elements[1].position = 1.0; cc.elements[1].color = (1.0, 0.92, 0.6, 1)
    nt.links.new(ramp.outputs[0], col.inputs[0])
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = strength
    nt.links.new(col.outputs[0], em.inputs[0])
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(ramp.outputs[1], mix.inputs[0]); nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0])
    nz.inputs["W"].default_value = 0.0; nz.inputs["W"].keyframe_insert("default_value", frame=1)
    nz.inputs["W"].default_value = DUR * 1.6; nz.inputs["W"].keyframe_insert("default_value", frame=N)
    try:
        fcs = m.node_tree.animation_data.action
        from bpy_extras import anim_utils
        cb = anim_utils.action_get_channelbag_for_slot(fcs, m.node_tree.animation_data.action_slot)
        for fc in cb.fcurves:
            for kp in fc.keyframe_points:
                kp.interpolation = "LINEAR"
    except Exception:
        pass
    for attr, val in (("surface_render_method", "BLENDED"), ("blend_method", "BLEND")):
        if hasattr(m, attr):
            try:
                setattr(m, attr, val)
            except Exception:
                pass
    return m


def fire(loc, size=1.0, n=7, light=800, color=(1.0, 0.55, 0.2), seed=3):
    random.seed(seed)
    fm = flame_mat(strength=9)
    objs = []
    for i in range(n):
        r = size * random.uniform(0.10, 0.20)
        h = size * random.uniform(1.0, 2.0)
        bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=r, radius2=r * 0.05, depth=h, end_fill_type="NOTHING",
                                        location=(loc[0] + random.uniform(-0.45, 0.45) * size,
                                                  loc[1] + random.uniform(-0.45, 0.45) * size, loc[2] + h / 2 + random.uniform(0, 0.5) * size))
        o = bpy.context.object; o.data.materials.append(fm); o.visible_shadow = False
        objs.append(o)
    ld = bpy.data.lights.new("firelight", "POINT"); ld.energy = light; ld.color = color; ld.shadow_soft_size = 0.4 * size
    lo = bpy.data.objects.new("firelight", ld); sc.collection.objects.link(lo); lo.location = (loc[0], loc[1], loc[2] + 0.7 * size)
    ld.keyframe_insert("energy", frame=1)
    ad = ld.animation_data
    from bpy_extras import anim_utils
    try:
        fcs = ad.action.fcurves
    except Exception:
        fcs = anim_utils.action_get_channelbag_for_slot(ad.action, ad.action_slot).fcurves
    m = fcs[0].modifiers.new("NOISE"); m.strength = light * 0.5; m.scale = 2.5
    return objs, lo


def cam_path(cam, keys, aim_keys, focus_keys=None):
    """keys/aim_keys: (frame, (x,y,z)). Camera looks at the aim point; bezier-smoothed."""
    tgt = bpy.data.objects.new("cam_aim", None); sc.collection.objects.link(tgt)
    for f, p in keys:
        cam.location = p; cam.keyframe_insert("location", frame=f)
    for f, p in aim_keys:
        tgt.location = p; tgt.keyframe_insert("location", frame=f)
    cam.rotation_mode = "XYZ"
    tc = cam.constraints.new("TRACK_TO"); tc.target = tgt; tc.track_axis = "TRACK_NEGATIVE_Z"; tc.up_axis = "UP_Y"
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = tgt if focus_keys is None else focus_keys
    return tgt


def light(kind, loc, energy, color=(1, 1, 1), size=1.0, rot=None, name="L"):
    ld = bpy.data.lights.new(name, kind); ld.energy = energy; ld.color = color
    if kind == "AREA":
        ld.size = size
    elif kind in ("POINT", "SPOT"):
        ld.shadow_soft_size = size
    lo = bpy.data.objects.new(name, ld); sc.collection.objects.link(lo); lo.location = loc
    if rot:
        lo.rotation_euler = rot
    return lo


def water_mat(name="water", alpha=0.92, emit_s=0.35, spec=0.7):
    m = bpy.data.materials.new(name)
    nt = m.node_tree; bs = nt.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value = (0.008, 0.06, 0.09, 1)
    bs.inputs["Roughness"].default_value = 0.03
    bs.inputs["Specular IOR Level"].default_value = spec
    bs.inputs["Emission Color"].default_value = (0.02, 0.22, 0.28, 1)
    bs.inputs["Emission Strength"].default_value = emit_s
    bs.inputs["Alpha"].default_value = alpha
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 0.35; nz.inputs["Detail"].default_value = 8
    nt.links.new(tc.outputs["Object"], nz.inputs[0])
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.45
    nt.links.new(nz.outputs[0], bp.inputs["Height"]); nt.links.new(bp.outputs[0], bs.inputs["Normal"])
    # brighter, foamy near the top of a wall
    sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    rmp = nt.nodes.new("ShaderNodeValToRGB"); rmp.color_ramp.elements[0].position = 0.75
    rmp.color_ramp.elements[0].color = (0.008, 0.06, 0.09, 1); rmp.color_ramp.elements[1].color = (0.6, 0.75, 0.78, 1)
    rmp.color_ramp.elements[0].position = 0.88
    nt.links.new(sep.outputs[2], rmp.inputs[0]); nt.links.new(rmp.outputs[0], bs.inputs["Base Color"])
    if alpha < 1:
        for attr, val in (("surface_render_method", "BLENDED"), ("blend_method", "BLEND")):
            if hasattr(m, attr):
                try:
                    setattr(m, attr, val)
                except Exception:
                    pass
    return m


def water_wall(y, side, length=260, height=32, x0=-250, x1=8, rise=(1, 60), mat=None, crest_mat=None):
    """A wall of water standing along x at y, face toward the channel. Rises over the frame range."""
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=260, y_subdivisions=40, size=1)
    o = bpy.context.object; o.name = f"wall_{side}"
    o.scale = (x1 - x0, height, 1); bpy.ops.object.transform_apply(scale=True)
    o.rotation_euler = (math.pi / 2, 0, 0); bpy.ops.object.transform_apply(rotation=True)
    for v in o.data.vertices:      # bottom at z=0, wall leans back slightly as it rises
        v.co.z += height / 2
        v.co.y = side * (v.co.z / height) ** 2 * 4.0
    bpy.ops.object.transform_apply()
    o.location = ((x0 + x1) / 2, y, -0.6)
    tex = bpy.data.textures.new("wall_waves", "CLOUDS"); tex.noise_scale = 1.6; tex.noise_depth = 4
    ctl = bpy.data.objects.new("wall_wave_space", None); sc.collection.objects.link(ctl)
    ctl.keyframe_insert("location", frame=1); ctl.location = (6, 0, 9 * DUR / 8); ctl.keyframe_insert("location", frame=N)
    d = o.modifiers.new("waves", "DISPLACE"); d.texture = tex; d.strength = 0.7 * side; d.direction = "Y"
    d.texture_coords = "OBJECT"; d.texture_coords_object = ctl
    o.data.materials.append(mat or water_mat())
    bpy.ops.object.shade_smooth()
    o.scale.z = 0.02; o.keyframe_insert("scale", frame=rise[0])
    o.scale.z = 1.0; o.keyframe_insert("scale", frame=rise[1])
    return o


def save_and_render(name, test_frames=None):
    out = os.path.join(ROOT, "renders", name)
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "fps.txt"), "w") as f:
        f.write(str(FPS))
    if arg("render", "0") == "1":
        fs = int(arg("start_frame", 1)); fe = int(arg("end_frame", N))
        sc.frame_start, sc.frame_end = fs, fe
        sc.render.filepath = os.path.join(out, "f_")
        sc.render.use_overwrite = False      # resume: keep frames already rendered
        t = time.time()
        bpy.ops.render.render(animation=True)
        print("CHECK rendered", fe - fs + 1, "frames in", round(time.time() - t), "s")
    else:
        for f in (test_frames or [int(x) for x in arg("frames", str(N // 2)).split(",")]):
            sc.frame_set(f)
            sc.render.filepath = os.path.join(ROOT, "stills", f"{name}_test_{f:04d}.png")
            t = time.time()
            bpy.ops.render.render(write_still=True)
            print("CHECK still", f, round(time.time() - t, 1), "s")
            print("SAVED", sc.render.filepath)


# ------------------------------------------------------------------ shots
def shot_bush():
    """Dusk in a red granite wadi. Moses walks up to a thornbush that burns and is not consumed."""
    cn.sky(sc, "klippad_sunrise_2", strength=0.12, sun_elev=3, sun_az=110, sun_strength=1.6, sun_color=(1.0, 0.55, 0.3), hdri_rot=60)
    cn.haze(sc, density=0.0025, color=(0.95, 0.75, 0.6), size=(260, 260, 40))
    g = cn.desert_ground(size=160, res=180, amp=0.45, seed=11)
    cn.mountains(n=7, dist=(120, 190), seed=3, az=(60, 300))
    rocks = cn.load_gltf("namaqualand_boulder_02") + cn.load_gltf("namaqualand_boulder_05")
    shrubs = cn.load_gltf("shrub_02") + cn.load_gltf("dry_branches_medium_01")
    cn.scatter(rocks, g, 18, (-25, 25, -25, 25), scale=(0.08, 0.25), seed=4, avoid=[(0, 0, 6)])
    cn.scatter(shrubs[:1], g, 14, (-25, 25, -25, 25), scale=(0.6, 1.0), seed=8, avoid=[(0, 0, 5), (5, 2.5, 4)])
    bush_at = Vector((-3.2, 0.0, 0.0))
    ledge = cn.scatter(rocks, g, 1, (bush_at.x - 0.01, bush_at.x + 0.01, -0.01, 0.01), scale=(0.16, 0.16), seed=2)[0]
    bush = cn.scatter(shrubs[:1], g, 1, (bush_at.x - 0.01, bush_at.x + 0.01, -0.01, 0.01), scale=(1.5, 1.5), seed=3)[0]
    bush.location.z += 0.55
    fire((bush_at.x, bush_at.y, bush.location.z + 0.1), size=1.2, n=16, light=1600)
    # sheep and goats grazing behind
    sheep = []
    wool = ch.pbr("wool", "hessian_230", tint=(0.92, 0.88, 0.80), scale=8, lum=1.6)
    goat = ch.flat("goat", (0.06, 0.05, 0.05), rough=0.7)
    for i in range(14):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.32)
        b = bpy.context.object; b.scale = (1.0, 0.6, 0.55)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.12, location=(0.38, 0, 0.12))
        hd = bpy.context.object
        parts = [b, hd]
        for leg in ((0.2, 0.12), (0.2, -0.12), (-0.2, 0.12), (-0.2, -0.12)):
            bpy.ops.mesh.primitive_cylinder_add(radius=0.035, depth=0.35, location=(leg[0], leg[1], -0.28))
            parts.append(bpy.context.object)
        for o in bpy.context.view_layer.objects:
            o.select_set(False)
        for o in parts:
            o.select_set(True)
        bpy.context.view_layer.objects.active = b; bpy.ops.object.join(); bpy.ops.object.shade_smooth()
        b.data.materials.append(wool if i % 3 else goat)
        x, y = random.uniform(5, 16), random.uniform(-9, -3)
        b.location = (x, y, 0.45); b.rotation_euler.z = random.uniform(0, 6.28)
        sheep.append(b)
    for o in bpy.context.view_layer.objects:
        o.select_set(False)
    moses = ch.Person("moses", robe=(0.62, 0.52, 0.40), headcloth=(0.80, 0.74, 0.62),
                      beard=(0.80, 0.78, 0.74), beard_len=0.09, staff=True)
    stop = int(N * 0.62)
    moses.walk((5.5, 0.6, 0), (-0.6, 0.05, 0), 0, (stop - 1) / FPS, FPS, look=(bush_at.x, 0, 1.4))
    idle(moses, stop + 6, N, (-0.6, 0.05, 0), (-1, 0, 0), look=(bush_at.x, 0, 1.2))
    cam = cn.camera(sc, lens=32, f_stop=2.8)
    cam_path(cam, [(1, (7.5, 3.2, 1.0)), (N, (2.3, 1.7, 1.15))],
             [(1, (2.0, 0.3, 1.3)), (stop, (-1.4, 0.1, 1.3)), (N, (-2.6, 0, 1.4))])
    return "exodus_s1_bush"


def shot_pharaoh():
    """A painted hall of columns; Moses and Aaron walk toward Pharaoh through shafts of light."""
    cn.sky(sc, "goegap_road", strength=0.15, sun_elev=58, sun_az=200, sun_strength=7.0, sun_color=(1.0, 0.86, 0.68), sun_angle=0.5)
    floor = ch.flat("floor", (0.58, 0.46, 0.32), rough=0.35, noise_bump=0.05)
    plaster = ch.flat("plaster", (0.62, 0.52, 0.38), rough=0.8, noise_bump=0.2)
    ceiling = ch.flat("ceiling", (0.05, 0.08, 0.22), rough=0.8)
    L, Wd, Hh = 44, 18, 11
    bpy.ops.mesh.primitive_plane_add(size=1); f = bpy.context.object; f.scale = (Wd, L, 1); f.data.materials.append(floor)
    for x in (-Wd / 2, Wd / 2):
        bpy.ops.mesh.primitive_cube_add(location=(x, 0, Hh / 2)); w = bpy.context.object; w.scale = (0.3, L / 2, Hh / 2)
        w.data.materials.append(plaster)
    bpy.ops.mesh.primitive_cube_add(location=(0, -L / 2, Hh / 2)); bw = bpy.context.object; bw.scale = (Wd / 2, 0.3, Hh / 2)
    bw.data.materials.append(plaster)
    # ceiling strips with gaps (clerestory) so sun shafts fall in
    for i in range(11):
        y = -L / 2 + i * 4.2 + 1.2
        bpy.ops.mesh.primitive_cube_add(location=(0, y, Hh)); c = bpy.context.object; c.scale = (Wd / 2, 1.5, 0.2)
        c.data.materials.append(ceiling)
    # columns: banded paint via height ramp
    cm = bpy.data.materials.new("column"); nt = cm.node_tree; bs = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Object"], sep.inputs[0])
    mth = nt.nodes.new("ShaderNodeMath"); mth.operation = "FRACT"; nt.links.new(sep.outputs[2], mth.inputs[0])
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 0.22
    nt.links.new(sep.outputs[2], mul.inputs[0]); nt.links.new(mul.outputs[0], mth.inputs[0])
    rp = nt.nodes.new("ShaderNodeValToRGB"); rp.color_ramp.interpolation = "CONSTANT"
    els = rp.color_ramp.elements
    els[0].color = (0.62, 0.45, 0.22, 1); els[1].position = 0.86; els[1].color = (0.08, 0.20, 0.45, 1)
    e = els.new(0.78); e.color = (0.10, 0.35, 0.22, 1); e2 = els.new(0.70); e2.color = (0.55, 0.12, 0.08, 1)
    e3 = els.new(0.62); e3.color = (0.62, 0.45, 0.22, 1)
    nt.links.new(mth.outputs[0], rp.inputs[0]); nt.links.new(rp.outputs[0], bs.inputs["Base Color"])
    bs.inputs["Roughness"].default_value = 0.75
    for x in (-5.5, 5.5):
        for i in range(9):
            y = 16 - i * 4.4
            bpy.ops.mesh.primitive_cylinder_add(radius=0.85, depth=Hh, vertices=32, location=(x, y, Hh / 2))
            c = bpy.context.object; c.data.materials.append(cm); bpy.ops.object.shade_smooth()
            bpy.ops.mesh.primitive_cone_add(radius1=0.95, radius2=1.35, depth=1.1, vertices=32, location=(x, y, Hh - 0.6))
            cap = bpy.context.object; cap.data.materials.append(cm)
    # dais and throne
    gold = ch.flat("gold", (0.85, 0.62, 0.22), rough=0.25); gold.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 1
    for i in range(4):
        bpy.ops.mesh.primitive_cube_add(location=(0, -15.5 - i * 0.6, 0.15 + i * 0.3)); s = bpy.context.object
        s.scale = (4.2 - i * 0.5, 1.6, 0.15 + i * 0.3); s.data.materials.append(plaster)
    bpy.ops.mesh.primitive_cube_add(location=(0, -18.6, 2.4)); t = bpy.context.object; t.scale = (0.75, 0.5, 1.2)
    t.data.materials.append(gold)
    # braziers
    for x, y in ((-3.2, -12), (3.2, -12), (-3.2, 2), (3.2, 2)):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.08, depth=1.0, location=(x, y, 0.5)); bpy.context.object.data.materials.append(gold)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.38, location=(x, y, 1.05)); bo = bpy.context.object; bo.scale.z = 0.45
        bo.data.materials.append(gold)
        fire((x, y, 1.1), size=0.45, n=4, light=180, seed=int(x * 10 + y))
    cn.haze(sc, density=0.035, color=(1.0, 0.88, 0.7), size=(Wd - 1, L - 1, Hh))
    sc.objects["haze"].location = (0, 0, Hh / 2 - 0.1)
    # court: guards with spears along the aisle, courtiers by the dais
    bronze = ch.flat("bronze", (0.55, 0.38, 0.2), rough=0.35)
    gs = crowd(14, (-4.2, 4.2, -14, 12), avoid=[(0, y, 2.6) for y in range(-14, 13, 2)], seed=3, face=0)
    for g in gs:
        g.rotation_euler.z = math.pi / 2 if g.location.x < 0 else -math.pi / 2
        bpy.ops.mesh.primitive_cylinder_add(radius=0.02, depth=2.6, location=(g.location.x + 0.3 * (1 if g.location.x < 0 else -1), g.location.y, 1.3))
        bpy.context.object.data.materials.append(bronze)
    pharaoh = ch.Person("pharaoh", robe=(0.88, 0.86, 0.80), headcloth=(0.10, 0.17, 0.50), belt=(0.85, 0.62, 0.22),
                        skin=(0.48, 0.32, 0.22), beard=(0.48, 0.32, 0.22), beard_len=0.004)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.17, minor_radius=0.04, location=(0, 0, 1.42))
    col = bpy.context.object; col.scale = (1, 0.85, 0.5); col.data.materials.append(gold)
    pharaoh._parent_bone(col, "chest")
    pz = 0.15 + 3 * 0.6 + 0.3   # top step
    idle(pharaoh, 1, N, (0, -17.6, 2.25), (0, 1, 0), look=(0, -6, 1.6))
    moses = ch.Person("moses", robe=(0.62, 0.52, 0.40), headcloth=(0.80, 0.74, 0.62),
                      beard=(0.80, 0.78, 0.74), beard_len=0.09, staff=True)
    aaron = ch.Person("aaron", robe=(0.30, 0.40, 0.38), headcloth=(0.70, 0.66, 0.58),
                      beard=(0.55, 0.53, 0.50), beard_len=0.06, staff=False)
    stop = int(N * 0.7)
    moses.walk((0.65, 9, 0), (0.65, -8.5, 0), 0, (stop - 1) / FPS, FPS, step=0.62, look=(0, -17.6, 3.6))
    aaron.walk((-0.65, 9.3, 0), (-0.65, -8.2, 0), 0, (stop - 1) / FPS, FPS, step=0.62, look=(0, -17.6, 3.6))
    idle(moses, stop + 6, N, (0.65, -8.5, 0), (0, -1, 0), look=(0, -17.6, 3.6))
    idle(aaron, stop + 6, N, (-0.65, -8.2, 0), (0, -1, 0), look=(0, -17.6, 3.6),
         rh=(-0.25, -0.35, 1.25))   # Aaron speaks with a raised hand
    cam = cn.camera(sc, lens=24, f_stop=4)
    cam_path(cam, [(1, (0.2, 13.5, 0.7)), (N, (0.1, -2.5, 1.1))],
             [(1, (0, 0, 1.8)), (N, (0, -17.6, 3.2))])
    return "exodus_s2_pharaoh"


def shot_passover():
    """Moonlit lane of mud-brick houses; blood on the doorposts; lamplight inside."""
    cn.sky(sc, "goegap_road", strength=0.035, sun_elev=35, sun_az=300, sun_strength=1.3,
           sun_color=(0.55, 0.68, 1.0), sun_angle=0.6)
    sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.02, 0.03, 0.06, 1)
    g = cn.desert_ground(size=120, res=120, amp=0.08, seed=2)
    mud = ch.pbr("mud", "coast_sand_01", tint=(0.72, 0.56, 0.40), scale=0.5, coords="Object", lum=1.5)
    dark = ch.flat("door_dark", (0.01, 0.008, 0.006), rough=0.9)
    lamp = emit("lamplight", (1.0, 0.45, 0.14), 1.1)
    blood = ch.flat("blood", (0.30, 0.01, 0.01), rough=0.25)
    random.seed(5)
    doors = []
    for side in (-1, 1):
        y = 0
        while y > -60:
            wdt = random.uniform(5, 7.5); hgt = random.uniform(2.8, 3.6)
            cx = side * (3.2 + 2.5); cy = y - wdt / 2
            bpy.ops.mesh.primitive_cube_add(location=(cx, cy, hgt / 2)); hb = bpy.context.object
            hb.scale = (2.5, wdt / 2 - 0.1, hgt / 2); hb.data.materials.append(mud)
            bv = hb.modifiers.new("bevel", "BEVEL"); bv.width = 0.12; bv.segments = 3
            # roof beams poking out
            for k in range(5):
                bpy.ops.mesh.primitive_cylinder_add(radius=0.07, depth=5.6, location=(cx, cy - wdt / 2 + 0.5 + k * (wdt - 1) / 4, hgt - 0.2),
                                                    rotation=(0, math.pi / 2, 0))
                bpy.context.object.data.materials.append(ch.flat("beam", (0.2, 0.14, 0.09), rough=0.8))
            # doorway on the lane side
            fx = side * 3.2
            dy = cy + random.uniform(-0.8, 0.8)
            lit = random.random() < 0.65
            bpy.ops.mesh.primitive_cube_add(location=(fx - side * 0.01, dy, 1.0)); d = bpy.context.object
            d.scale = (0.02, 0.5, 1.0); d.data.materials.append(lamp if lit else dark)
            if lit:   # lamplight spilling out of the doorway onto the lane
                light("AREA", (fx - side * 0.15, dy, 1.0), 60, (1.0, 0.55, 0.22), size=0.9,
                      rot=(0, math.radians(-90 * side), 0))
            for (ox, oz, sy, sz) in ((0, 2.06, 0.62, 0.06), (0, 1.0, 0.07, 1.0)):
                for yy in ((dy,) if sz < 0.5 else (dy - 0.56, dy + 0.56)):
                    bpy.ops.mesh.primitive_cube_add(location=(fx - side * 0.03, yy, oz)); b = bpy.context.object
                    b.scale = (0.012, sy, sz if sz < 0.5 else 0.9); b.data.materials.append(blood)
            doors.append((fx, dy))
            y -= wdt + random.uniform(0.2, 1.2)
    # a father marking his door with the hyssop
    fx, dy = doors[2]
    father = ch.Person("father", robe=(0.45, 0.38, 0.30), headcloth=(0.62, 0.56, 0.46), beard=(0.12, 0.09, 0.07))
    side = 1 if fx > 0 else -1
    origin = (fx - side * 0.75, dy + 0.25, 0)
    fwd = (side, 0, 0)
    for f in range(1, N + 1, 12):
        up = 0.5 + 0.5 * math.sin(f / FPS * 3.0)
        pose(father, f, origin, fwd, rh=(-0.12, -0.55, 1.55 + 0.45 * up), look=(fx, dy, 1.9))
    cn.haze(sc, density=0.012, color=(0.7, 0.8, 1.0), size=(60, 140, 20))
    cam = cn.camera(sc, lens=30, f_stop=2.8)
    cam_path(cam, [(1, (0.4, 8, 1.6)), (N, (-0.4, dy + 5.0, 1.5))],
             [(1, (0.5, -10, 1.5)), (N, (fx * 0.6, dy, 1.6))])
    return "exodus_s3_passover"


def sea_parting(walk_through=False):
    """The sea along -x. The channel opens between two walls of water at y = +-12."""
    half = 12.0
    rise = (int(N * 0.12), int(N * 0.92)) if not walk_through else (1, 2)
    if walk_through:
        cn.sky(sc, "klippad_sunrise_2", strength=0.45, sun_elev=4, sun_az=270, sun_strength=3.0,
               sun_color=(1.0, 0.72, 0.5), hdri_rot=180)
    else:
        cn.sky(sc, "goegap_road", strength=0.05, sun_elev=25, sun_az=200, sun_strength=0.5,
               sun_color=(0.55, 0.68, 1.0))
        sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.012, 0.02, 0.045, 1)
        # the pillar of fire stands behind Israel: a big warm light behind and above the camera
        light("AREA", (30, 6, 30), 70000, (1.0, 0.55, 0.22), size=12, rot=(0, math.radians(55), 0), name="pillar")
    g = cn.desert_ground(size=200, res=200, amp=0.25, seed=9, shore_x=0)
    wm = water_mat(alpha=1.0, emit_s=0.5 if walk_through else 0.08, spec=0.3 if walk_through else 0.6)
    seam = bpy.data.materials.new("sea_surface"); bs = seam.node_tree.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value = (0.01, 0.06, 0.08, 1); bs.inputs["Roughness"].default_value = 0.05
    for side in (-1, 1):
        s, oc = cn.sea(size=1, x0=-400, x1=2, depth=-0.35)
        s.scale.y = 200; s.location.y = side * (half + 100)
        s.data.materials[0] = seam
        water_wall(side * half, side, rise=rise, mat=wm)
    if not walk_through:     # water in the channel drains away as the walls rise
        mid, oc = cn.sea(size=1, x0=-400, x1=2, depth=-0.35)
        mid.scale.y = 2 * half; mid.data.materials[0] = seam
        mid.keyframe_insert("location", frame=rise[0]); mid.location.z -= 4; mid.keyframe_insert("location", frame=rise[1])
    bed = ch.pbr("seabed", "coast_sand_01", tint=(0.55, 0.47, 0.38), scale=0.5, rough_mul=0.5, coords="Object", lum=1.4)
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=200, y_subdivisions=40, size=1)
    sb = bpy.context.object; sb.scale = (400, 2 * half + 2, 1); sb.location = (-198, 0, -0.75)
    import mathutils.noise as nz
    bpy.ops.object.transform_apply(scale=True)
    for v in sb.data.vertices:
        v.co.z = 0.08 * math.sin(v.co.x * 2.2 + nz.noise(v.co * 0.3) * 3) + 0.15 * nz.noise(v.co * 0.05)
    sb.data.materials.append(bed); bpy.ops.object.shade_smooth()
    rocks = cn.load_gltf("coast_rocks_01")
    sbits = cn.scatter(rocks, sb, 40, (-120, -3, -half + 1, half - 1), scale=(0.15, 0.5), seed=6)
    cn.mountains(n=8, dist=(260, 380), seed=12, az=(30, 150))
    return half


def shot_sea():
    """Moses on a rock lifts his staff; an east wind drives the sea back into two walls."""
    half = sea_parting(walk_through=False)
    g = sc.objects["ground"]
    cn.haze(sc, density=0.0015, color=(0.75, 0.82, 1.0), size=(300, 300, 50))
    import mathutils.noise as nz
    from mathutils.bvhtree import BVHTree
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1, location=(4.2, 0, 0.05))
    rk = bpy.context.object; rk.name = "moses_rock"
    for v in rk.data.vertices:
        v.co *= 1 + 0.18 * nz.noise(v.co * 2.0) + 0.05 * nz.noise(v.co * 7)
    rk.scale = (2.4, 2.0, 1.25); bpy.ops.object.transform_apply(scale=True)
    rk.data.materials.append(ch.pbr("rock", "cliff_side", tint=(0.6, 0.5, 0.45), scale=0.6, coords="Object"))
    bpy.ops.object.shade_smooth()
    bvh = BVHTree.FromObject(rk, bpy.context.evaluated_depsgraph_get())
    top = bvh.ray_cast(Vector((4.0, 0, 20)), Vector((0, 0, -1)))[0].z
    moses = ch.Person("moses", robe=(0.62, 0.52, 0.40), headcloth=(0.80, 0.74, 0.62),
                      beard=(0.80, 0.78, 0.74), beard_len=0.09, staff=True)
    lift = int(N * 0.10)
    for f in range(1, N + 1, 6):
        u = min(1.0, max(0.0, (f - lift) / (FPS * 1.2)))
        u = u * u * (3 - 2 * u)
        rh = Vector((-0.24, -0.20, 1.02)).lerp(Vector((-0.28, -0.55, 1.85)), u)
        lh = Vector((0.25, 0.0, 0.86)).lerp(Vector((0.30, -0.45, 1.45)), u * 0.8)
        sway = 0.015 * math.sin(f / FPS * 5.0) * u   # wind pushing against him
        pose(moses, f, (4.0 + sway, 0, top), (-1, 0, 0), rh=rh, lh=lh, look=(-60, 0, 6))
    if moses.robe.modifiers.get("wind"):
        moses.robe.modifiers["wind"].strength = 0.09
    # Israel on the beach either side of the rock
    crowd(260, (0.8, 40, -11, 11), z_of=g, avoid=[(4, 0, 3.2), (8, 2.2, 3)], seed=4, face=math.pi / 2)
    for o in [o for o in sc.objects if o.name.startswith("pawn") and not o.hide_render]:
        o.rotation_euler.z = math.pi / 2 + random.uniform(-0.3, 0.3)
    cam = cn.camera(sc, lens=24, f_stop=5.6)
    cam_path(cam, [(1, (7.6, 1.3, top + 1.3)), (N, (8.4, 2.0, top + 2.6))],
             [(1, (3.2, -0.1, top + 1.3)), (int(N * 0.35), (-10, -0.6, top - 1.2)), (N, (-60, -1, 1))])
    return "exodus_s4_sea"


def shot_walk():
    """Dawn, between the walls; families walk on dry ground."""
    half = sea_parting(walk_through=True)
    cn.haze(sc, density=0.006, color=(1.0, 0.85, 0.75), size=(300, 60, 60))
    crowd(320, (-70, -2, -half + 2.5, half - 2.5), z_of="scene", walk=(-1.1, 0), seed=8)
    cam = cn.camera(sc, lens=22, f_stop=8)
    cam_path(cam, [(1, (4, 1.5, 1.7)), (N, (-5, 0.6, 7.0))],
             [(1, (-20, 0, 2.5)), (N, (-90, 0, 4))])
    return "exodus_s5_walls"


def shot_sinai():
    """The mountain in smoke and fire with lightning; the camp on the plain."""
    cn.sky(sc, "goegap_road", strength=0.06, sun_elev=20, sun_az=150, sun_strength=0.4, sun_color=(0.75, 0.72, 1.0))
    sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.02, 0.02, 0.035, 1)
    g = cn.desert_ground(size=300, res=200, amp=0.4, seed=21)
    import mathutils.noise as nz
    rock = ch.pbr("granite", "cliff_side", tint=(0.55, 0.45, 0.42), scale=0.04, coords="Object")
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=1)
    m = bpy.context.object; m.name = "sinai"
    for v in m.data.vertices:
        p = v.co.copy()
        v.co *= 1 + 0.32 * nz.noise(p * 2.2) + 0.12 * nz.noise(p * 7) + 0.04 * nz.noise(p * 20)
        v.co.z *= 1.0 + 0.6 * max(0, p.z)
    m.scale = (230, 170, 300); m.location = (0, -560, -40)
    m.data.materials.append(rock); bpy.ops.object.shade_smooth()
    # smoke cloud around the summit: a volume box with noise density
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, location=(0, -560, 300)); cl = bpy.context.object; cl.name = "smoke"
    cl.scale = (300, 240, 150)
    sm = bpy.data.materials.new("smoke"); nt = sm.node_tree; nt.nodes.remove(nt.nodes["Principled BSDF"])
    vol = nt.nodes.new("ShaderNodeVolumePrincipled"); vol.inputs["Color"].default_value = (0.03, 0.028, 0.03, 1)
    vol.inputs["Emission Color"].default_value = (1.0, 0.25, 0.04, 1)
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Location"].default_value = (0, 0, 0); mp.inputs["Location"].keyframe_insert("default_value", frame=1)
    mp.inputs["Location"].default_value = (0.15, 0.05, -0.35); mp.inputs["Location"].keyframe_insert("default_value", frame=N)
    nt.links.new(tc.outputs["Object"], mp.inputs[0])
    nzt = nt.nodes.new("ShaderNodeTexNoise"); nzt.inputs["Scale"].default_value = 2.2; nzt.inputs["Detail"].default_value = 5
    nt.links.new(mp.outputs[0], nzt.inputs[0])
    gr = nt.nodes.new("ShaderNodeTexGradient"); gr.gradient_type = "SPHERICAL"; nt.links.new(tc.outputs["Object"], gr.inputs[0])
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
    nt.links.new(nzt.outputs[0], mul.inputs[0]); nt.links.new(gr.outputs[0], mul.inputs[1])
    rp = nt.nodes.new("ShaderNodeMapRange"); rp.inputs["From Min"].default_value = 0.12; rp.inputs["From Max"].default_value = 0.45
    rp.inputs["To Max"].default_value = 0.12
    nt.links.new(mul.outputs[0], rp.inputs[0]); nt.links.new(rp.outputs[0], vol.inputs["Density"])
    em = nt.nodes.new("ShaderNodeMath"); em.operation = "MULTIPLY"; em.inputs[1].default_value = 0.012
    lowz = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Object"], lowz.inputs[0])
    lz = nt.nodes.new("ShaderNodeMapRange"); lz.inputs["From Min"].default_value = -0.6; lz.inputs["From Max"].default_value = -0.1
    lz.inputs["To Min"].default_value = 1.0; lz.inputs["To Max"].default_value = 0.0
    nt.links.new(lowz.outputs[2], lz.inputs[0]); nt.links.new(lz.outputs[0], em.inputs[0])
    nt.links.new(em.outputs[0], vol.inputs["Emission Strength"])
    nt.links.new(vol.outputs[0], nt.nodes["Material Output"].inputs["Volume"])
    cl.data.materials.append(sm)
    # fire inside the summit cloud
    for i in range(5):
        light("POINT", (random.uniform(-60, 60), -560 + random.uniform(-40, 40), 250 + random.uniform(0, 40)),
              2.5e5, (1.0, 0.35, 0.08), size=20, name=f"summitfire{i}")
    # lightning: a bright flash light keyed on a few frames
    flash = light("POINT", (40, -430, 320), 0, (0.8, 0.85, 1.0), size=40, name="lightning")
    for f0 in (int(N * 0.18), int(N * 0.47), int(N * 0.52), int(N * 0.8)):
        for f, e in ((f0 - 1, 0), (f0, 2.5e7), (f0 + 1, 6e6), (f0 + 2, 1.6e7), (f0 + 4, 0)):
            flash.data.energy = e; flash.data.keyframe_insert("energy", frame=f)
    # bolt meshes
    boltm = emit("bolt", (0.85, 0.9, 1.0), 60.0)
    for f0, x in ((int(N * 0.18), 40), (int(N * 0.47), -55), (int(N * 0.8), 15)):
        pts = [Vector((x, -470, 330))]
        while pts[-1].z > 150:
            pts.append(pts[-1] + Vector((random.uniform(-14, 14), random.uniform(-4, 4), -random.uniform(14, 26))))
        cu = bpy.data.curves.new("bolt", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = 0.9
        sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1)
        for p, q in zip(sp.points, pts):
            p.co = (*q, 1)
        bo = bpy.data.objects.new("bolt", cu); sc.collection.objects.link(bo); cu.materials.append(boltm)
        for f, hide in ((1, True), (f0, False), (f0 + 3, True)):
            bo.hide_render = hide; bo.keyframe_insert("hide_render", frame=f)
    # camp: goat-hair tents and campfires on the plain
    tent = ch.pbr("tent", "hessian_230", tint=(0.18, 0.14, 0.12), scale=3, lum=1.5)
    random.seed(9)
    for i in range(160):
        x, y = random.uniform(-90, 90), random.uniform(-260, -8)
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=random.uniform(1.6, 2.6), depth=random.uniform(1.6, 2.2),
                                        location=(x, y, 0.8), rotation=(0, 0, random.uniform(0, 6.28)))
        t = bpy.context.object; t.scale.x = 1.6; t.data.materials.append(tent)
    for i in range(30):
        x, y = random.uniform(-80, 80), random.uniform(-200, -10)
        fire((x, y, 0.1), size=0.6, n=2, light=250, seed=i)
    crowd(220, (-35, 35, -60, -6), z_of=g, seed=5, face=0)
    for o in [o for o in sc.objects if o.name.startswith("pawn") and not o.hide_render]:
        o.rotation_euler.z = random.uniform(-0.3, 0.3)
    cam = cn.camera(sc, lens=26, f_stop=11)
    cam_path(cam, [(1, (2, 14, 9)), (N, (1, 0, 13))], [(1, (0, -560, 150)), (N, (0, -560, 190))])
    cam.data.clip_end = 3000
    return "exodus_s6_sinai"


SHOTS = {"1": shot_bush, "2": shot_pharaoh, "3": shot_passover, "4": shot_sea, "5": shot_walk, "6": shot_sinai}
name = SHOTS[SHOT]()
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, "blend", name + ".blend"))
save_and_render(name)
