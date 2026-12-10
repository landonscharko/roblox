"""Reusable rigged, clothed people for Bible scenes.

Body: Blender's CC0 "Human Base Meshes" realistic male (assets/human_base_meshes_bundle.blend).
Rig: a simple skeleton measured from the mesh, automatic skin weights, IK legs and arms
driven by control empties, so walks are generated in world space with planted feet.
Clothing: robe + sleeves + headcloth + belt built procedurally, beard as particle hair.

Usage (inside Blender):
    import character as ch
    moses = ch.Person("moses", robe=(0.55, 0.46, 0.34), beard=(0.78, 0.76, 0.72), age="old")
    moses.walk(path_start, path_end, t0=0, t1=6, fps=24)
"""
import bpy, bmesh, math, os
from mathutils import Vector, Matrix, Quaternion, Euler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUNDLE = os.path.join(ROOT, "assets", "human_base_meshes_bundle.blend")
PH = os.path.join(ROOT, "assets", "polyhaven")
UP = Vector((0, 0, 1))


# ------------------------------------------------------------------ materials
def pbr(name, tex_id, tint=(1, 1, 1), scale=1.0, rough_mul=1.0, normal=1.0, coords="UV", sss=0.0, lum=0.0):
    """Principled material from a cached Poly Haven texture set."""
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
    nt.links.new(bs.outputs[0], out.inputs[0])
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (scale, scale, scale)
    nt.links.new(tc.outputs[coords], mp.inputs[0])
    d = os.path.join(PH, tex_id)

    def img(fn, color):
        t = nt.nodes.new("ShaderNodeTexImage")
        t.image = bpy.data.images.load(os.path.join(d, fn), check_existing=True)
        if not color:
            t.image.colorspace_settings.name = "Non-Color"
        if coords != "UV":
            t.projection = "BOX"; t.projection_blend = 0.25
        nt.links.new(mp.outputs[0], t.inputs[0])
        return t
    diff = img("diff.jpg", True)
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"
    mix.inputs[0].default_value = 1.0
    mix.inputs[7].default_value = (*tint, 1)
    if lum:   # keep only the texture's light/dark detail so the tint sets the real colour
        bw = nt.nodes.new("ShaderNodeRGBToBW"); nt.links.new(diff.outputs[0], bw.inputs[0])
        gain = nt.nodes.new("ShaderNodeMath"); gain.operation = "MULTIPLY"; gain.inputs[1].default_value = lum
        nt.links.new(bw.outputs[0], gain.inputs[0]); nt.links.new(gain.outputs[0], mix.inputs[6])
    else:
        nt.links.new(diff.outputs[0], mix.inputs[6])
    nt.links.new(mix.outputs[2], bs.inputs["Base Color"])
    r = img("rough.jpg", False)
    rm = nt.nodes.new("ShaderNodeMath"); rm.operation = "MULTIPLY"; rm.inputs[1].default_value = rough_mul
    nt.links.new(r.outputs[0], rm.inputs[0]); nt.links.new(rm.outputs[0], bs.inputs["Roughness"])
    nm = nt.nodes.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = normal
    nt.links.new(img("nor.jpg", False).outputs[0], nm.inputs[1]); nt.links.new(nm.outputs[0], bs.inputs["Normal"])
    if sss:
        bs.inputs["Subsurface Weight"].default_value = sss
    return m


def flat(name, rgb, rough=0.5, sss=0.0, sss_radius=(1.0, 0.45, 0.25), noise_bump=0.0, spec=0.5):
    m = bpy.data.materials.new(name)
    bs = m.node_tree.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value = (*rgb, 1)
    bs.inputs["Roughness"].default_value = rough
    bs.inputs["Specular IOR Level"].default_value = spec
    if sss:
        bs.inputs["Subsurface Weight"].default_value = sss
        bs.inputs["Subsurface Radius"].default_value = sss_radius
        bs.inputs["Subsurface Scale"].default_value = 0.012
    if noise_bump:
        nt = m.node_tree
        nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 900
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = noise_bump
        nt.links.new(nz.outputs[0], bp.inputs["Height"]); nt.links.new(bp.outputs[0], bs.inputs["Normal"])
        # mottled skin tone
        nz2 = nt.nodes.new("ShaderNodeTexNoise"); nz2.inputs["Scale"].default_value = 40
        mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"
        mx.inputs[0].default_value = 0.25
        mx.inputs[6].default_value = (*rgb, 1)
        nt.links.new(nz2.outputs[1], mx.inputs[7])
        nt.links.new(mx.outputs[2], bs.inputs["Base Color"])
    return m


# ------------------------------------------------------------------ helpers
def _link(o):
    bpy.context.scene.collection.objects.link(o)
    return o


def _select_only(objs, active):
    for o in bpy.context.view_layer.objects:
        o.select_set(False)
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = active


def _centroid(vs):
    return sum(vs, Vector()) / max(1, len(vs))


def _empty(name, loc, size=0.05):
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = size
    e.location = loc
    e.rotation_mode = "QUATERNION"
    return _link(e)


# ------------------------------------------------------------------ the person
class Person:
    def __init__(self, name, robe=(0.55, 0.47, 0.35), mantle=None, headcloth=(0.80, 0.74, 0.62),
                 belt=(0.30, 0.20, 0.12), skin=(0.56, 0.38, 0.27), beard=(0.20, 0.15, 0.11),
                 beard_len=0.06, staff=False):
        self.name = name
        self._load_body()
        self._measure()
        self._build_rig()
        self._materials(skin, robe, headcloth, belt, beard)
        self._skin()
        self._robe()
        self._headcloth()
        self._belt()
        self._beard(beard_len)
        self.staff = self._staff() if staff else None
        self._controls()

    # ---- body
    def _load_body(self):
        with bpy.data.libraries.load(BUNDLE) as (src, dst):
            dst.objects = [n for n in src.objects if n.startswith("GEO-body_male_realistic")]
        objs = [o for o in dst.objects if o]
        for o in objs:
            _link(o)
        body = next(o for o in objs if o.name.startswith("GEO-body_male_realistic") and "eye" not in o.name)
        eyes = [o for o in objs if "eye" in o.name]
        # make the body local and put its feet at the origin
        for o in objs:
            o.make_local()
            if o.data:
                o.data = o.data.copy()
        mw = body.matrix_world.copy()
        for e in eyes:
            m = e.matrix_world.copy(); e.parent = None; e.matrix_world = m
        body.data.transform(mw); body.matrix_world = Matrix()
        for e in eyes:
            e.data.transform(e.matrix_world); e.matrix_world = Matrix()
        xs = [v.co.x for v in body.data.vertices]
        cx = (min(xs) + max(xs)) / 2
        zmin = min(v.co.z for v in body.data.vertices)
        T = Matrix.Translation((-cx, 0, -zmin))
        body.data.transform(T)
        for e in eyes:
            e.data.transform(T)
        mr = next((m for m in body.modifiers if m.type == "MULTIRES"), None)
        if mr:
            mr.levels = 1; mr.render_levels = 2; mr.sculpt_levels = 2
        body.name = f"{self.name}_body"
        for i, e in enumerate(eyes):
            e.name = f"{self.name}_eye{i}"
        self.body, self.eyes = body, eyes

    def _measure(self):
        vs = [v.co.copy() for v in self.body.data.vertices]
        self.height = max(v.z for v in vs)
        J = {}
        for s, side in ((1, "L"), (-1, "R")):
            J["ankle." + side] = _centroid([v for v in vs if 0.06 < v.z < 0.10 and s * v.x > 0.03 and v.y > -0.03])
            J["knee." + side] = _centroid([v for v in vs if 0.45 < v.z < 0.49 and s * v.x > 0.02])
            th = _centroid([v for v in vs if 0.70 < v.z < 0.74 and 0.01 < s * v.x < 0.25])
            k = J["knee." + side]
            J["hip." + side] = k + (th - k) * ((0.875 - k.z) / (th.z - k.z))
            feet = [v for v in vs if v.z < 0.05 and s * v.x > 0.02]
            J["toe." + side] = min(feet, key=lambda v: v.y)
            J["elbow." + side] = _centroid([v for v in vs if 1.02 < v.z < 1.07 and s * v.x > 0.26])
            J["wrist." + side] = _centroid([v for v in vs if 0.88 < v.z < 0.92 and s * v.x > 0.31])
            J["fingers." + side] = max(vs, key=lambda v: s * v.x)
        def mid(z0, z1):
            return _centroid([v for v in vs if z0 < v.z < z1 and abs(v.x) < 0.12])
        J["pelvis"] = mid(0.86, 0.90); J["spine"] = mid(1.0, 1.04); J["chest"] = mid(1.16, 1.20)
        J["neck"] = mid(1.40, 1.44); J["head"] = mid(1.50, 1.54)
        J["head_top"] = Vector((0, J["head"].y, self.height))
        for s, side in ((1, "L"), (-1, "R")):
            J["shoulder." + side] = Vector((s * 0.165, J["chest"].y + 0.01, 1.385))
            J["clav." + side] = Vector((s * 0.03, J["chest"].y - 0.02, 1.39))
        self.J = J

    def _build_rig(self):
        J = self.J
        arm = bpy.data.armatures.new(self.name + "_rig")
        rig = _link(bpy.data.objects.new(self.name + "_rig", arm))
        arm.display_type = "STICK"
        _select_only([rig], rig)
        bpy.ops.object.mode_set(mode="EDIT")
        eb = arm.edit_bones
        def B(n, h, t, parent=None, roll_to=None, connect=False):
            b = eb.new(n); b.head = h; b.tail = t
            if parent:
                b.parent = eb[parent]; b.use_connect = connect
            if roll_to is not None:
                b.align_roll(roll_to)
            return b
        fwd = Vector((0, -1, 0))
        B("hips", J["pelvis"], J["spine"], roll_to=fwd)
        B("spine", J["spine"], J["chest"], "hips", fwd, True)
        B("chest", J["chest"], J["neck"], "spine", fwd, True)
        B("neck", J["neck"], J["head"], "chest", fwd, True)
        B("head", J["head"], J["head_top"], "neck", fwd, True)
        for s in ("L", "R"):
            B("thigh." + s, J["hip." + s], J["knee." + s], "hips", fwd)
            B("shin." + s, J["knee." + s], J["ankle." + s], "thigh." + s, fwd, True)
            ball = J["ankle." + s].lerp(J["toe." + s], 0.7); ball.z = 0.03
            B("foot." + s, J["ankle." + s], ball, "shin." + s, UP, True)
            B("toe." + s, ball, Vector((J["toe." + s].x, J["toe." + s].y, 0.02)), "foot." + s, UP, True)
            B("clavicle." + s, J["clav." + s], J["shoulder." + s], "chest", UP)
            B("upper_arm." + s, J["shoulder." + s], J["elbow." + s], "clavicle." + s, Vector((0, 1, 0)), True)
            B("forearm." + s, J["elbow." + s], J["wrist." + s], "upper_arm." + s, Vector((0, 1, 0)), True)
            B("hand." + s, J["wrist." + s], J["fingers." + s], "forearm." + s, Vector((0, 1, 0)), True)
        bpy.ops.object.mode_set(mode="OBJECT")
        self.rig = rig

    def _skin(self):
        body, rig = self.body, self.rig
        _select_only([body], rig)
        bpy.ops.object.parent_set(type="ARMATURE_AUTO")
        if not any(m.type == "ARMATURE" for m in body.modifiers):
            raise RuntimeError("automatic weights failed")
        for e in self.eyes:
            self._parent_bone(e, "head")
        # hide the body under the robe (keeps head, neck top, hands and feet)
        J = self.J
        vg = body.vertex_groups.new(name="visible")
        keep = []
        for v in body.data.vertices:
            c = v.co
            hand = abs(c.x) > abs(J["wrist.L"].x) - 0.01 and c.z < J["wrist.L"].z + 0.03
            if c.z > 1.43 or c.z < 0.12 or hand:
                keep.append(v.index)
        vg.add(keep, 1.0, "REPLACE")
        mk = body.modifiers.new("hide_under_clothes", "MASK"); mk.vertex_group = "visible"
        # order: multires, mask, armature
        body.modifiers.move(body.modifiers.find("hide_under_clothes"), 1)
        body.data.materials.clear(); body.data.materials.append(self.m_skin)
        for e in self.eyes:
            e.data.materials.clear(); e.data.materials.append(self.m_eye)

    def _materials(self, skin, robe, headcloth, belt, beard):
        self.m_skin = flat(self.name + "_skin", skin, rough=0.48, sss=0.25, noise_bump=0.08)
        self.m_eye = flat(self.name + "_eye", (0.10, 0.07, 0.05), rough=0.05, spec=0.9)
        self.m_robe = pbr(self.name + "_robe", "rough_linen", tint=robe, scale=6.0, normal=0.8, lum=1.25)
        self.m_head = pbr(self.name + "_headcloth", "rough_linen", tint=headcloth, scale=7.0, normal=0.6, lum=1.25)
        self.m_belt = pbr(self.name + "_belt", "brown_leather", tint=belt, scale=4.0)
        self.m_hair = flat(self.name + "_hair", beard, rough=0.55, spec=0.3)

    # ---- clothing
    def _loft(self, name, rings, mat, closed_bottom=False):
        """rings: list of lists of Vectors (same count) from top to bottom."""
        bm = bmesh.new()
        vr = [[bm.verts.new(p) for p in ring] for ring in rings]
        n = len(rings[0])
        for a, b in zip(vr, vr[1:]):
            for i in range(n):
                bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
        me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
        o = _link(bpy.data.objects.new(name, me))
        me.materials.append(mat)
        for p in me.polygons:
            p.use_smooth = True
        bpy.context.view_layer.objects.active = o
        o.select_set(True)
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.uv.cylinder_project(direction="ALIGN_TO_OBJECT"); bpy.ops.object.mode_set(mode="OBJECT")
        o.select_set(False)
        return o

    def _bind_cloth(self, o, skirt_below=None, exclude=()):
        """Copy skin weights from the body onto a garment, then loosen the skirt."""
        for g in self.body.vertex_groups:
            if g.name != "visible":
                o.vertex_groups.new(name=g.name)
        dt = o.modifiers.new("weights", "DATA_TRANSFER")
        dt.object = self.body; dt.use_vert_data = True; dt.data_types_verts = {"VGROUP_WEIGHTS"}
        dt.vert_mapping = "POLYINTERP_NEAREST"
        dt.layers_vgroup_select_src = "ALL"; dt.layers_vgroup_select_dst = "NAME"
        _select_only([o], o)
        bpy.ops.object.modifier_apply(modifier="weights")
        for g in list(o.vertex_groups):
            if g.name.startswith(exclude) if exclude else False:
                o.vertex_groups.remove(g)
        if exclude:
            _select_only([o], o)
            bpy.ops.object.vertex_group_normalize_all(lock_active=False)
        if skirt_below is not None:
            hips = o.vertex_groups["hips"]
            for v in o.data.vertices:
                if v.co.z < skirt_below:
                    k = min(1.0, (skirt_below - v.co.z) / 0.35)
                    leg = 0.0
                    for ge in v.groups:
                        gn = o.vertex_groups[ge.group].name
                        if gn.startswith(("thigh", "shin", "foot", "toe")):
                            ge.weight *= (1 - 0.85 * k); leg += ge.weight
                        elif gn != "hips":
                            ge.weight *= (1 - k)
                    hips.add([v.index], max(0.0, 1.0 - leg), "REPLACE")
        am = o.modifiers.new("rig", "ARMATURE"); am.object = self.rig
        o.parent = self.rig

    def _bind_by_height(self, o, table, sides=None):
        """Smooth skin weights from height alone: table = [(z, {bone: w}), ...] top to bottom."""
        groups = {}
        def g(n):
            if n not in groups:
                groups[n] = o.vertex_groups.get(n) or o.vertex_groups.new(name=n)
            return groups[n]
        for v in o.data.vertices:
            z = v.co.z
            if z >= table[0][0]:
                w = dict(table[0][1])
            elif z <= table[-1][0]:
                w = dict(table[-1][1])
            else:
                for (z0, w0), (z1, w1) in zip(table, table[1:]):
                    if z1 <= z <= z0:
                        k = (z0 - z) / (z0 - z1); k = k * k * (3 - 2 * k)
                        w = {n: w0.get(n, 0) * (1 - k) + w1.get(n, 0) * k for n in set(w0) | set(w1)}
                        break
            if sides:   # bones that follow the side of the body the vertex is on
                for n in list(w):
                    if n in sides:
                        side = "L" if v.co.x > 0 else "R"
                        amt = w.pop(n) * min(1.0, abs(v.co.x) / sides[n])
                        w[f"{n}.{side}"] = w.get(f"{n}.{side}", 0) + amt
                        w["chest"] = w.get("chest", 0) + (1 - min(1.0, abs(v.co.x) / sides[n])) * 0 + 0
            tot = sum(w.values()) or 1
            for n, val in w.items():
                if val > 1e-4:
                    g(n).add([v.index], val / tot, "REPLACE")
        am = o.modifiers.new("rig", "ARMATURE"); am.object = self.rig
        o.parent = self.rig

    def _robe(self):
        J = self.J
        cy = J["chest"].y
        prof = [  # z, half width (x), half depth (y), y centre offset
            (1.445, 0.075, 0.070, 0.00), (1.415, 0.12, 0.085, 0.0), (1.385, 0.215, 0.115, 0.0),
            (1.30, 0.215, 0.135, 0.0), (1.18, 0.205, 0.140, -0.005), (1.06, 0.190, 0.135, -0.005),
            (0.96, 0.205, 0.145, 0.0), (0.86, 0.225, 0.155, 0.0), (0.70, 0.250, 0.185, 0.0),
            (0.50, 0.280, 0.215, -0.01), (0.30, 0.305, 0.240, -0.01), (0.14, 0.325, 0.260, -0.01),
            (0.085, 0.33, 0.265, -0.01)]
        n = 48
        rings = []
        for z, a, b, oy in prof:
            ring = []
            for i in range(n):
                t = 2 * math.pi * i / n
                ring.append(Vector((a * math.cos(t), cy + oy + b * math.sin(t), z)))
            rings.append(ring)
        # extra rings for vertical resolution of the skirt
        dense = []
        for r0, r1 in zip(rings, rings[1:]):
            dense.append(r0)
            if r0[0].z - r1[0].z > 0.12:
                dense.append([p.lerp(q, 0.5) for p, q in zip(r0, r1)])
        dense.append(rings[-1])
        robe = self._loft(self.name + "_robe", dense, self.m_robe)
        # sleeves: wide tubes from shoulder to just past the wrist
        for s in ("L", "R"):
            a, e, w = J["shoulder." + s], J["elbow." + s], J["wrist." + s] + (J["wrist." + s] - J["elbow." + s]).normalized() * 0.03
            pts = [a + (e - a) * u for u in (0.0, 0.33, 0.66)] + [e + (w - e) * u for u in (0.0, 0.5, 1.0)]
            rads = [0.075, 0.07, 0.065, 0.065, 0.075, 0.09]
            rings = []
            for p, r, q in zip(pts, rads, pts[1:] + [pts[-1] + (pts[-1] - pts[-2])]):
                d = (q - p).normalized()
                u = d.orthogonal().normalized(); v = d.cross(u)
                rings.append([p + (u * math.cos(2 * math.pi * i / 24) + v * math.sin(2 * math.pi * i / 24)) * r for i in range(24)])
            sl = self._loft(f"{self.name}_sleeve.{s}", rings, self.m_robe)
            self._bind_cloth(sl)
            self._cloth_detail(sl, 0.006, wind=False)
        self._bind_by_height(robe, [
            (1.44, {"neck": 0.6, "chest": 0.4}), (1.38, {"chest": 1.0}), (1.22, {"chest": 1.0}),
            (1.08, {"spine": 1.0}), (0.92, {"hips": 1.0}),
            (0.60, {"hips": 0.8, "thigh": 0.2}), (0.10, {"hips": 0.75, "thigh": 0.15, "shin": 0.10})],
            sides={"thigh": 0.08, "shin": 0.08})
        self._cloth_detail(robe, 0.012, wind=True)
        self.robe = robe

    def _cloth_detail(self, o, amount, wind):
        """Vertical folds, optional wind ripple at the hem, thickness and smoothing."""
        tex = bpy.data.textures.new(o.name + "_folds", "CLOUDS")
        tex.noise_scale = 0.05; tex.noise_depth = 2
        ctl = _empty(o.name + "_fold_space", (0, 0, 0)); ctl.scale = (1, 1, 0.12); ctl.hide_render = True
        dp = o.modifiers.new("folds", "DISPLACE"); dp.texture = tex; dp.strength = amount * 2
        dp.mid_level = 0.5; dp.texture_coords = "OBJECT"; dp.texture_coords_object = ctl
        if wind:
            hem = o.vertex_groups.new(name="hem")
            for v in o.data.vertices:
                hem.add([v.index], max(0.0, min(1.0, (0.75 - v.co.z) / 0.6)), "REPLACE")
            wt = bpy.data.textures.new(o.name + "_wind", "CLOUDS"); wt.noise_scale = 0.35
            self.wind_space = _empty(o.name + "_wind_space", (0, 0, 0)); self.wind_space.hide_render = True
            wd = o.modifiers.new("wind", "DISPLACE"); wd.texture = wt; wd.strength = 0.05
            wd.vertex_group = "hem"; wd.direction = "X"; wd.texture_coords = "OBJECT"
            wd.texture_coords_object = self.wind_space
            wd2 = o.modifiers.new("wind_y", "DISPLACE"); wd2.texture = wt; wd2.strength = 0.03
            wd2.vertex_group = "hem"; wd2.direction = "Y"; wd2.texture_coords = "OBJECT"
            wd2.texture_coords_object = self.wind_space
        # garments deform last (rig), then thickness and smoothing
        for m in ("rig",):
            while o.modifiers.find(m) != len(o.modifiers) - 1:
                o.modifiers.move(o.modifiers.find(m), len(o.modifiers) - 1)
        so = o.modifiers.new("thickness", "SOLIDIFY"); so.thickness = 0.006; so.offset = 1
        ss = o.modifiers.new("smooth", "SUBSURF"); ss.levels = 1; ss.render_levels = 2

    def _headcloth(self):
        J = self.J
        c = Vector((0, J["head"].y + 0.005, 1.585))
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=0.125)
        dead = []
        for v in bm.verts:
            p = v.co.copy()
            if p.z < 0.035 and p.y < -0.035:          # opening for the face
                dead.append(v); continue
            if p.z < 0.0:                              # drape down the back and sides
                k = -p.z / 0.125
                p.z = p.z * (1 + 2.6 * k)
                grow = 1.0 + 0.55 * k
                p.x *= grow; p.y = p.y * grow + 0.02 * k
            p.x *= 1.04; p.y *= 1.08
            v.co = p + c
        bmesh.ops.delete(bm, geom=dead, context="VERTS")
        me = bpy.data.meshes.new(self.name + "_headcloth"); bm.to_mesh(me); bm.free()
        o = _link(bpy.data.objects.new(self.name + "_headcloth", me))
        me.materials.append(self.m_head)
        for p in me.polygons:
            p.use_smooth = True
        _select_only([o], o)
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.uv.sphere_project(); bpy.ops.object.mode_set(mode="OBJECT")
        self._bind_by_height(o, [(1.50, {"head": 1.0}), (1.42, {"head": 0.5, "neck": 0.5}), (1.30, {"neck": 0.3, "chest": 0.7})])
        self._cloth_detail(o, 0.006, wind=False)
        # cord band round the head
        bpy.ops.mesh.primitive_torus_add(major_radius=0.13, minor_radius=0.011, location=c + Vector((0, 0.008, 0.04)),
                                         rotation=(math.radians(-10), 0, 0))
        band = bpy.context.object; band.name = self.name + "_headband"
        band.data.materials.append(self.m_belt)
        band.scale = (1.05, 1.1, 1.0)
        self._parent_bone(band, "head")
        self.headcloth = o

    def _belt(self):
        J = self.J
        bpy.ops.mesh.primitive_torus_add(major_radius=1.0, minor_radius=0.11, major_segments=64,
                                         location=(0, J["spine"].y - 0.005, 1.04))
        b = bpy.context.object; b.name = self.name + "_belt"
        b.scale = (0.196, 0.142, 0.22)
        bpy.ops.object.transform_apply(scale=True)
        b.data.materials.append(self.m_belt)
        bpy.ops.object.shade_smooth()
        self._bind_by_height(b, [(1.10, {"spine": 1.0}), (0.98, {"spine": 0.4, "hips": 0.6})])

    def _beard(self, length):
        """Beard: particle hair on a small patch copied from the jaw, carried by the head bone."""
        J = self.J
        hy = J["head"].y
        src = self.body.data
        keep = {v.index for v in src.vertices
                if 1.435 < v.co.z < 1.545 and v.co.y < hy - 0.03 and abs(v.co.x) < 0.075}
        bm = bmesh.new(); bm.from_mesh(src)
        dead = [v for v in bm.verts if v.index not in keep]
        bmesh.ops.delete(bm, geom=dead, context="VERTS")
        for v in bm.verts:
            v.co -= v.normal * 0.001
        me = bpy.data.meshes.new(self.name + "_beard"); bm.to_mesh(me); bm.free()
        o = _link(bpy.data.objects.new(self.name + "_beard", me))
        me.materials.append(self.m_skin); me.materials.append(self.m_hair)
        ps = o.modifiers.new("beard", "PARTICLE_SYSTEM")
        st = ps.particle_system.settings
        st.type = "HAIR"; st.count = 1400; st.hair_length = length
        st.emit_from = "FACE"; st.use_emit_random = True
        st.child_type = "INTERPOLATED"; st.child_percent = 10; st.rendered_child_count = 20
        st.clump_factor = 0.35; st.roughness_1 = 0.006; st.roughness_endpoint = 0.008
        st.root_radius = 0.0009; st.tip_radius = 0.0002
        st.display_step = 3; st.render_step = 4
        st.material = 2
        self._parent_bone(o, "head")
        self.beard = o

    def _staff(self):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.018, depth=1.9, vertices=16)
        s = bpy.context.object; s.name = self.name + "_staff"
        bpy.ops.object.shade_smooth()
        bm = bmesh.new(); bm.from_mesh(s.data)
        for v in bm.verts:   # gentle crook and knots
            t = (v.co.z + 0.95) / 1.9
            v.co.x += 0.03 * math.sin(t * 7.0) * 0.4
            v.co.y += 0.025 * math.sin(t * 11.0 + 1) * 0.4
            v.co.xy *= 1.0 + 0.25 * (1 - t)
        bm.to_mesh(s.data); bm.free()
        s.data.materials.append(flat(self.name + "_staffwood", (0.30, 0.20, 0.12), rough=0.7, noise_bump=0.3))
        return s

    def _parent_bone(self, o, bone):
        bpy.context.view_layer.update()
        mw = o.matrix_world.copy() if o.parent else o.matrix_basis.copy()
        b = self.rig.data.bones[bone]
        o.parent = self.rig; o.parent_type = "BONE"; o.parent_bone = bone
        tail = self.rig.matrix_world @ b.matrix_local @ Matrix.Translation((0, b.length, 0))
        o.matrix_parent_inverse = tail.inverted()
        o.matrix_basis = mw

    # ---- controls (IK)
    def _controls(self):
        rig = self.rig
        pb = rig.pose.bones
        self.ctl = {}
        def ctl(n, bone, at_tail=False):
            b = rig.data.bones[bone]
            m = b.matrix_local.copy()
            if at_tail:
                m.translation = b.tail_local
            e = _empty(f"{self.name}_ctl_{n}", m.translation)
            e.rotation_quaternion = m.to_quaternion()
            e.hide_render = True
            self.ctl[n] = e
            return e
        c = ctl("pelvis", "hips")
        k = pb["hips"].constraints.new("COPY_TRANSFORMS"); k.target = c
        for s, sg in (("L", 1), ("R", -1)):
            f = ctl("foot." + s, "foot." + s)
            ik = pb["shin." + s].constraints.new("IK"); ik.target = f; ik.chain_count = 2
            kp = _empty(f"{self.name}_ctl_knee.{s}", self.J["knee." + s] + Vector((0, -0.5, 0)))
            kp.hide_render = True; self.ctl["knee." + s] = kp
            ik.pole_target = kp
            cr = pb["foot." + s].constraints.new("COPY_ROTATION"); cr.target = f
            h = ctl("hand." + s, "hand." + s)
            ik2 = pb["forearm." + s].constraints.new("IK"); ik2.target = h; ik2.chain_count = 2
            ep = _empty(f"{self.name}_ctl_elbow.{s}", self.J["elbow." + s] + Vector((sg * 0.15, 0.4, 0)))
            ep.hide_render = True; self.ctl["elbow." + s] = ep
            ik2.pole_target = ep
            cr2 = pb["hand." + s].constraints.new("COPY_ROTATION"); cr2.target = h
        look = _empty(f"{self.name}_look", self.J["head"] + Vector((0, -3, 0.0)))
        look.hide_render = True; self.ctl["look"] = look
        for bn, infl in (("neck", 0.35), ("head", 0.8)):
            dt = pb[bn].constraints.new("DAMPED_TRACK"); dt.target = look; dt.track_axis = "TRACK_Z"; dt.influence = infl
        self.ik_legs = [pb["shin.L"].constraints[0], pb["shin.R"].constraints[0]]
        self.ik_arms = [pb["forearm.L"].constraints[0], pb["forearm.R"].constraints[0]]
        self._calibrate_poles()
        if self.staff:
            s = self.staff
            hand = rig.data.bones["hand.R"]
            grip = hand.head_local.lerp(hand.tail_local, 0.45)
            s.location = grip + Vector((0, 0, -0.05))
            self._parent_bone(s, "hand.R")

    def _calibrate_poles(self):
        """Pick each IK pole angle so knees bend forward and elbows bend back."""
        dg = bpy.context.evaluated_depsgraph_get()
        rig = self.rig
        tests = [(-90, ), (90, ), (0, ), (180, )]
        def bend_dir(chain):
            a = rig.matrix_world @ rig.pose.bones[chain[0]].head
            m = rig.matrix_world @ rig.pose.bones[chain[0]].tail
            b = rig.matrix_world @ rig.pose.bones[chain[1]].tail
            ab = b - a
            return (m - a) - ab * ((m - a).dot(ab) / ab.length_squared)
        # bend the limbs a little so the bend direction is measurable
        for s in ("L", "R"):
            self.ctl["foot." + s].location.z += 0.12
            self.ctl["hand." + s].location.z += 0.12
        for ik, chain, pole, want in [
            (self.ik_legs[0], ("thigh.L", "shin.L"), "knee.L", Vector((0, -1, 0))),
            (self.ik_legs[1], ("thigh.R", "shin.R"), "knee.R", Vector((0, -1, 0))),
            (self.ik_arms[0], ("upper_arm.L", "forearm.L"), "elbow.L", Vector((0.4, 1, 0))),
            (self.ik_arms[1], ("upper_arm.R", "forearm.R"), "elbow.R", Vector((-0.4, 1, 0)))]:
            best = None
            for a in range(-180, 180, 15):
                ik.pole_angle = math.radians(a)
                bpy.context.view_layer.update()
                d = bend_dir(chain)
                score = d.normalized().dot(want.normalized()) if d.length > 1e-5 else -9
                if best is None or score > best[0]:
                    best = (score, a)
            ik.pole_angle = math.radians(best[1])
        for s in ("L", "R"):
            self.ctl["foot." + s].location.z -= 0.12
            self.ctl["hand." + s].location.z -= 0.12
        bpy.context.view_layer.update()

    # ---- animation
    def frame_of(self, origin, forward):
        f = Vector(forward).normalized(); f.z = 0; f.normalize()
        left = UP.cross(f)
        R = Matrix((left, -f, UP)).transposed()          # rest-space x->left, y->back, z->up
        return Matrix.Translation(origin) @ R.to_4x4()

    def _key(self, ob, f, loc=None, rot=None):
        if loc is not None:
            ob.location = loc; ob.keyframe_insert("location", frame=f)
        if rot is not None:
            ob.rotation_quaternion = rot; ob.keyframe_insert("rotation_quaternion", frame=f)

    def walk(self, start, end, t0, t1, fps=24, step=0.60, stance=0.62, look=None, staff_hand=True,
             start_frame=1):
        """Walk in a straight line from start to end between t0 and t1 seconds. Feet are planted
        on the ground during stance, so they never slide. Returns the foot plant list for checks."""
        start, end = Vector(start), Vector(end)
        fwd = (end - start); dist = fwd.length; fwd.normalize()
        v = dist / (t1 - t0)
        cyc = 2 * step / v                                  # seconds per stride (two steps)
        rig = self.rig; J = self.J
        rest = {n: rig.data.bones[n].matrix_local.copy() for n in ("hips", "foot.L", "foot.R", "hand.L", "hand.R")}
        plants = {"L": [], "R": []}
        n0 = start_frame
        nf = int(round((t1 - t0) * fps)) + 1
        hand_rest = {s: rest["hand." + s].translation.copy() for s in ("L", "R")}
        for i in range(nf):
            t = i / fps
            fr = n0 + i
            ph = t / cyc                                   # stride phase
            s_body = v * t
            F = self.frame_of(start + fwd * s_body, fwd)
            Rf = F.to_quaternion()
            # pelvis: bob twice per stride, sway toward the stance foot, small yaw and roll
            bob = -0.025 + 0.012 * math.cos(4 * math.pi * (ph - 0.155))
            sway = 0.016 * math.sin(2 * math.pi * (ph - 0.155 + 0.25))
            yaw = math.radians(4.0) * math.sin(2 * math.pi * ph)
            roll = math.radians(2.0) * math.sin(2 * math.pi * (ph + 0.25))
            p_loc = F @ (rest["hips"].translation + Vector((sway, 0, bob)))
            p_rot = Rf @ Quaternion(UP, yaw) @ Quaternion((0, 1, 0), roll) @ rest["hips"].to_quaternion()
            self._key(self.ctl["pelvis"], fr, p_loc, p_rot)
            # feet
            for s, off in (("L", 0.0), ("R", 0.5)):
                fp = (ph + off)
                cyc_i = math.floor(fp); u = fp - cyc_i
                rest_f = rest["foot." + s]
                lat = Vector((rest_f.translation.x, 0, 0))
                def plant_s(k):        # body distance at mid-stance of stride k
                    return v * ((k - off) * cyc + 0.5 * stance * cyc)
                if u < stance:
                    sp = plant_s(cyc_i)
                    pos = F.copy(); pos.translation = start + fwd * sp
                    loc = self.frame_of(start + fwd * sp, fwd) @ (rest_f.translation)
                    pitch = 0.0
                    if u > stance - 0.12:   # heel lifts before toe-off
                        pitch = -math.radians(22) * (u - (stance - 0.12)) / 0.12
                        loc = loc + UP * 0.03 * (u - (stance - 0.12)) / 0.12
                    plants[s].append((fr, sp, u))
                else:
                    w = (u - stance) / (1 - stance)
                    ws = w * w * (3 - 2 * w)
                    s_a, s_b = plant_s(cyc_i), plant_s(cyc_i + 1)
                    sp = s_a + (s_b - s_a) * ws
                    loc = self.frame_of(start + fwd * sp, fwd) @ rest_f.translation
                    loc = loc + UP * (0.03 * (1 - w) + 0.085 * math.sin(math.pi * w))
                    pitch = math.radians(-22 * (1 - w) * (1 - w) + 12 * math.sin(math.pi * w * 0.9) * w)
                left = UP.cross(fwd)
                q = Rf @ rest_f.to_quaternion()
                q = Quaternion(left, -pitch) @ q
                self._key(self.ctl["foot." + s], fr, loc, q)
                kp = self.frame_of(start + fwd * sp, fwd) @ (self.J["knee." + s] + Vector((0, -0.6, 0)))
                self._key(self.ctl["knee." + s], fr, kp)
            # arms swing opposite to the legs; the right hand holds the staff
            for s, off, sg in (("L", 0.5, 1), ("R", 0.0, -1)):
                swing = math.sin(2 * math.pi * (ph + off) - math.pi / 2)
                base = Vector((sg * 0.25, self.J["chest"].y + 0.01, 0.86))
                if s == "R" and self.staff and staff_hand:
                    hp = Vector((-0.24, self.J["chest"].y - 0.20, 1.02)) + Vector((0, -0.04 * swing, 0.01 * swing))
                else:
                    hp = base + Vector((0, -0.13 * swing, 0.03 * max(0, swing)))
                hp = hp + Vector((sway, 0, bob))
                rot = Rf @ rest["hand." + s].to_quaternion()
                if s == "R" and self.staff and staff_hand:
                    rot = Rf @ Quaternion((0, 0, 1), math.radians(-10)) @ Quaternion((1, 0, 0), math.radians(0)) @ \
                        Quaternion((0, 1, 0), math.radians(0)) @ rest["hand." + s].to_quaternion()
                self._key(self.ctl["hand." + s], fr, F @ hp, rot)
                ep = F @ (self.J["elbow." + s] + Vector((sg * 0.2, 0.45, 0)))
                self._key(self.ctl["elbow." + s], fr, ep)
            tgt = Vector(look) if look is not None else (F @ Vector((0, -4, 1.55)))
            self._key(self.ctl["look"], fr, tgt)
        if hasattr(self, "wind_space"):
            ws = self.wind_space
            ws.location = (0, 0, 0); ws.keyframe_insert("location", frame=n0)
            ws.location = (0.9 * (t1 - t0), 0.3 * (t1 - t0), 0.1); ws.keyframe_insert("location", frame=n0 + nf)
        self.plants = plants
        return plants

    def foot_slide(self, scene, frames):
        """Largest movement (m) of a planted foot between consecutive stance frames."""
        worst = 0.0
        for s in ("L", "R"):
            prev = None
            for fr, sp, u in self.plants[s]:
                if fr not in frames or u > 0.5:      # check flat-foot part of stance
                    prev = None; continue
                scene.frame_set(fr)
                p = (self.rig.matrix_world @ self.rig.pose.bones["foot." + s].head).copy()
                if prev is not None and prev[0] == sp:
                    worst = max(worst, (p - prev[1]).length)
                prev = (sp, p)
        return worst
