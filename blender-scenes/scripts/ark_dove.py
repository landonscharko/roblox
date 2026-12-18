"""Noah's ark, Genesis 8: the dove leaves through the ark's window and comes back.

Layout in plain solid shapes, real sizes in metres.
  x: along the ark (-10 .. 10 inside this deck)   y: across it (+y = the window side)   z: up

Run:  ./render.sh scripts/ark_dove.py mode=layout              -> four layout stills
      ./render.sh scripts/ark_dove.py mode=shot                -> 10 s chase shot (dove, chase camera)
      ./render.sh scripts/ark_dove.py mode=shot cam=low        -> same moment, low camera by the round table
      ./render.sh scripts/ark_dove.py mode=shot bird=raven     -> same shot with the raven (Genesis 8:7)
"""
import bpy, sys, os, math
from mathutils import Vector, Matrix, Quaternion
from mathutils.bvhtree import BVHTree
from bpy_extras.object_utils import world_to_camera_view
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

MODE = arg("mode", "layout")
BIRD = arg("bird", "dove")
CAMV = arg("cam", "chase")
FPS, DUR = 24, 10
NAME = arg("name", f"ark_{BIRD}_{CAMV}" if MODE == "shot" else "ark_layout")

scene = reset()
solid_settings(scene, 1920, 1080, FPS, DUR)

SOLID = []          # static things the camera must not touch
def S(o):
    SOLID.append(o); return o

# ---------------------------------------------------------------- colours
WOOD_FLOOR = (0.74, 0.60, 0.43)
WOOD_WALL = (0.86, 0.75, 0.58)
WOOD_CEIL = (0.80, 0.68, 0.50)
BEAM = (0.55, 0.41, 0.27)
HULL = (0.33, 0.25, 0.17)        # pitch-covered outside (Gen 6:14)
STONE = (0.80, 0.78, 0.72)
SACK = (0.52, 0.53, 0.55)        # grey wool-covered bench
CUSH = (0.60, 0.61, 0.63)
CLAY = (0.78, 0.45, 0.26)
GRASS = (0.42, 0.60, 0.28)
OLIVE = (0.40, 0.48, 0.30)
TRUNK = (0.40, 0.32, 0.24)
ROCK = (0.62, 0.60, 0.56)
SKIN = (0.74, 0.55, 0.40)

# ---------------------------------------------------------------- the deck (inside)
S(box("floor", -10.3, 10.3, -6.3, 6.0, -0.2, 0.0, WOOD_FLOOR))
S(box("ceiling", -10.3, 10.3, -6.3, 6.0, 4.5, 4.7, WOOD_CEIL))
S(box("wall_back", -10.3, 10.3, -6.3, -6.0, 0, 4.5, WOOD_WALL))
S(box("wall_left", -10.3, -10.0, -6.0, 6.0, 0, 4.5, WOOD_WALL))
S(box("wall_right", 10.0, 10.3, -6.0, 6.0, 0, 4.5, WOOD_WALL))
for i, x in enumerate([-7.5, -5.0, -2.5, 2.5, 5.0, 7.5]):
    S(box(f"beam_{i}", x - 0.15, x + 0.15, -6.0, 6.0, 4.18, 4.5, BEAM))

# window wall: the outside of the hull, with the big window opening x -2.4..2.4, z 0..2.4
S(box("hull_left", -45, -2.4, 6.0, 6.3, -3.0, 9.0, HULL))
S(box("hull_right", 2.4, 45, 6.0, 6.3, -3.0, 9.0, HULL))
S(box("hull_over_window", -2.4, 2.4, 6.0, 6.3, 2.4, 9.0, HULL))
S(box("window_lintel", -2.55, 2.55, 5.88, 6.0, 2.4, 2.62, BEAM))
for s in (-1, 1):
    S(box(f"window_jamb_{s}", s * 2.4 - 0.15, s * 2.4 + 0.15, 5.88, 6.0, 0, 2.4, BEAM))
# roof and the rest of the hull for the outside view
S(box("roof", -46, 46, -7.0, 7.0, 9.0, 9.35, HULL))
S(box("roof_ridge", -46, 46, -1.0, 1.0, 9.35, 10.3, HULL))
S(box("hull_end_left", -46, -45, -6.3, 6.3, -3.0, 9.0, HULL))
S(box("hull_end_right", 45, 46, -6.3, 6.3, -3.0, 9.0, HULL))

# four sliding shutters in the window: the two middle ones slide open in the shot
SHUT = (0.47, 0.34, 0.21)
DOORS = {}
DOORS["d1"] = box("shutter_outer_left", -2.4, -1.2, 5.85, 5.95, 0.02, 2.38, SHUT)
DOORS["d4"] = box("shutter_outer_right", 1.2, 2.4, 5.85, 5.95, 0.02, 2.38, SHUT)
DOORS["d2"] = box("shutter_middle_left", -1.2, 0.0, 5.72, 5.82, 0.02, 2.38, (0.55, 0.40, 0.25))
DOORS["d3"] = box("shutter_middle_right", 0.0, 1.2, 5.72, 5.82, 0.02, 2.38, (0.55, 0.40, 0.25))
for k in ("d1", "d4"):
    S(DOORS[k])
DOOR_BOX0 = {"d2": (-1.2, 0.0, 5.72, 5.82, 0.02, 2.38), "d3": (0.0, 1.2, 5.72, 5.82, 0.02, 2.38)}

def door_open(t):                     # 0 shut .. 1 open, between 5.0 s and 6.4 s
    s = min(1, max(0, (t - 5.0) / 1.4))
    return s * s * (3 - 2 * s)

# ---------------------------------------------------------------- long stone-topped table ("island")
S(box("table_top", -1.5, 1.5, -1.55, -0.45, 0.85, 0.95, STONE, bevel=0.02))
S(box("table_base", -1.4, 1.4, -1.45, -0.55, 0.0, 0.85, (0.45, 0.34, 0.22)))
for i, x in enumerate([-1.0, 0.0, 1.0]):
    S(cyl(f"stool_{i}", x, -1.95, 0.0, 0.48, 0.18, (0.38, 0.28, 0.18)))
    # hanging clay lamps on cords
    S(ball(f"lamp_{i}", (x, -1.0, 2.45), 0.16, CLAY))
    S(cyl(f"lamp_cord_{i}", x, -1.0, 2.6, 4.18, 0.012, BEAM))

# ---------------------------------------------------------------- grey corner bench ("corner sofa")
S(box("bench_long_seat", -8.4, -4.6, -0.8, 0.1, 0.0, 0.42, SACK, bevel=0.05))
S(box("bench_long_back", -8.4, -4.6, -0.8, -0.5, 0.42, 0.85, SACK, bevel=0.05))
S(box("bench_short_seat", -8.4, -7.5, 0.1, 3.0, 0.0, 0.42, SACK, bevel=0.05))
S(box("bench_short_back", -8.4, -8.1, -0.8, 3.0, 0.42, 0.85, SACK, bevel=0.05))
for i, (x0, x1) in enumerate([(-8.05, -6.9), (-6.85, -5.75), (-5.7, -4.65)]):
    S(box(f"cushion_long_{i}", x0, x1, -0.48, 0.08, 0.42, 0.58, CUSH, bevel=0.05))
for i, (y0, y1) in enumerate([(0.15, 1.5), (1.55, 2.95)]):
    S(box(f"cushion_short_{i}", -8.05, -7.52, y0, y1, 0.42, 0.58, CUSH, bevel=0.05))
# round low wooden table ("coffee table")
S(cyl("round_table_top", -6.2, 1.2, 0.32, 0.38, 0.5, (0.60, 0.44, 0.27)))
S(cyl("round_table_foot", -6.2, 1.2, 0.0, 0.32, 0.12, (0.42, 0.31, 0.20)))

# ---------------------------------------------------------------- animal pen
PEN = (0.42, 0.31, 0.20)
S(box("pen_rail_front", 6.4, 9.95, 1.15, 1.25, 0.0, 0.9, PEN))
S(box("pen_rail_left", 6.4, 6.5, 1.15, 5.6, 0.0, 0.9, PEN))
S(box("straw", 6.5, 9.95, 1.25, 5.6, 0.0, 0.08, (0.82, 0.72, 0.42)))

def animal(name, x, y, face_deg, col, size=1.0, neck=0.0):
    T = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(math.radians(face_deg), 4, "Z")
    def P(v): return (T @ Vector(v)).to_tuple()
    s = size
    S(ball(name + "_body", P((0, 0, 0.55 * s)), (0.42 * s, 0.24 * s, 0.24 * s), col))
    for i, (lx, ly) in enumerate([(0.26, 0.13), (0.26, -0.13), (-0.26, 0.13), (-0.26, -0.13)]):
        S(limb(f"{name}_leg{i}", P((lx * s, ly * s, 0.42 * s)), P((lx * s, ly * s, 0.04)), 0.045 * s, col))
    hz = (0.78 + neck) * s
    S(ball(name + "_head", P((0.5 * s, 0, hz)), (0.15 * s, 0.11 * s, 0.11 * s), col))
    S(cone_to(name + "_nose", P((0.62 * s, 0, hz)), P((0.72 * s, 0, hz - 0.02)), 0.045 * s, (0.15, 0.12, 0.1)))

animal("sheep_a", 7.6, 2.3, 200, (0.93, 0.91, 0.86))
animal("sheep_b", 8.6, 3.2, 150, (0.88, 0.86, 0.80))
animal("goat_a", 7.4, 4.4, 250, (0.45, 0.33, 0.22))
animal("goat_b", 9.0, 4.8, 190, (0.30, 0.22, 0.15))

# ---------------------------------------------------------------- people: rounded bodies, a nose on every head
def person(name, x, y, face_deg, col, pose="stand", h=1.0):
    T = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(math.radians(face_deg), 4, "Z")
    def P(v): return (T @ Vector((v[0] * h, v[1] * h, v[2] * h))).to_tuple()
    dark = tuple(c * 0.7 for c in col)
    if pose == "stand":
        S(cyl(name + "_robe", x, y, 0.04, 1.0 * h, 0.27 * h, dark, r2=0.19 * h))
        for s in (-1, 1):
            S(ball(f"{name}_foot{s}", P((0.08, s * 0.1, 0.05)), (0.11 * h, 0.06 * h, 0.05 * h), (0.3, 0.22, 0.15)))
        tz = 1.22
    else:  # seated on a 0.48 m stool: knees and hips bent
        for s in (-1, 1):
            S(limb(f"{name}_thigh{s}", P((0.0, s * 0.11, 0.58)), P((0.42, s * 0.11, 0.6)), 0.085 * h, dark))
            S(limb(f"{name}_shin{s}", P((0.44, s * 0.11, 0.58)), P((0.46, s * 0.11, 0.08)), 0.065 * h, dark))
            S(ball(f"{name}_foot{s}", P((0.54, s * 0.11, 0.05)), (0.11 * h, 0.06 * h, 0.05 * h), (0.3, 0.22, 0.15)))
        tz = 0.88
    S(ball(name + "_body", P((0, 0, tz)), (0.16 * h, 0.22 * h, 0.33 * h), col))
    hz = tz + 0.43
    S(ball(name + "_head", P((0, 0, hz)), 0.12 * h, SKIN))
    S(cone_to(name + "_nose", P((0.105, 0, hz - 0.01)), P((0.175, 0, hz - 0.02)), 0.03 * h, (0.62, 0.42, 0.30)))
    for s in (-1, 1):
        sh, el = P((0, s * 0.24, tz + 0.2)), P((0.05, s * 0.28, tz - 0.06))
        hand = P((0.12, s * 0.25, tz - 0.3)) if pose == "stand" else P((0.36, s * 0.2, 0.99))
        if pose != "stand":
            el = P((0.14, s * 0.29, tz - 0.06))
        S(limb(f"{name}_upperarm{s}", sh, el, 0.055 * h, col))
        S(limb(f"{name}_forearm{s}", el, hand, 0.048 * h, col))

person("noah", 3.1, 4.6, 160, (0.88, 0.85, 0.78))               # by the window
person("noahs_wife", -3.3, 4.9, 20, (0.56, 0.26, 0.46))
person("shem", -1.0, -1.98, 90, (0.20, 0.36, 0.72), "sit")       # three sons at the long table
person("ham", 0.0, -1.98, 90, (0.76, 0.36, 0.15), "sit")
person("japheth", 1.0, -1.98, 90, (0.22, 0.56, 0.31), "sit")
person("shems_wife", 5.6, 1.7, 0, (0.86, 0.62, 0.20), h=0.95)   # their wives at the pen
person("hams_wife", 5.5, 2.9, 10, (0.40, 0.62, 0.78), h=0.95)
person("japheths_wife", 5.7, 4.1, -10, (0.72, 0.46, 0.56), h=0.95)

# ---------------------------------------------------------------- outside: rock ledge, meadow, olive trees
S(box("ground", -200, 200, 6.3, 70, -0.3, 0.0, GRASS))
S(box("rock_ledge", -5.0, 5.0, 6.3, 11.0, -0.1, 0.03, ROCK))
S(box("flat_rock_table", 1.4, 3.2, 8.1, 9.1, 0.0, 0.72, (0.58, 0.55, 0.50), bevel=0.06))
for i, (x, y) in enumerate([(1.6, 7.5), (3.0, 7.5), (1.6, 9.7), (3.0, 9.7)]):
    S(box(f"rock_seat_{i}", x - 0.22, x + 0.22, y - 0.2, y + 0.2, 0.0, 0.42, (0.55, 0.52, 0.48), bevel=0.05))
for i, x in enumerate([1.9, 2.6]):
    S(cyl(f"water_jar_{i}", x, 8.6, 0.72, 1.05, 0.11, CLAY, r2=0.07))
for i, x in enumerate(range(-24, 25, 6)):
    S(cyl(f"olive_trunk_{i}", x, 34.0, 0.0, 1.5, 0.16, TRUNK))
    S(ball(f"olive_crown_{i}", (x, 34.0, 2.4), (1.7, 1.5, 1.2), OLIVE))
S(box("floodwater", -400, 400, 70, 500, -2.0, -1.5, (0.33, 0.48, 0.58)))
for i, (x, y, r, hgt) in enumerate([(-90, 190, 70, 60), (10, 230, 90, 85), (120, 180, 60, 50)]):
    cyl(f"mountain_{i}", x, y, -2.0, hgt, r, (0.50, 0.55, 0.48), r2=r * 0.12, verts=48)

# ---------------------------------------------------------------- the bird (yellow dove / red raven, for the layout)
bird = empty("bird")
bird.rotation_mode = "QUATERNION"
if BIRD == "dove":
    C = (1.0, 0.84, 0.08)
    ball("dove_body", (0, 0, 0), (0.15, 0.065, 0.065), C, bird)
    ball("dove_head", (0.15, 0, 0.04), 0.048, C, bird)
    cone_to("dove_beak", (0.19, 0, 0.035), (0.235, 0, 0.03), 0.016, (0.95, 0.45, 0.1), bird)
    for s in (-1, 1):
        box(f"dove_wing{s}", -0.08, 0.06, min(0, s * 0.26), max(0, s * 0.26), -0.008, 0.008, C, parent=bird)
    box("dove_tail", -0.24, -0.12, -0.05, 0.05, -0.006, 0.006, C, parent=bird)
else:  # the raven Noah sent out first (Genesis 8:7)
    C = (0.86, 0.10, 0.10)
    ball("raven_body", (0, 0, 0), (0.22, 0.085, 0.085), C, bird)
    ball("raven_head", (0.21, 0, 0.05), 0.065, C, bird)
    cone_to("raven_beak", (0.26, 0, 0.045), (0.34, 0, 0.035), 0.022, (0.15, 0.12, 0.10), bird)
    for s in (-1, 1):
        box(f"raven_wing{s}", -0.12, 0.08, min(0, s * 0.42), max(0, s * 0.42), -0.01, 0.01, C, parent=bird)
    box("raven_tail", -0.38, -0.18, -0.07, 0.07, -0.008, 0.008, C, parent=bird)

# ---------------------------------------------------------------- motion paths (seconds, position)
V = Vector
BIRD_KEYS = [
    (0.0, V((9.6, -5.75, 1.85))),     # 0-1  glides in past the lens
    (1.0, V((5.2, -2.6, 1.6))),
    (2.0, V((2.6, -1.15, 1.38))),     # 1-4  crosses the long table
    (3.0, V((0.0, -0.95, 1.32))),
    (4.0, V((-3.0, -1.3, 1.25))),
    (4.7, V((-5.2, -1.7, 1.15))),     # 4-6  banks round the bench ...
    (5.3, V((-7.0, -0.3, 1.08))),
    (5.75, V((-6.5, 1.15, 0.6))),     #      ... and skims the round table
    (6.3, V((-4.5, 2.7, 0.95))),
    (7.0, V((-0.5, 5.3, 1.45))),      # 6-8  out through the window, over the ledge
    (7.4, V((0.1, 7.2, 1.6))),
    (8.0, V((0.6, 9.8, 1.95))),
    (8.8, V((2.0, 15.2, 3.4))),       # 8-10 loops back toward the ark
    (9.35, V((0.6, 17.6, 4.4))),
    (9.75, V((-0.9, 15.6, 3.95))),
    (10.0, V((-1.1, 13.6, 3.5))),
]
MAIN_POS, MAIN_AIM = V((8.6, -4.9, 1.6)), V((-3.0, 2.5, 1.1))
CAM_KEYS = [
    (0.0, MAIN_POS, "hold"),
    (0.9, MAIN_POS, "hold"),
    (1.7, V((7.2, -3.8, 1.75))),
    (2.5, V((4.7, -2.05, 1.92))),
    (3.4, V((1.8, -1.45, 1.95))),      # passes a hanging lamp
    (4.3, V((-1.4, -1.65, 1.85))),
    (5.0, V((-4.0, -2.3, 1.55))),
    (5.6, V((-5.9, -1.6, 1.35))),
    (6.1, V((-6.2, -0.35, 1.22))),     # low over the bench cushions
    (6.6, V((-5.0, 1.7, 1.18))),
    (7.2, V((-1.7, 4.2, 1.45))),
    (7.65, V((-0.1, 5.95, 1.55))),     # through the window, past the frame
    (8.2, V((0.25, 8.5, 1.9))),
    (9.0, V((1.4, 13.6, 2.85))),
    (9.5, V((2.3, 18.4, 3.45))),
    (10.0, V((1.7, 22.0, 3.65))),
]

def herp(keys, t):
    if t <= keys[0][0]:
        return keys[0][1].copy()
    if t >= keys[-1][0]:
        return keys[-1][1].copy()
    i = max(j for j in range(len(keys) - 1) if keys[j][0] <= t)
    def tan(j):
        if len(keys[j]) > 2 and keys[j][2] == "hold":
            return V((0, 0, 0))
        a, b = max(0, j - 1), min(len(keys) - 1, j + 1)
        return (keys[b][1] - keys[a][1]) / (keys[b][0] - keys[a][0])
    t0, p0 = keys[i][0], keys[i][1]
    t1, p1 = keys[i + 1][0], keys[i + 1][1]
    dt = t1 - t0
    m0, m1 = tan(i) * dt, tan(i + 1) * dt
    s = (t - t0) / dt
    s2, s3 = s * s, s * s * s
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * m1

def smoothstep(a, b, x):
    s = min(1, max(0, (x - a) / (b - a)))
    return s * s * (3 - 2 * s)

def bird_pose(t):
    p = herp(BIRD_KEYS, t)
    e = 1 / 48
    v = herp(BIRD_KEYS, t + e) - herp(BIRD_KEYS, t - e)
    yaw = math.atan2(v.y, v.x)
    pitch = math.atan2(v.z, math.hypot(v.x, v.y))
    v2 = herp(BIRD_KEYS, t + 2 * e) - herp(BIRD_KEYS, t)
    v1 = herp(BIRD_KEYS, t) - herp(BIRD_KEYS, t - 2 * e)
    dyaw = math.atan2(v2.y, v2.x) - math.atan2(v1.y, v1.x)
    dyaw = (dyaw + math.pi) % (2 * math.pi) - math.pi
    yaw_rate = dyaw / (2 * e)                        # rad per second
    roll = max(-1.0, min(1.0, -0.32 * yaw_rate))     # leans into turns
    q = (Matrix.Rotation(yaw, 4, "Z") @ Matrix.Rotation(-pitch, 4, "Y") @ Matrix.Rotation(roll, 4, "X")).to_quaternion()
    return p, q, roll

def cam_pose(t):
    if CAMV == "low":   # fixed low camera beside the round table, turning to follow the bird
        pos = V((-5.45, 0.42, 0.3))
        aim = sum((herp(BIRD_KEYS, t + k * 0.05) for k in range(-3, 4)), V()) / 7
        return pos, (aim - pos).to_track_quat("-Z", "Y")
    pos = herp(CAM_KEYS, t)
    dove = sum((herp(BIRD_KEYS, t + k * 0.04) for k in range(-3, 4)), V()) / 7
    w = smoothstep(0.7, 1.7, t)
    aim = MAIN_AIM.lerp(dove, w)
    house = V((-0.3, 6.3, 3.2))
    aim = aim.lerp(dove.lerp(house, 0.45), smoothstep(9.2, 10.0, t))
    return pos, (aim - pos).to_track_quat("-Z", "Y")

# ---------------------------------------------------------------- cameras
cam = look_cam("camera", MAIN_POS, MAIN_AIM, lens=24)
scene.camera = cam

if MODE == "layout":
    p, q, _ = bird_pose(1.6)
    bird.location, bird.rotation_quaternion = p, q
    views = {
        "main": (MAIN_POS, MAIN_AIM),
        "from_window_corner": (V((-9.3, 5.4, 1.7)), V((3.0, -2.2, 1.0))),
        "from_back_left": (V((-9.3, -5.4, 2.4)), V((3.5, 3.5, 0.8))),
        "outside_meadow": (V((7.0, 24.0, 3.2)), V((-0.5, 6.0, 2.5))),
    }
    for k, (pp, aa) in views.items():
        cam.location = pp
        cam.rotation_quaternion = (aa - pp).to_track_quat("-Z", "Y")
        still(f"ark_layout_{k}.png")
        print("SAVED", f"stills/ark_layout_{k}.png")
    save_blend("ark_layout")

# ---------------------------------------------------------------- animate (one key per frame)
if MODE == "shot":
    nF = scene.frame_end
    if CAMV == "low":   # the low camera covers the moment the bird passes over the round table
        scene.frame_start, scene.frame_end = int(4.8 * FPS) + 1, int(7.8 * FPS)
    for f in range(1, nF + 1):
        t = (f - 1) / FPS
        p, q, _ = bird_pose(t)
        bird.location, bird.rotation_quaternion = p, q
        bird.keyframe_insert("location", frame=f)
        bird.keyframe_insert("rotation_quaternion", frame=f)
        cp, cq = cam_pose(t)
        cam.location, cam.rotation_quaternion = cp, cq
        cam.keyframe_insert("location", frame=f)
        cam.keyframe_insert("rotation_quaternion", frame=f)
        o = door_open(t)
        DOORS["d2"].location.x = -1.2 * o
        DOORS["d3"].location.x = 1.2 * o
        DOORS["d2"].keyframe_insert("location", frame=f)
        DOORS["d3"].keyframe_insert("location", frame=f)
    for ob in [bird, cam, DOORS["d2"], DOORS["d3"]]:
        for fc in ob.animation_data.action.fcurves if hasattr(ob.animation_data.action, "fcurves") else []:
            for kp in fc.keyframe_points:
                kp.interpolation = "LINEAR"

    # ------------------------------------------------------------ checks
    dg = bpy.context.evaluated_depsgraph_get()
    verts, polys = [], []
    for o in SOLID:
        oe = o.evaluated_get(dg)
        me = oe.to_mesh()
        mw = o.matrix_world
        base = len(verts)
        verts += [mw @ v.co for v in me.vertices]
        polys += [[base + i for i in p.vertices] for p in me.polygons]
        oe.to_mesh_clear()
    bvh = BVHTree.FromPolygons(verts, polys)

    def door_boxes(t):
        o = door_open(t)
        out = []
        for k, sx in (("d2", -1.2), ("d3", 1.2)):
            x0, x1, y0, y1, z0, z1 = DOOR_BOX0[k]
            out.append((x0 + sx * o, x1 + sx * o, y0, y1, z0, z1))
        return out

    def dist_box(p, b):
        dx = max(b[0] - p.x, 0, p.x - b[1]); dy = max(b[2] - p.y, 0, p.y - b[3]); dz = max(b[4] - p.z, 0, p.z - b[5])
        return math.sqrt(dx * dx + dy * dy + dz * dz)

    def ray_box(o, d, b, tmax):
        t0, t1 = 0.0, tmax
        for a, (lo, hi) in enumerate(((b[0], b[1]), (b[2], b[3]), (b[4], b[5]))):
            if abs(d[a]) < 1e-9:
                if o[a] < lo or o[a] > hi:
                    return False
                continue
            ta, tb = (lo - o[a]) / d[a], (hi - o[a]) / d[a]
            if ta > tb: ta, tb = tb, ta
            t0, t1 = max(t0, ta), min(t1, tb)
            if t0 > t1:
                return False
        return True

    worst_cam = (9, 0); worst_bird = (9, 0)
    for k in range(0, nF * 4 + 1):
        t = k / (FPS * 4)
        cp, _ = cam_pose(t)
        _, _, _, dd = bvh.find_nearest(cp)
        dd = min([dd if dd is not None else 99] + [dist_box(cp, b) for b in door_boxes(t)])
        if dd < worst_cam[0]:
            worst_cam = (dd, t)
        bp, _, _ = bird_pose(t)
        _, _, _, db = bvh.find_nearest(bp)
        db = min([db if db is not None else 99] + [dist_box(bp, b) for b in door_boxes(t)])
        if db < worst_bird[0]:
            worst_bird = (db, t)
    print("CHECK camera closest to anything solid: %.2f m at %.2f s" % worst_cam)
    print("CHECK bird closest to anything solid:   %.2f m at %.2f s" % worst_bird)

    run, worst_run, hidden_at = 0, 0, None
    for f in range(scene.frame_start, scene.frame_end + 1):
        scene.frame_set(f)
        t = (f - 1) / FPS
        bp = bird.matrix_world.translation.copy()
        cp = cam.matrix_world.translation.copy()
        uv = world_to_camera_view(scene, cam, bp)
        visible = 0.0 <= uv.x <= 1.0 and 0.0 <= uv.y <= 1.0 and uv.z > 0
        if visible:
            d = bp - cp
            L = d.length
            hit, _, _, hd = bvh.ray_cast(cp, d.normalized(), L - 0.2)
            if hit is not None or any(ray_box(cp, d.normalized(), b, L - 0.2) for b in door_boxes(t)):
                visible = False
        run = 0 if visible else run + 1
        if run > worst_run:
            worst_run, hidden_at = run, t
    print("CHECK longest time the bird is hidden or out of frame: %.2f s (ending %.2f s)" % (worst_run / FPS, hidden_at or 0))

    save_blend(NAME)
    os.makedirs(os.path.join(ROOT, "renders", NAME), exist_ok=True)
    open(os.path.join(ROOT, "renders", NAME, "fps.txt"), "w").write(str(FPS))
    if arg("render", "1") == "1":
        still(f"{NAME}_start.png", frame=int(arg("start_frame", "40")))
        still(f"{NAME}_end.png", frame=int(arg("end_frame", "238")))
        render_frames(NAME)
        print("SAVED", f"renders/{NAME}")
