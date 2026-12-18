import bpy,math,random,sys,time
from mathutils import Vector
R=random.Random(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=20;s.cycles.use_denoising=True;s.cycles.use_adaptive_sampling=True
s.cycles.max_bounces=4;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=2;s.cycles.transmission_bounces=2;s.cycles.volume_bounces=0
s.render.resolution_x,s.render.resolution_y=1080,1920;s.render.fps=30;s.frame_start,s.frame_end=1,240
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
FR=lambda sec:int(round(sec*30))+1
def mat(name,base=(0,0,0),rough=.5,em=None,es=0,metal=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;p=m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value=(*base,1);p.inputs["Roughness"].default_value=rough;p.inputs["Metallic"].default_value=metal
    if em:p.inputs["Emission Color"].default_value=(*em,1);p.inputs["Emission Strength"].default_value=es
    return m
def key(ob,path,frames_vals,interp='BEZIER',idx=-1):
    for f,v in frames_vals:
        setattr(ob,path,v) if idx<0 else getattr(ob,path).__setitem__(idx,v)
        ob.keyframe_insert(path,frame=f,index=idx)
# ---- world: night gradient + stars, mist
w=bpy.data.worlds.new("W");s.world=w;w.use_nodes=True;nt=w.node_tree;N=nt.nodes;L=nt.links
bg=N["Background"];tc=N.new("ShaderNodeTexCoord");sep=N.new("ShaderNodeSeparateXYZ");cr=N.new("ShaderNodeValToRGB")
L.new(tc.outputs["Generated"],sep.inputs[0]);L.new(sep.outputs["Z"],cr.inputs[0])
cr.color_ramp.elements[0].position=.45;cr.color_ramp.elements[0].color=(.06,.09,.2,1);cr.color_ramp.elements[1].position=.75;cr.color_ramp.elements[1].color=(.005,.01,.035,1)
nz=N.new("ShaderNodeTexNoise");nz.inputs["Scale"].default_value=900;st=N.new("ShaderNodeValToRGB");st.color_ramp.elements[0].position=.72;st.color_ramp.elements[1].position=.74
L.new(tc.outputs["Generated"],nz.inputs["Vector"]);L.new(nz.outputs["Fac"],st.inputs[0])
add=N.new("ShaderNodeMixRGB");add.blend_type='ADD';add.inputs[0].default_value=.9
L.new(cr.outputs["Color"],add.inputs[1]);L.new(st.outputs["Color"],add.inputs[2]);L.new(add.outputs["Color"],bg.inputs["Color"]);bg.inputs["Strength"].default_value=1.0
w.mist_settings.start=8;w.mist_settings.depth=110;w.mist_settings.falloff='QUADRATIC'
bpy.context.view_layer.use_pass_mist=True
# ---- ocean with channel cut
bpy.ops.mesh.primitive_plane_add(size=2,location=(0,60,0));oc=bpy.context.object;oc.name="Ocean"
om=oc.modifiers.new("Ocean","OCEAN");om.geometry_mode='GENERATE';om.size=1;om.spatial_size=220;om.resolution=10;om.repeat_x=1;om.repeat_y=1;om.wave_scale=.9;om.choppiness=1.1;om.wind_velocity=14
om.time=1;om.keyframe_insert("time",frame=1);om.time=5;om.keyframe_insert("time",frame=240)
for fc in oc.animation_data.action.fcurves:
    for k in fc.keyframe_points:k.interpolation='LINEAR'
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,112,0));cut=bpy.context.object;cut.name="Cut";cut.scale=(.01,200,20);cut.hide_render=True;cut.display_type='WIRE'
bo=oc.modifiers.new("Bool","BOOLEAN");bo.object=cut;bo.operation='DIFFERENCE';bo.solver='FAST'
WAT=mat("Water",(.01,.05,.09),.08);oc.data.materials.append(WAT)
pw=WAT.node_tree.nodes["Principled BSDF"];pw.inputs["Specular IOR Level"].default_value=.8
# channel opening: half width 0 -> 7
cut.scale.x=.01;cut.keyframe_insert("scale",frame=FR(.8),index=0);cut.scale.x=16;cut.keyframe_insert("scale",frame=FR(4.5),index=0)
# seabed
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,110,-.6));sb=bpy.context.object;sb.scale=(60,200,1)
sbm=mat("Seabed",(.09,.06,.035),.45);sb.data.materials.append(sbm)
# ---- water walls
WW=mat("WallWater",(.002,.015,.03),.05)
nt2=WW.node_tree;p2=nt2.nodes["Principled BSDF"];lw=nt2.nodes.new("ShaderNodeLayerWeight");lw.inputs["Blend"].default_value=.15
cm=nt2.nodes.new("ShaderNodeMath");cm.operation='MULTIPLY';cm.inputs[1].default_value=.55
nt2.links.new(lw.outputs["Facing"],cm.inputs[0]);p2.inputs["Emission Color"].default_value=(.25,.65,.9,1);nt2.links.new(cm.outputs[0],p2.inputs["Emission Strength"])
walls=[]
for side in (-1,1):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(side*7,112,0));wl=bpy.context.object;wl.name=f"Wall{side}";wl.scale=(3,196,1)
    sub=wl.modifiers.new("Sub","SUBSURF");sub.levels=3;sub.render_levels=3;sub.subdivision_type='SIMPLE'
    tex=bpy.data.textures.new(f"wn{side}","CLOUDS");tex.noise_scale=1.4
    dm=wl.modifiers.new("Disp","DISPLACE");dm.texture=tex;dm.strength=.9;dm.mid_level=.5;dm.texture_coords='GLOBAL'
    wl.data.materials.append(WW);bpy.ops.object.shade_smooth()
    # rise: height (scale z) and x position follow the cut
    for f,h,x in [(FR(.8),.05,side*1.6),(FR(2),4,side*5),(FR(4.5),13,side*9.5),(FR(8),14,side*9.5)]:
        wl.scale.z=h;wl.location.z=h/2-.6;wl.location.x=x
        wl.keyframe_insert("scale",frame=f,index=2);wl.keyframe_insert("location",frame=f,index=2);wl.keyframe_insert("location",frame=f,index=0)
    walls.append(wl)
    # foam crest
    bpy.ops.mesh.primitive_cube_add(size=1,location=(side*7,112,0));fo=bpy.context.object;fo.scale=(3.2,196,.25)
    fo.data.materials.append(mat("Foam",(.8,.9,1),.6,(.6,.85,1),.8))
    c=fo.constraints.new("COPY_LOCATION");c.target=wl;c.use_z=False
    for f,h,x in [(FR(.8),.05,side*1.6),(FR(2),4,side*5),(FR(4.5),13,side*9.5),(FR(8),14,side*9.5)]:
        fo.location.z=h-.6;fo.keyframe_insert("location",frame=f,index=2)
# ---- moon (back light) + fire
bpy.ops.object.light_add(type='SUN',location=(0,80,40));moon=bpy.context.object;moon.data.energy=1.6;moon.data.color=(.62,.75,1);moon.data.angle=.03
moon.rotation_euler=(math.radians(-70),0,math.radians(10))
bpy.ops.mesh.primitive_uv_sphere_add(radius=6,location=(18,230,70));mo=bpy.context.object;mo.data.materials.append(mat("Moon",(1,1,1),1,(.85,.92,1),6))
# pillar of fire, left
bpy.ops.mesh.primitive_cylinder_add(radius=1.6,depth=40,location=(-5.2,12.5,20));pf=bpy.context.object
FM=mat("Fire",(1,.4,.1),1,(1,.45,.1),12);fn=FM.node_tree;pp=fn.nodes["Principled BSDF"]
nz2=fn.nodes.new("ShaderNodeTexNoise");nz2.inputs["Scale"].default_value=3;nz2.inputs["Detail"].default_value=6
mp=fn.nodes.new("ShaderNodeMapping");tcf=fn.nodes.new("ShaderNodeTexCoord");fn.links.new(tcf.outputs["Object"],mp.inputs["Vector"]);fn.links.new(mp.outputs["Vector"],nz2.inputs["Vector"])
mr=fn.nodes.new("ShaderNodeMath");mr.operation='MULTIPLY';mr.inputs[1].default_value=22;fn.links.new(nz2.outputs["Fac"],mr.inputs[0]);fn.links.new(mr.outputs[0],pp.inputs["Emission Strength"])
mp.inputs["Location"].default_value[2]=0;mp.inputs["Location"].keyframe_insert("default_value",index=2,frame=1)
mp.inputs["Location"].default_value[2]=-8;mp.inputs["Location"].keyframe_insert("default_value",index=2,frame=240)
pf.data.materials.append(FM)
bpy.ops.object.light_add(type='POINT',location=(-4,10,5));fl=bpy.context.object;fl.data.energy=2500;fl.data.color=(1,.5,.18);fl.data.shadow_soft_size=3
# ---- silhouettes
SIL=mat("Sil",(.008,.008,.012),.9)
def figure(x,y,s=1,staff=False,rot=0):
    parts=[]
    bpy.ops.mesh.primitive_cone_add(radius1=.36*s,radius2=.2*s,depth=1.3*s,location=(x,y,.65*s));parts.append(bpy.context.object)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.2*s,location=(x,y,1.3*s));o=bpy.context.object;o.scale=(1.55,1,.6);parts.append(o)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.14*s,location=(x,y,1.55*s));parts.append(bpy.context.object)
    if R.random()<.5:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.16*s,location=(x,y-.03*s,1.58*s));o=bpy.context.object;o.scale=(1,1,.75);parts.append(o)
    if R.random()<.25:
        bpy.ops.mesh.primitive_cylinder_add(radius=.05*s,depth=.7*s,location=(x+.28*s,y,1.6*s),rotation=(0,math.radians(-15),0));parts.append(bpy.context.object)
    for o in parts:o.data.materials.append(SIL)
    return parts
# rock + Moses
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=2.2,location=(2.2,10.5,-.9));rk=bpy.context.object;rk.scale=(1.3,1,.8)
rk.modifiers.new("d","DISPLACE").texture=bpy.data.textures.new("rk","CLOUDS");rk.modifiers["d"].strength=.6;rk.data.materials.append(SIL)
ms=figure(2.2,10.6,1.35)
# Moses' arm + staff on a pivot
bpy.ops.object.empty_add(location=(2.5,10.6,1.75));piv=bpy.context.object
bpy.ops.mesh.primitive_cylinder_add(radius=.06,depth=.75,location=(2.5,10.6,1.35));arm=bpy.context.object;arm.data.materials.append(SIL);arm.parent=piv;arm.matrix_parent_inverse=piv.matrix_world.inverted()
bpy.ops.mesh.primitive_cylinder_add(radius=.035,depth=2.6,location=(2.5,10.6,1.05));stf=bpy.context.object;stf.data.materials.append(SIL);stf.parent=piv;stf.matrix_parent_inverse=piv.matrix_world.inverted()
piv.rotation_euler=(0,math.radians(-20),0);piv.keyframe_insert("rotation_euler",frame=1)
piv.rotation_euler=(0,math.radians(-155),0);piv.keyframe_insert("rotation_euler",frame=FR(.9))
# staff glint
bpy.ops.mesh.primitive_uv_sphere_add(radius=.06,location=(2.5,10.6,-.25));gl=bpy.context.object;gl.data.materials.append(mat("Glint",(1,1,1),1,(.7,.9,1),40));gl.parent=piv;gl.matrix_parent_inverse=piv.matrix_world.inverted()
# crowd
crowd=[]
for i in range(60):
    x=R.uniform(-12,10);y=R.uniform(2,7.5)
    if abs(x-2.2)<1.8 and y>6:continue
    sc=R.uniform(.85,1.08);ps=figure(x,y,sc)
    ph=R.uniform(0,6.28)
    for o in ps:
        for f in range(1,181,30):
            o.location.z+=0;o.keyframe_insert("location",frame=f,index=2)
crowd_n=i
# shore ground
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,0,-.02));gd=bpy.context.object;gd.scale=(80,24,1)
gd.data.materials.append(mat("Shore",(.05,.04,.035),.8))
# ---- camera: slow push-in
bpy.ops.object.camera_add(location=(0,-7,3.2));cam=bpy.context.object;s.camera=cam;cam.data.lens=24;cam.data.sensor_fit='VERTICAL'
cam.data.dof.use_dof=False
bpy.ops.object.empty_add(location=(0,60,5));tg=bpy.context.object
tc_=cam.constraints.new("TRACK_TO");tc_.target=tg;tc_.track_axis='TRACK_NEGATIVE_Z';tc_.up_axis='UP_Y'
cam.location=(0,-6,3.4);cam.keyframe_insert("location",frame=1);cam.location=(0,-1.5,3.0);cam.keyframe_insert("location",frame=240)
tg.location=(0,60,4);tg.keyframe_insert("location",frame=1);tg.location=(0,60,6);tg.keyframe_insert("location",frame=240)
# ---- compositor: mist haze + bloom + vignette
s.use_nodes=True;ct=s.node_tree;CN=ct.nodes;CL=ct.links
rl=CN["Render Layers"];comp=CN["Composite"]
mix=CN.new("CompositorNodeMixRGB");mix.blend_type='MIX'
hz=CN.new("CompositorNodeRGB");hz.outputs[0].default_value=(.09,.14,.26,1)
mm=CN.new("CompositorNodeMath");mm.operation='MULTIPLY';mm.inputs[1].default_value=.75
CL.new(rl.outputs["Mist"],mm.inputs[0]);CL.new(mm.outputs[0],mix.inputs[0]);CL.new(rl.outputs["Image"],mix.inputs[1]);CL.new(hz.outputs[0],mix.inputs[2])
gl_=CN.new("CompositorNodeGlare");gl_.glare_type='FOG_GLOW';gl_.quality='MEDIUM';gl_.threshold=.8;gl_.mix=-.6;gl_.size=8
CL.new(mix.outputs[0],gl_.inputs[0])
el=CN.new("CompositorNodeEllipseMask");el.width=.95;el.height=.9
bl=CN.new("CompositorNodeBlur");bl.size_x=200;bl.size_y=200;bl.use_relative=False;CL.new(el.outputs[0],bl.inputs[1])
vm=CN.new("CompositorNodeMixRGB");vm.blend_type='MULTIPLY';vm.inputs[0].default_value=.55
inv=CN.new("CompositorNodeMixRGB");inv.blend_type='MIX';inv.inputs[1].default_value=(.15,.15,.2,1);inv.inputs[2].default_value=(1,1,1,1);CL.new(bl.outputs[0],inv.inputs[0])
CL.new(gl_.outputs[0],vm.inputs[1]);CL.new(inv.outputs[0],vm.inputs[2]);CL.new(vm.outputs[0],comp.inputs[0])
bpy.ops.wm.save_as_mainfile(filepath="/tmp/claude-0/s/206187084883/scratchpad/redsea/redsea.blend")
import os
if os.environ.get("ENG")=="eevee":
    s.render.engine='BLENDER_EEVEE_NEXT';s.eevee.taa_render_samples=10;s.eevee.use_shadows=True;s.render.resolution_x,s.render.resolution_y=720,1280
fr=int(sys.argv[-1]) if sys.argv[-1].isdigit() else 120
s.frame_set(fr);s.render.filepath=f"/tmp/claude-0/s/206187084883/scratchpad/redsea/stills/f{fr}.png"
if os.environ.get("ANIM"):
    s.frame_start,s.frame_end=int(os.environ["F0"]),int(os.environ["F1"]);s.render.filepath="/tmp/claude-0/s/206187084883/scratchpad/redsea/frames/f_";s.render.image_settings.file_format='PNG'
    t=time.time();bpy.ops.render.render(animation=True);print("RENDERTIME",round((time.time()-t)/(s.frame_end-s.frame_start+1),1),"per frame")
else:
    t=time.time();bpy.ops.render.render(write_still=True);print("RENDERTIME",round(time.time()-t,1))
