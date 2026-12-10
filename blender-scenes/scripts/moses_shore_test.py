"""Moses on the Red Sea shore: EEVEE test still with real materials, HDRI sky, haze.
   blender -b -noaudio --python scripts/moses_shore_test.py -- frame=60 out=stills/moses_shore_test.png
"""
import bpy, sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "lib"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import reset, arg, ROOT
from mathutils import Vector
import character as ch
import cinema as cn

sc = reset()
W, H = int(arg("w", 1080)), int(arg("h", 1920))
cn.render_setup(sc, W, H, 24, engine=arg("engine", "EEVEE"), samples=int(arg("samples", 32)))
cn.sky(sc, "klippad_sunrise_2", strength=0.55, sun_elev=12, sun_az=235, sun_strength=4.0)
cn.haze(sc, density=float(arg("haze", 0.0006)))
ground = cn.desert_ground(size=160, res=200, amp=0.3, shore_x=-6)
sea, oc = cn.sea(x0=-200, x1=-2, depth=-0.35)
cn.mountains(n=6, dist=(150, 240), az=(-40, 70))

# boulders and shrubs, kept off the walking line
rocks = cn.load_gltf("namaqualand_boulder_02") + cn.load_gltf("namaqualand_boulder_05")
shrubs = cn.load_gltf("shrub_02")
cn.scatter(rocks, ground, 14, (-4, 30, -30, 30), scale=(0.08, 0.3), seed=2, avoid=[(0, 0, 5)])
cn.scatter(shrubs, ground, 22, (-3, 30, -30, 30), scale=(0.6, 1.2), seed=5, avoid=[(0, 0, 3)])

p = ch.Person("moses", robe=(0.62, 0.52, 0.40), beard=(0.80, 0.78, 0.74), beard_len=0.09, staff=True)
p.walk((3, 0.4, 0), (-2, 0, 0), 0, 6, 24)          # walks toward the sea (−x)
f = int(arg("frame", 60)); sc.frame_set(f)
hips = p.rig.matrix_world @ p.rig.pose.bones["hips"].head
cn.dust(sc, (hips.x, hips.y, 1.2), size=(6, 6, 2.4), count=500)

cam = cn.camera(sc, lens=float(arg("lens", 45)), f_stop=2.0)
cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = 2.2
focus = Vector((hips.x, hips.y, float(arg("aimz", 1.25))))
cam.data.dof.focus_distance = 0  # set below
cpos = hips + Vector(map(float, arg("campos", "-2.2,-2.4,0.55").split(",")))
cam.location = cpos
cam.rotation_quaternion = ((focus - cpos).to_track_quat("-Z", "Y"))
cam.data.dof.focus_distance = (focus - cpos).length

sc.render.filepath = os.path.join(ROOT, arg("out", "stills/moses_shore_test.png"))
import time; t = time.time()
bpy.ops.render.render(write_still=True)
print("CHECK render seconds", round(time.time() - t, 1))
print("SAVED", sc.render.filepath)
