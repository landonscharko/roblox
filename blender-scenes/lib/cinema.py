"""Reusable cinematic environment, lighting and render settings (EEVEE or Cycles).

    import cinema as cn
    cn.render_setup(scene, w=1080, h=1920, fps=24, engine="EEVEE", samples=32)
    cn.sky(scene, hdri="klippad_sunrise_2", strength=0.7, sun_elev=9, sun_az=200)
    cn.haze(scene, density=0.004)
    ground = cn.desert_ground(size=160)
"""
import bpy, bmesh, math, os, random
from mathutils import Vector, Euler
import character as ch

ROOT = ch.ROOT
PH = ch.PH


def render_setup(scene, w=1080, h=1920, fps=24, engine="EEVEE", samples=32, motion_blur=True):
    r = scene.render
    r.resolution_x, r.resolution_y, r.resolution_percentage = w, h, 100
    r.fps = fps
    r.image_settings.file_format = "PNG"
    r.use_motion_blur = motion_blur
    if engine == "CYCLES":
        r.engine = "CYCLES"
        scene.cycles.samples = samples
        scene.cycles.use_denoising = True
        prefs = bpy.context.preferences.addons.get("cycles")
        if prefs:   # use the GPU when there is one (CUDA/OptiX on NVIDIA)
            cp = prefs.preferences
            for kind in ("OPTIX", "CUDA", "HIP", "METAL", "ONEAPI"):
                try:
                    cp.compute_device_type = kind
                    cp.get_devices()
                    if any(d.type == kind for d in cp.devices):
                        for d in cp.devices:
                            d.use = True
                        scene.cycles.device = "GPU"
                        break
                except Exception:
                    pass
    else:
        r.engine = "BLENDER_EEVEE"
        e = scene.eevee
        e.taa_render_samples = samples
        for k, v in (("use_raytracing", True), ("use_shadows", True), ("volumetric_tile_size", "4"),
                     ("volumetric_samples", 48), ("use_volumetric_shadows", True),
                     ("shadow_ray_count", 2), ("shadow_step_count", 8), ("fast_gi_method", "GLOBAL_ILLUMINATION")):
            if hasattr(e, k):
                try:
                    setattr(e, k, v)
                except Exception:
                    pass
        if hasattr(e, "ray_tracing_method"):
            e.ray_tracing_method = "SCREEN"
    vs = scene.view_settings
    vs.view_transform = "AgX"
    try:
        vs.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    vs.exposure = 0.0


def sky(scene, hdri="klippad_sunrise_2", strength=0.7, sun_elev=10.0, sun_az=200.0, sun_strength=4.5,
        sun_color=(1.0, 0.78, 0.55), sun_angle=1.2, hdri_rot=0.0):
    w = bpy.data.worlds.new("World"); scene.world = w
    nt = w.node_tree
    bg = nt.nodes["Background"]
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.join(PH, hdri, f"{hdri}_2k.hdr"), check_existing=True)
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Rotation"].default_value = (0, 0, math.radians(hdri_rot))
    nt.links.new(tc.outputs["Generated"], mp.inputs[0]); nt.links.new(mp.outputs[0], env.inputs[0])
    nt.links.new(env.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength
    sd = bpy.data.lights.new("sun", "SUN"); sd.energy = sun_strength; sd.color = sun_color
    sd.angle = math.radians(sun_angle)
    sun = bpy.data.objects.new("sun", sd); scene.collection.objects.link(sun)
    # light travels from the sun position toward the scene
    sun.rotation_euler = Euler((math.radians(90 - sun_elev), 0, math.radians(sun_az)), "XYZ")
    return sun


def haze(scene, density=0.004, color=(0.95, 0.85, 0.72), anisotropy=0.45, size=(220, 220, 40)):
    """Aerial haze in a bounded box (a world volume makes EEVEE render black)."""
    bpy.ops.mesh.primitive_cube_add(location=(0, 0, size[2] / 2 - 2))
    box = bpy.context.object; box.name = "haze"; box.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    m = bpy.data.materials.new("haze"); nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    vol = nt.nodes.new("ShaderNodeVolumePrincipled")
    vol.inputs["Density"].default_value = density
    vol.inputs["Color"].default_value = (*color, 1)
    vol.inputs["Anisotropy"].default_value = anisotropy
    nt.links.new(vol.outputs[0], nt.nodes["Material Output"].inputs["Volume"])
    box.data.materials.append(m)
    box.visible_shadow = False
    return box


def desert_ground(size=160, res=220, amp=0.35, seed=3, shore_x=None):
    """Displaced sand plane with large dunes and small ripples. If shore_x is given the ground
    slopes down into water for x < shore_x."""
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=res, y_subdivisions=res, size=size)
    g = bpy.context.object; g.name = "ground"
    random.seed(seed)
    import mathutils.noise as nz
    for v in g.data.vertices:
        p = v.co
        h = amp * nz.noise(Vector((p.x * 0.04, p.y * 0.04, seed))) + 0.08 * nz.noise(Vector((p.x * 0.3, p.y * 0.3, seed + 5)))
        d = math.hypot(p.x, p.y)
        h += max(0, d - 25) * 0.02 * (1 + nz.noise(Vector((p.x * 0.01, p.y * 0.01, 9))))   # rises toward the horizon
        if shore_x is not None and p.x < shore_x:
            h -= (shore_x - p.x) * 0.12
        p.z = h
    bpy.ops.object.shade_smooth()
    m = ch.pbr("sand", "coast_sand_01", tint=(1.0, 0.93, 0.82), scale=0.6, coords="Object", normal=1.0)
    g.data.materials.append(m)
    return g


def scatter(objs, ground, n, area, scale=(0.6, 1.4), seed=1, avoid=None, sink=0.05):
    """Drop copies of objs on the ground inside area=(x0,x1,y0,y1), avoiding circles avoid=[(x,y,r)]."""
    random.seed(seed)
    bvh_obj = ground
    from mathutils.bvhtree import BVHTree
    dg = bpy.context.evaluated_depsgraph_get()
    bvh = BVHTree.FromObject(ground, dg)
    out = []
    tries = 0
    while len(out) < n and tries < n * 20:
        tries += 1
        x = random.uniform(area[0], area[1]); y = random.uniform(area[2], area[3])
        if avoid and any(math.hypot(x - ax, y - ay) < r for ax, ay, r in avoid):
            continue
        hit = bvh.ray_cast(Vector((x, y, 50)), Vector((0, 0, -1)))
        if hit[0] is None:
            continue
        src = random.choice(objs)
        o = src.copy(); o.data = src.data
        bpy.context.scene.collection.objects.link(o)
        s = random.uniform(*scale)
        o.scale = (s, s, s)
        o.location = hit[0] - Vector((0, 0, sink * s))
        o.rotation_euler = (random.uniform(-0.1, 0.1), random.uniform(-0.1, 0.1), random.uniform(0, 6.28))
        o.hide_render = False
        out.append(o)
    return out


def load_gltf(asset):
    d = os.path.join(PH, asset)
    f = next(x for x in os.listdir(d) if x.endswith(".gltf"))
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(d, f))
    new = [o for o in bpy.data.objects if o not in before]
    meshes = [o for o in new if o.type == "MESH"]
    for o in new:
        o.hide_render = True; o.location.z -= 1000   # library copies, hidden
    return meshes


def sea(size=400, x0=-200, x1=-8, depth=-0.6):
    bpy.ops.mesh.primitive_plane_add(size=1)
    s = bpy.context.object; s.name = "sea"
    s.scale = ((x1 - x0), size, 1); s.location = ((x0 + x1) / 2, 0, depth)
    bpy.ops.object.transform_apply(scale=True)
    oc = s.modifiers.new("ocean", "OCEAN")
    oc.geometry_mode = "DISPLACE"; oc.resolution = 10; oc.spatial_size = 60; oc.wave_scale = 0.6
    oc.choppiness = 0.8; oc.wind_velocity = 9
    m = bpy.data.materials.new("water")
    bs = m.node_tree.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value = (0.02, 0.09, 0.11, 1)
    bs.inputs["Roughness"].default_value = 0.04
    bs.inputs["Specular IOR Level"].default_value = 0.6
    s.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    return s, oc


def mountains(n=7, dist=(140, 220), seed=4, az=(-60, 60)):
    random.seed(seed)
    rock = ch.pbr("mountain_rock", "cliff_side", tint=(0.85, 0.7, 0.58), scale=0.05, coords="Object")
    out = []
    import mathutils.noise as nz
    for i in range(n):
        a = math.radians(random.uniform(*az) + 90)
        d = random.uniform(*dist)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1)
        m = bpy.context.object; m.name = f"mountain_{i}"
        for v in m.data.vertices:
            v.co *= 1 + 0.25 * nz.noise(v.co * 2.5 + Vector((i, 0, 0))) + 0.08 * nz.noise(v.co * 9)
        r = random.uniform(35, 70)
        m.scale = (r, r * 0.7, random.uniform(18, 40))
        m.location = (math.cos(a) * d, math.sin(a) * d, -8)
        m.data.materials.append(rock)
        bpy.ops.object.shade_smooth()
        out.append(m)
    return out


def dust(scene, center, size=(8, 8, 3), count=700, frames=(1, 250)):
    """Floating dust motes lit by the sun."""
    bpy.ops.mesh.primitive_cube_add(location=center)
    em = bpy.context.object; em.name = "dust_emitter"; em.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    em.hide_render = True; em.display_type = "WIRE"
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1)
    mote = bpy.context.object; mote.name = "mote"; mote.hide_render = True
    mm = bpy.data.materials.new("mote")
    bs = mm.node_tree.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value = (1, 0.92, 0.8, 1)
    bs.inputs["Emission Color"].default_value = (1, 0.85, 0.65, 1)
    bs.inputs["Emission Strength"].default_value = 1.5
    mote.data.materials.append(mm)
    ps = em.modifiers.new("dust", "PARTICLE_SYSTEM").particle_system
    st = ps.settings
    st.count = count; st.frame_start = frames[0] - 200; st.frame_end = frames[0] - 199
    st.lifetime = 2000; st.emit_from = "VOLUME"; st.normal_factor = 0
    st.effector_weights.gravity = 0; st.brownian_factor = 0.05
    st.render_type = "OBJECT"; st.instance_object = mote
    st.particle_size = 0.003; st.size_random = 0.7
    em.show_instancer_for_render = False
    return em


def camera(scene, name="cam", lens=40, sensor=36, f_stop=2.8, focus=None):
    cd = bpy.data.cameras.new(name); cd.lens = lens; cd.sensor_width = sensor
    cd.clip_start = 0.05; cd.clip_end = 2000
    if focus is not None:
        cd.dof.use_dof = True; cd.dof.aperture_fstop = f_stop; cd.dof.focus_object = focus
    c = bpy.data.objects.new(name, cd); scene.collection.objects.link(c)
    c.rotation_mode = "QUATERNION"
    scene.camera = c
    return c
