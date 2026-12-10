"""Shared helpers for every scene script: from common import *"""
import bpy, os, sys, math
from mathutils import Vector, Matrix, Quaternion

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []

def arg(key, default):
    for a in ARGS:
        if a.startswith(key + "="):
            return a.split("=", 1)[1]
    return default

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene

def solid_settings(scene, w=1920, h=1080, fps=24, seconds=10, sky=(0.62, 0.78, 0.93)):
    """Blender's quick solid view (Workbench), used for every layout render."""
    scene.render.engine = "BLENDER_WORKBENCH"
    sh = scene.display.shading
    sh.light = "STUDIO"
    sh.color_type = "MATERIAL"
    sh.show_shadows = False   # an enclosed room would sit in the ceiling's shadow
    sh.shadow_intensity = 0.6
    sh.show_cavity = True
    sh.cavity_type = "BOTH"
    sh.show_object_outline = True
    scene.display.render_aa = "8"
    scene.display.light_direction = (0.35, 0.55, 0.75)
    w_ = bpy.data.worlds.new("Sky"); w_.color = sky; scene.world = w_
    scene.render.resolution_x, scene.render.resolution_y = w, h
    scene.render.resolution_percentage = 100
    scene.render.fps = fps
    scene.frame_start, scene.frame_end = 1, int(round(fps * seconds))
    scene.render.image_settings.file_format = "PNG"

_MATS = {}
def M(rgb):
    key = tuple(round(c, 3) for c in rgb)
    if key not in _MATS:
        m = bpy.data.materials.new("c_%.2f_%.2f_%.2f" % key)
        m.diffuse_color = (*key, 1)
        _MATS[key] = m
    return _MATS[key]

def _finish(o, name, col, parent=None):
    o.name = name
    o.data.materials.append(M(col))
    if parent is not None:
        o.parent = parent
    return o

def box(name, x0, x1, y0, y1, z0, z1, col, bevel=0.0, parent=None):
    bpy.ops.mesh.primitive_cube_add(location=((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    o = bpy.context.object
    o.scale = ((x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2)
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new("bevel", "BEVEL"); b.width = bevel; b.segments = 3
    return _finish(o, name, col, parent)

def cyl(name, x, y, z0, z1, r, col, r2=None, verts=32, parent=None):
    if r2 is None:
        bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=z1 - z0, vertices=verts, location=(x, y, (z0 + z1) / 2))
    else:
        bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=z1 - z0, vertices=verts, location=(x, y, (z0 + z1) / 2))
    o = bpy.context.object
    bpy.ops.object.shade_smooth()
    return _finish(o, name, col, parent)

def ball(name, loc, radii, col, parent=None):
    """Ellipsoid. radii = r or (rx, ry, rz)."""
    if not isinstance(radii, (tuple, list)):
        radii = (radii,) * 3
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=32, ring_count=16, location=loc)
    o = bpy.context.object
    o.scale = radii
    bpy.ops.object.transform_apply(scale=True)
    bpy.ops.object.shade_smooth()
    return _finish(o, name, col, parent)

def limb(name, p0, p1, r, col, parent=None):
    """Rounded limb (stretched sphere) between two points."""
    p0, p1 = Vector(p0), Vector(p1)
    d = p1 - p0
    o = ball(name, (0, 0, 0), (r, r, d.length / 2 + r * 0.6), col)
    o.matrix_world = Matrix.Translation((p0 + p1) / 2) @ d.to_track_quat("Z", "Y").to_matrix().to_4x4()
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    if parent is not None:
        o.parent = parent
    return o

def cone_to(name, base, tip, r, col, parent=None):
    base, tip = Vector(base), Vector(tip)
    d = tip - base
    bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=0, depth=d.length, vertices=16, location=(0, 0, 0))
    o = bpy.context.object
    o.matrix_world = Matrix.Translation((base + tip) / 2) @ d.to_track_quat("Z", "Y").to_matrix().to_4x4()
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    return _finish(o, name, col, parent)

def empty(name, loc=(0, 0, 0)):
    o = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(o)
    o.location = loc
    return o

def look_cam(name, pos, target, lens=24.0):
    cd = bpy.data.cameras.new(name)
    cd.lens = lens; cd.sensor_width = 36.0; cd.sensor_fit = "HORIZONTAL"
    cd.clip_start = 0.05; cd.clip_end = 1000
    o = bpy.data.objects.new(name, cd)
    bpy.context.scene.collection.objects.link(o)
    o.location = pos
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = (Vector(target) - Vector(pos)).to_track_quat("-Z", "Y")
    return o

def save_blend(name):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, "blend", f"{name}.blend"))

def still(path, frame=None):
    sc = bpy.context.scene
    if frame is not None:
        sc.frame_set(frame)
    sc.render.filepath = os.path.join(ROOT, "stills", path)
    bpy.ops.render.render(write_still=True)

def render_frames(name):
    sc = bpy.context.scene
    sc.render.filepath = os.path.join(ROOT, "renders", name, "f_")
    bpy.ops.render.render(animation=True)
