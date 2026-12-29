"""Optiyou equipment illustrations. Run with Blender 4.3 in background mode.
Dimensions are for illustration only. No manufacturer geometry or surveyed data."""
import bpy as b, math, sys, os
from math import sin,cos,pi,radians
from mathutils import Vector, Euler
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=16
s.cycles.use_denoising=False
s.cycles.max_bounces=4
s.view_settings.view_transform='Khronos PBR Neutral'
s.render.image_settings.file_format='PNG'
s.world=b.data.worlds.new('studio')
s.world.use_nodes=True
s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.72,.76,.83,1)
out=os.getenv('STUDIO','/tmp/')
def mat(name,v,m=0,r=.4):
 a=b.data.materials.new(name);a.use_nodes=True
 p=a.node_tree.nodes.get("Principled BSDF")
 p.inputs['Base Color'].default_value=(*(v if type(v)==tuple else (v,v,v)),1)
 p.inputs['Metallic'].default_value=m;p.inputs['Roughness'].default_value=r
 return a
iron=mat('powder coat',(.068,.074,.08),.62,.29)
silver=mat('anodised',.34,.79,.26)
chrome=mat('polished',.52,.91,.14)
pad=mat('upholstery',.021,0,.52)
rubber=mat('rubber',.012,.07,.57)
dark=mat('dark',.006)
slate=mat('track',.055)
light=mat('white',.99)
floor=mat('cement',(.305,.29,.276),.04,.68)
wall=mat('plaster',.77)
glass=mat('glass',(.33,.356,.37),.38,.22)
obj=b.data.objects
link=s.collection.objects.link
def lamp(x,y,z,w,size):
 d=b.data.lights.new('softbox','AREA');d.energy=w;d.shape='DISK';d.size=size
 o=obj.new('key',d);link(o);o.location=(x,y,z);o.rotation_euler=Vector((-x,-y,-z)).to_track_quat('-Z','Y').to_euler()
def shoot(name,size,w,h,pitch,z=0):
 d=b.data.cameras.new('lens');d.type='ORTHO';d.ortho_scale=size
 o=obj.new('lens',d);link(o);s.camera=o
 distance=50
 if name in ('floor','balcony'):
  distance=34
  d.type='PERSP';d.lens=36*distance/size
 o.location=(0,-distance*cos(radians(pitch)),distance*sin(radians(pitch))+z)
 o.rotation_euler=(radians(90-pitch),0,0)
 s.render.resolution_x=w;s.render.resolution_y=h;s.render.filepath=os.path.join(out,name+'.png')
 b.ops.render.render(write_still=True)
shapes={}
root=None
def shape(p,d,m,bevel=0,n=0,rot=(0,0,0)):
 key=(tuple(round(x,5) for x in d),m,bevel,n)
 if key not in shapes:
  if n==1:b.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12)
  elif n:b.ops.mesh.primitive_cylinder_add(vertices=n,radius=.5,depth=1)
  else:b.ops.mesh.primitive_cube_add(size=1)
  a=b.context.object
  for v in a.data.vertices:v.co=Vector([x*y/(2 if n==1 else 1) for x,y in zip(v.co,d)])
  if bevel:
   g=a.modifiers.new('edge','BEVEL');g.width=bevel;g.segments=3;g.harden_normals=True
   b.ops.object.modifier_apply(modifier=g.name)
  a.data.materials.append(m);shapes[key]=a.data
 else:
  a=obj.new('part',shapes[key]);link(a)
 a.parent=root;a.location=p;a.rotation_euler=rot
 return a
def box(x,y,z,w,d,h,m=iron,r=.012,angle=0):return shape((x,y,z),(w,d,h),m,r,rot=(0,0,radians(angle)))
def rod(a,b,width=.068,m=iron,cyl=False):
 u,v=Vector(a),Vector(b);d=v-u
 w,h=width if type(width)==tuple else (width,width)
 shape((u+v)*.5,(w,h,d.length),m,min(w,h)*.15,24 if cyl else 0,d.to_track_quat('Z','Y').to_euler())
def bar(x,y,z,w,d=.045,m=chrome):rod((x-w/2,y,z),(x+w/2,y,z),d,m,True)
def seat(x,y,z,w=.44,d=.38):box(x,y,z,w,d,.104,pad,.046)
def tower(x,y,h=2.1):
 box(x,y,.06,.72,.49,.105);box(x,y+.11,h/2,.55,.15,h-.09,iron,.055)
 for k in (-1,1):
  box(x+k*.292,y,h/2,.085,.24,h-.035,silver,.038)
  rod((x+k*.147,y-.09,.1),(x+k*.147,y-.09,h-.08),.028,chrome,True)
 for j in range(15):box(x,y-.094,.155+j*.052,.425,.175,.048,rubber,.008)
 box(x,y-.15,.52,.07,.085,.045,chrome)
 box(x,y,h-.02,.66,.33,.135,iron,.059);box(x,y-.175,h-.04,.225,.012,.034,silver)
 rod((x,y-.08,.85),(x,y-.08,h),.018,dark,True)
def bench(x,y):
 for j in [-.58,.55]:
  box(x,y+j,.065,.59,.132,.11,silver,.025)
  for k in [-1,1]:box(x+k*.292,y+j,.06,.098,.16,.12,rubber,.02)
  rod((x,y+j,.1),(x,y+j*.76,.4),(.105,.12),silver)
 box(x,y,.34,.13,1.39,.09)
 seat(x,y-.56,.456,.35,.34)
 box(x,y+.19,.46,.345,1.11,.135,pad,.052)
def dumb(x,y,z,d=.205):
 rod((x,y-.155,z),(x,y+.155,z),.046,chrome,True)
 for k in [-1,1]:
  rod((x,y+k*.085,z),(x,y+k*.19,z),d,rubber,True)
  rod((x,y+k*.19,z),(x,y+k*.197,z),d*.48,iron,True)
def machine(i):
 if i in [0,1]:
  for k in [-1,1]:
   x=k*.6
   box(x,0,.065,.125,1.72,.13,iron)
   for y in [-.52,.61]:
    box(x,y,1.18,.09,.09,2.33,iron)
    box(x,y-.046,1.18,.072,.005,2.2,silver,.001)
    for j in range(22):rod((x,y-.05,.2+j*.09),(x,y-.055,.2+j*.09),.033,dark,True)
    box(x,y,.17,.126,.13,.113)
   box(x,.04,2.23,.088,1.34,.125)
   box(x,0,.81,.086,1.19,.085,silver)
   box(x,-.58,1.44,.12,.18,.09)
   for z in [.42,1.02]:
    bar(x+k*.18,.61,z,.4)
    for j in range(3):bar(x+k*(.11+j*.06),.61,z,.055,.405,rubber)
   for j in range(3):bar(k*(.792+j*.07),-.65,1.54,.067,.46,rubber)
   bar(k*.94,-.65,1.54,.46,.062)
  for y in [-.52,.61]:bar(0,y,2.24,1.19,.058,iron)
  box(0,.617,.086,1.2,.127,.12)
  bar(0,-.65,1.54,2.24,.045,silver)
 elif i in [2,3]:
  for k in [-1,1]:
   x=k*.744;tower(x,.19,2.26)
   box(x,-.165,.06,.126,1.18,.112,silver)
   rod((x,-.1,.12),(x,-.1,2.25),.04,chrome,True)
   for j in range(14):box(x,-.126,.3+j*.115,.017,.012,.019,dark,0)
   bar(x,-.17,1.68,.12,.18)
   rod((x,-.24,1.68),(x,-.36,1.32),.018,rubber,True)
   for f in [-1,1]:rod((x,-.36,1.32),(x+f*.11,-.37,1.16),.023,dark,True)
   bar(x,-.37,1.16,.235,.043,rubber)
   rod((x,.2,2.21),(k*.26,.2,2.32),.08)
  bar(0,.2,2.32,.56)
  box(0,.24,.095,1.32,.105,.09)
 elif i==4:
  for k in [-1,1]:
   box(k*1.12,0,.05,.123,1.12,.097)
   rod((k*1.12,-.41,.06),(k*1.12,.36,1.12),.107,silver)
  for j in range(3):
   y=(j-1)*.39;z=.25+j*.36
   for k in [-1,1]:box(0,y+k*.107,z,2.61,.109,.06)
   for a in range(10):dumb((a-4.5)*.255,y,z+.117,.231-j*.022)
 elif i==5:bench(0,0);dumb(.38,-.35,.11);dumb(.38,.11,.11)
 elif i in [6,7,10,11]:
  tower(0,.79,1.93 if i!=10 else 2.26)
  box(0,-.15,.085,.123,2.16,.132,silver)
  box(0,-1.12,.056,.72,.121,.11)
  box(0,-.516,.262,.112,.136,.426,silver)
  seat(0,-.53,.5,.47,.68 if i==6 else .46)
  if i==6:
   for k in [-1,1]:rod((k*.16,.21,.16),(k*.16,.36,.53),(.21,.064),pad)
   rod((0,.79,.54),(0,.06,.56),.021,rubber,True);bar(0,.06,.56,.41,.044)
  if i in [7,11]:
   f=1 if i==7 else -1
   rod((0,-.53+.21*f,.55),(0,-.53+.36*f,1.37),(.4,.133),pad)
   if i==7:
    bar(0,.45,1.61,1.36,.114,silver)
    for k in [-1,1]:
     rod((k*.61,.45,1.61),(k*.565,-.87,1.05),(.083,.119),silver)
     bar(k*.465,-.87,1.05,.282,.057,rubber)
   else:
    for k in [-1,1]:
     rod((k*.275,-1.26,.225),(k*.275,.59,.424),.073,chrome,True)
    rod((0,.167,.37),(0,.38,1.02),(.71,.107),slate)
  if i==10:
   rod((0,.79,2.19),(0,-.64,2.35),(.132,.133),silver)
   rod((0,-.59,2.38),(0,-.59,1.99),.026,rubber,True)
   bar(0,-.59,1.99,.86)
   for k in [-1,1]:rod((k*.42,-.59,1.99),(k*.754,-.59,1.85),.054,pad,True)
   bar(0,-.27,.754,.66,.154,pad);box(0,-.26,.415,.08,.084,.67)
 elif i==8:
  for k in [-1,1]:
   for j in [-1,1]:
    box(k*.966,j*.654,1.17,.125,.126,2.34)
    box(k*.966,j*.654,.055,.287,.342,.11)
    for z in [.5,1,1.5]:bar(k*1.065,j*.654,z,.235,.127,silver)
   box(k*.966,0,2.28,.14,1.45,.136,silver)
   box(0,k*.654,2.28,2,.12,.135)
  for j in range(7):rod(((j-3)*.237,-.62,2.262),((j-3)*.237,.62,2.262),.044,chrome,True)
  tower(.937,0,2.21)
  for k in [-1,1]:rod((-.59,-.65,2.24),(-.59+k*.26,-.82,.97),.037,rubber);bar(-.59+k*.26,-.82,.97,.184)
 elif i==9:
  for x in [-.49,.49]:
   for y in [-.82,.82]:box(x,y,.226,.09,.09,.45,silver)
  box(0,0,.49,1.26,2.02,.13,pad,.05)
 elif i in [12,13,15]:
  if i==12:
   box(0,0,.144,.91,2.19,.24,iron,.084);box(0,-.13,.266,.633,1.87,.03,rubber)
   box(0,.856,.323,.887,.425,.16,pad,.066)
  if i==15:
   for j in range(5):box(0,-.58+j*.28,.12+j*.102,.81,.287,.238+j*.21,rubber)
  if i==13:bar(0,.58,.457,.462,.785,pad);box(0,.026,.057,.446,2,.11)
  for k in [-1,1]:
   if i==13:
    rod((k*.27,.54,.43),(k*.27,-.99,.197),.065,silver);box(k*.27,-.52,.337,.184,.464,.061,pad)
    rod((k*.27,-.19,.34),(k*.35,.44,1.69),.06,iron,True)
   elif i==12:box(k*.391,-.11,.265,.111,1.862,.053,silver)
   rod((k*.39,.797,.12),(k*.39,.49,1.252),(.086,.124),silver)
   rod((k*.39,.49,1.213),(k*.39,-.27,.756 if i==15 else 1.107),.076,rubber,True)
  box(0,.479,1.239,.917,.26,.132,iron,.048)
  rod((0,.461,1.223),(0,.624,1.602),(.578,.126),pad)
  rod((0,.39,1.309),(0,.512,1.562),(.422,.021),glass)
 elif i in [14,16]:
  box(0,0,.079,.153,1.291,.108)
  for k in [-1,1]:box(0,k*.538,.069,.638,.101,.116)
  rod((0,-.091,.092),(0,-.314,.984),.096,silver)
  seat(0,-.314,.984,.28,.337)
  rod((0,.18,.108),(0,.462,1.332),.093,silver)
  bar(0,.349,1.16,.582,.058,rubber)
  bar(0,.39,1.21 if i==14 else .395,.164,.524,pad)
  for k in [-1,1]:
   h=1.21 if i==14 else .395
   bar(k*.16,.39+k*.13,h,.169,.07,silver)
   rod((k*.11,.39+k*.13,h),(k*.11,.39,h),.044)
  if i==14:box(0,-.504,1.146,.39,.105,.497,pad,.05)
 elif i in [17,18,19]:
  h=1.38 if i==18 else 2.12
  for k in [-1,1]:
   box(k*.717,0,h/2,.071,.078,h)
   box(k*.717,0,.042,.155,.796,.08)
  bar(0,0,h,1.517,.081)
  if i==18:
   for j in range(3):
    for k in [-1,1]:box(0,k*.087,.101+.425*j,1.5,.088,.063,silver)
    for a in range(4):shape(((a-1.5)*.343,0,.284+j*.425),(.321,)*3,pad if j!=1 else slate,0,1)
  else:
   for j in range(2 if i==17 else 5):
    x=(j-.5)*.517 if i==17 else (j-2)*.264
    z=.665 if i==17 else .46+.2*j
    for k in [-1,1]:rod((x,0,h),(x+k*.082,-.127,z),.033,iron if i==17 else slate)
    bar(x,-.127,z,.22,.052,rubber)
def clear():
 global root
 root=None
 for a in list(s.objects):obj.remove(a,do_unlink=True)
for view in sys.argv[sys.argv.index('--')+1:]:
 clear()
 if view in ('equipment','catalog'):
  catalog=view=='catalog'
  pitch=19 if catalog else 51
  size=4.15
  tilt=radians(pitch)
  box(0,0,-.056,180,180,.11,light).visible_camera=False
  s.render.film_transparent=True
  lamp(-9,-12,16,3000,9);lamp(13,4,14,1850,8);lamp(-6,10,16,1550,7)
  for i in range(20):
   root=obj.new('station',None);link(root)
   machine(i)
   root.rotation_euler.z=radians(([27,27,21,26,22,62,65,36,29,53,31,56,39,52,65,31,59,26,20,18] if catalog else [9,9,60,0,0,62,75,-54,0,90,-45,-74,0,0,43,0,30,0,0,0])[i])
   scale=([1.24,1.24,1.18,1.18,1.24,1.92,1.35,1.41,1.09,1.56,1.19,1.3,1.45,1.42,1.95,1.47,2.04,1.42,1.82,1.42][i] if catalog else 1)
   root.scale=(scale,)*3
   # centre each silhouette within its atlas cell
   b.context.view_layer.update()
   points=[a.matrix_world@Vector(p) for a in root.children for p in a.bound_box]
   xx=[p.x for p in points]; yy=[p.y*sin(tilt)+p.z*cos(tilt) for p in points]
   tx,ty=((max(xx)+min(xx))/2,(max(yy)+min(yy))/2) if catalog else (0,.61)
   root.location=((i%5-2)*size-tx,((1.5-i//5)*size-ty)/sin(tilt),0)
  shoot(view,5*size,1500,1200,pitch)
 else:
  s.render.film_transparent=False
  upstairs=view=='balcony'
  lamp(-10,-4,14,1450,6);lamp(7,-5,12,620,9)
  d=b.data.lights.new('day','SUN');d.energy=2.1;d.angle=.076
  o=obj.new('day',d);link(o);o.rotation_euler=Vector((1,-.57,-1)).to_track_quat('-Z','Y').to_euler()
  box(0,0,-.446,70,70,.14,mat('surround',.62))
  def slab(x,y,w,h):
   box(x,y,-.186,w,h,.366,floor,.023)
   for i in range(1,int(w)):
    box(x-w/2+i,y,.001,.005,h,.003,glass,0)
   for i in range(1,int(h)):
    box(x,y-h/2+i,.001,w,.005,.003,glass,0)
  if not upstairs:slab(0,0,14,11)
  else:
   slab(0,3.5,14,4);slab(3.5,-2,7,7);slab(-5.5,-2,3,7)
   for x in [-4,0]:
    for k in range(8):box(x,1.5-k,.53,.04,.04,1.07)
    for z in [.33,.66,1.06]:box(x,-2,z,.052,7,.051,silver)
   for z in [.33,.66,1.06]:box(-2,1.5,z,4,.052,.051,silver)
   for k in range(4):box(-4+k,1.5,.53,.04,.04,1.07)
  # window mullions and sill
  for i in range(6):
   box(-6.975,-5.5+(i+.5)*11/6,.525,.18,1.81,.064,silver)
  box(.04,5.49,.99,14.14,.16,2.02,wall)
  box(.04,5.382,.078,14,.07,.156,silver)
  box(7,0,.77,.177,11,.157e1,wall)
  box(6.873,0,.068,.07,11,.136,silver)
  for i in range(7):
   box(-6.986,-5.5+i*11/6,1.36,.094,.094,2.73)
  for z in [.13,1.95,2.717]:box(-6.985,0,z,.083,11.06,.09)
  for i in range(6):
   box(-6.99,-5.5+(i+.5)*11/6,.237,.036,1.8,.427,glass)
  for x in ([5, -5.5] if upstairs else [-4.1,4.1]):
   box(x,-5.49,.245,4 if x==5 else 3 if upstairs else 5.81,.165,.5,wall)
  if not upstairs:
   for x in [-1.2,-.046,.046,1.2]:box(x,-5.49,.672,.044,.066,1.338)
   for z in [.047,1.338]:box(0,-5.49,z,2.44,.071,.06)
   for x in [-.14,.14]:box(x,-5.59,.645,.036,.048,.458,silver)
   for y in [-4.71,-.32,4.87]:
    box(3.56,y,1.26,.372,.372,2.52,wall)
    box(3.56,y,.067,.393,.393,.14,silver)
   for x in [-3.13,-.48,2.18]:box(x,5.397,1.1,2.601,.052,1.58,glass)
  shoot(view,16.45,1840,1380,51,.35)
