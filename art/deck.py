import bpy, math, json, os
from math import sin,cos,pi,radians,atan2
from mathutils import Vector, Matrix, Quaternion
from bpy_extras.object_utils import world_to_camera_view
root=os.path.dirname(os.path.realpath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES'
s.render.film_transparent=True
s.render.resolution_x=1500
s.render.resolution_y=1250
s.render.resolution_percentage=int(os.environ.get('SCALE','100'))
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGBA'
s.cycles.samples=int(os.environ.get('SPP','56'))
s.cycles.use_denoising=True
s.cycles.max_bounces=6
s.cycles.diffuse_bounces=2
s.cycles.glossy_bounces=4
s.cycles.transmission_bounces=5
s.cycles.sample_clamp_indirect=4
s.cycles.use_adaptive_sampling=True
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=bpy.data.worlds.new('Studio')
s.world.color=(.21,.24,.40)
def material(name,col,rough=.23,metal=0.,coat=.0,refract=0,emit=0,ior=1.49):
 m=bpy.data.materials.new(name)
 m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 for k,v in {'Base Color':(*col,1),'Metallic':metal,'Roughness':rough,'Coat Weight':coat,'Coat Roughness':.095,'Transmission Weight':refract,'IOR':ior,'Emission Color':(*col,1),'Emission Strength':emit}.items(): p.inputs[k].default_value=v
 return m
blue=material('Cobalt injection shell',(.053,.055,1.),.14,.14,.51,.68)
back=material('Royal back',(.024,.028,.56),.20,.41,.44,.19)
gel=material('Tinted translucent lip',(.05,.17,1.),.10,.05,.65,.72)
inside=material('Baked enamel',(.073,.134,1.),.24,.32,.2)
azure=material('Baffle',(.035,.18,1.),.20,.40,.20)
cobalt=material('Seal',(.006,.008,.12),.27,.3,.32)
nylon=material('Nylon',(.013,.02,.04),.47)
black=material('Grille',(.002,.004,.022),.39)
silver=material('Brushed silver',(.85,.89,.97),.245,.77,.1)
mirror=material('Chrome',(.84,.89,1.),.14,.94,.23)
steel=material('Gunmetal',(.16,.20,.32),.26,.74)
milk=material('Pearl',(.91,.94,1.),.24,.26,.38)
orange=material('Tangerine',(1.,.148,.006),.24,.14,.28)
safety=material('Tangerine dim',(.58,.05,.002),.29,.16,.31)
rim=material('Black chrome',(.023,.029,.06),.16,.66,.42)
glass=material('Glass',(.005,.008,.018),.12,.22,.55)
display=material('OLED',(.002,.003,.007),.24,.25,.18)
led=material('Signal',(.18,.95,1.),.17,.25,.5,0,3)
I=Matrix.Identity(3)
TOP=Matrix.Rotation(-pi/2,3,'X')
SIDE=Matrix.Rotation(pi/2,3,'Y')
def geom(name,verts,faces,mat,loc,rot=I,smooth=False,bevel=0):
 me=bpy.data.meshes.new(name)
 me.from_pydata(verts,[],faces);me.update()
 o=bpy.data.objects.new(name,me)
 s.collection.objects.link(o);o.location=loc;o.rotation_euler=rot.to_euler()
 o.data.materials.append(mat)
 if smooth:
  for p in me.polygons: p.use_smooth=True
 if bevel:
  mod=o.modifiers.new('Roundovers','BEVEL');mod.width=bevel;mod.segments=4;mod.harden_normals=True
  mod=o.modifiers.new('Polish','WEIGHTED_NORMAL');mod.keep_sharp=True
 return o
def rect(w,h,r,n=18):
 r=min(w/2-1e-6,h/2-1e-6,r)
 return [(sx*(w/2-r)+r*cos((i+j/n)*pi/2),sy*(h/2-r)+r*sin((i+j/n)*pi/2)) for i,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for j in range(n+1)]
def loft(name,profiles,mat,loc,rot=I,close=True):
 N=len(profiles[0]);v=sum(profiles,[]);L=len(v)
 f=[(i,i-(i%N)+(i+1)%N,i-(i%N)+(i+1)%N+N,i+N) for i in range(L-N)]
 if close: f.extend([tuple(reversed(range(N))),tuple(range(L-N,L))])
 return geom(name,v,f,mat,loc,rot,True)
def panel(name,x,y,z,w,h,d,r,b,m,rot=I):
 b=min(b,d*.499,r*.995)
 profile=[]
 for side in [-1,1]:
  for a in [0,.015,.23,.47,.73,.98,1.24,1.43,pi/2][::side]:
   offset=(1-cos(a))*b
   profile.append([(u,v,side*(d/2-b+b*sin(a))) for u,v in rect(w-offset*2,h-offset*2,r-offset)])
 return loft(name,profile,m,(x,y,z),rot)
def lathe(name,x,y,z,prof,m,rot=I,n=96,close=True):
 return loft(name,[[(r*cos(i*2*pi/n),r*sin(i*2*pi/n),zz) for i in range(n)] for r,zz in prof],m,(x,y,z),rot,close)
def disk(x,y,z,r,h,m,rot=I,n=96):
 b=min(h*.45,r*.20)
 return lathe(m.name,x,y,z,[(r-b,-h/2),(r,-h/2+b),(r,h/2-b),(r-b*.29,h/2-b*.29),(r-b,h/2),(r*.57,h/2)],m,rot,n)
def poly(name,xy,z,h,m,bevel=.003):
 N=len(xy); v=[(x,y,j*h) for j in [0,1] for (x,y) in xy]
 f=[(i,(i+1)%N,(i+1)%N+N,i+N) for i in range(N)]+[tuple(range(N))[::-1],tuple(range(N,2*N))]
 return geom(name,v,f,m,(0,0,z),I,False,bevel)
# Moulded shell. A narrow transparent seal separates the two body halves.
panel('Lower shell',0,0,-.43,9.93,5.79,.84,.99,.37,back)
panel('Gasket',0,0,-.036,9.90,5.76,.20,.945,.064,cobalt)
panel('Translucent parting line',0,0,-.008,9.965,5.825,.105,.975,.04,gel)
panel('Frame',0,0,.32,9.83,5.69,.72,.94,.27,inside)
for x,y in [(3.1,2.22),(4.60,-2.20),(-4.49,2.31),(-4.49,-2.31),(3.18,-2.26)]:
 disk(x,y,.724,.17,.082,azure)
 disk(x,y,.755,.108,.066,steel)
 disk(x,y,.78,.073,.022,nylon)
for y in [-2.58,2.58]:
 panel('Inner lip',-.37,y,.745,7.92,.059,.043,.028,.02,azure)
 for k in range(9):panel('Rib',-3.89+k*.85,y,.749,.056,.239,.047,.021,.013,azure)
for y,rad in [(.208,.92),(-1.86,.64)]:disk(3.854,y,.739,rad,.124,cobalt)
panel('Inner bracket',3.85,1.85,.754,1.49,1.21,.089,.27,.04,azure)
panel('Front shell',0,0,.429,10,5.86,.806,1.01,.354,blue)
# Recessed display
cx=-.875
w=7.10
h=w*10/16
panel('Recess',cx,0,.799,7.715,5.075,.12,.619,.057,cobalt)
panel('Bright rim',cx,0,.835,7.63,5.004,.092,.578,.045,mirror)
panel('Edge',cx,0,.868,7.57,4.948,.097,.552,.048,rim)
panel('Black glass',cx,0,.899,7.493,4.876,.095,.523,.046,glass)
panel('Active area',cx,0,.945,w,h,.008,.333,.003,display)
# Wheel
x0=3.854;y0=.208
centers={}
def centre(k,x,y,z): centers[k]=[x,y,z]
def ring(profile,mat): lathe('Dial',x0,y0,0,profile,mat,n=160,close=False)
disk(x0,y0,.824,.928,.06,cobalt)
ring([(.918,.836),(.91,.855),(.885,.876),(.858,.881),(.832,.873),(.809,.843)],gel)
disk(x0,y0,.839,.832,.069,nylon)
ring([(.807,.851),(.806,.904),(.796,.936),(.780,.954),(.753,.962),(.75,.962),(.44,.937),(.428,.921),(.428,.878)],mirror)
ring([(.755,.955),(.747,.965),(.732,.967),(.709,.966),(.551,.956),(.491,.950),(.468,.946),(.452,.933),(.452,.919)],silver)
for i in range(4):
 a=pi/4+i*pi/2
 panel('Dividers',x0+.597*cos(a),y0+.597*sin(a),.959,.29,.012,.005,.005,.002,steel,Matrix.Rotation(a,3,'Z') @ Matrix.Rotation(-.067,3,'Y'))
ring([(.411,.868),(.41,.944),(.405,.967),(.393,.993),(.37,1.003),(.302,1.005)],mirror)
disk(x0,y0,.994,.369,.051,milk)
def tri(x,y,z,r,d,m): poly('Transport',[(x+d*r*cos(2*i*pi/3),y+d*r*sin(2*i*pi/3))for i in range(3)],z,.006,m)
tri(x0-.033,y0,1.019,.193,1,cobalt)
centre('play',x0,y0,1.02)
for d in [-1,1]:
 for j in [-1,1]: tri(x0+d*.592+j*.097/2,y0,.958,.065,d,nylon)
 panel('Bar',x0,y0+d*.593,.958,.154,.032,.012,.015,.005,nylon)
 if d>0:panel('Bar',x0,y0+d*.593,.958,.032,.154,.012,.015,.005,nylon)
 centre('volumeUp' if d>0 else 'volumeDown',x0,y0+d*.592,.961)
 centre('next' if d>0 else 'prev',x0+d*.592,y0,.961)
# Additional keys
for i,x in enumerate([x0-.365,x0+.365]):
 y=-.99
 panel('Socket',x,y,.835,.649,.333,.062,.165,.03,cobalt)
 panel('Key',x,y,.88,.566,.256,.138,.127,.067,mirror)
 panel('Key cap',x,y,.932,.482,.181,.048,.09,.023,milk)
 if i:
  for j in [-1,0,1]:panel('List',x,y+j*.043,.957,.143,.018,.007,.008,.002,nylon)
 else:panel('Stop',x,y,.957,.117,.117,.008,.016,.003,nylon)
 centre('menu' if i else 'stop',x,y,.962)
# Speaker array
for row in range(5):
 for k in range(9):
  x=x0+(k-4)*.145+(row%2)*.0725
  y=-1.86+(row-2)*.133
  if (x-x0)**2/.66**2+(y+1.86)**2/.329**2>1:continue
  disk(x,y,.831,.055,.017,gel,n=24)
  disk(x,y+.006,.841,.042,.012,black,n=24)
# Status and lock
panel('Signal bezel',x0,1.585,.831,.439,.144,.038,.071,.016,cobalt)
panel('Indicator light',x0,1.585,.850,.346,.077,.035,.038,.017,led)
panel('Lock bezel',x0,2.125,.838,1.067,.426,.063,.213,.03,gel)
panel('Lock receiver',x0,2.125,.86,.974,.327,.067,.16,.032,cobalt)
panel('Lock',x0+.149,2.125,.926,.607,.28,.166,.138,.065,orange)
for i in range(5):panel('Grip',x0+.149+(i-2)*.075,2.125,1.012,.031,.165,.022,.015,.01,orange)
centre('power',x0+.149,2.125,1.018)
# Tactile top keys
for i,x in enumerate([-3.36,-2.33,2.70]):
 wkey=.92 if i<2 else 1.33
 panel('Bed',x,2.919,.373,wkey+.105,.46,.084,.177,.041,cobalt,TOP)
 panel('Side key',x,2.965,.373,wkey,.378,.157,.155,.072,silver,TOP)
 panel('Side key cap',x,3.028,.373,wkey-.086,.302,.054,.139,.025,milk,TOP)
 centre('top'+str(i),x,3.055,.373)
# I/O
panel('USB lip',4.99,-.525,.39,.442,.976,.052,.219,.024,cobalt,SIDE)
panel('USB plate',5.016,-.525,.39,.363,.901,.034,.18,.016,silver,SIDE)
panel('USB',5.03,-.525,.39,.296,.834,.024,.147,.011,black,SIDE)
panel('USB tongue',5.043,-.525,.39,.065,.531,.011,.031,.004,steel,SIDE)
disk(4.999,-1.508,.391,.258,.069,cobalt,SIDE)
disk(5.026,-1.508,.391,.222,.057,mirror,SIDE)
disk(5.055,-1.508,.391,.165,.016,black,SIDE)
for i in range(7):panel('Side vent',5.0,.265+i*.148,.406,.299,.064,.013,.031,.006,cobalt,SIDE)
for y in [-1.556,1.556]:
 disk(4.962,y,-.432,.148,.04,cobalt,SIDE)
 disk(4.98,y,-.432,.109,.038,steel,SIDE)
 for a in [-.55,1.021]:panel('Screw slot',5.0,y,-.432,.137,.023,.007,.011,.003,black,SIDE @ Matrix.Rotation(a,3,'Z'))
# Camera in model coordinates
cam=bpy.data.cameras.new('Product')
o=bpy.data.objects.new('Product',cam)
s.collection.objects.link(o);s.camera=o
o.location=(26.,18.5,54)
o.rotation_mode='QUATERNION'
cw=o.location.normalized();cu=Vector((0,1,0)).cross(cw).normalized();cv=cw.cross(cu);o.rotation_quaternion=Matrix([cu,cv,cw]).transposed().to_quaternion() @ Quaternion((0,0,1),-radians(14.8))
cam.lens=78
cam.sensor_width=36
s.view_layers[0].update()
def proj(pt):
 p=world_to_camera_view(s,o,Vector(pt))
 return Vector((p.x,1-p.y))
def bounds():
 q=[proj(g.matrix_world @ v.co) for g in s.objects if g.type=='MESH' and g.name.startswith(('Lower shell','Front shell','Side key cap')) for v in list(g.data.vertices)[::6]]
 return [min(v.x for v in q),min(v.y for v in q),max(v.x for v in q),max(v.y for v in q)]
a,b,c,d=bounds();cam.lens*=.934/max(c-a,d-b)
a,b,c,d=bounds();cam.shift_x=(a+c-1)/2;cam.shift_y=(1-d-b)/2*s.render.resolution_y/s.render.resolution_x
s.view_layers[0].update()
def xy(pt):
 x,y=proj(pt)
 return [round(x*s.render.resolution_x,2),round(y*s.render.resolution_y,2)]
out={'size':[1500,1250],'corners':[xy((cx+i*w/2,j*h/2,.949)) for i,j in [(-1,1),(1,1),(1,-1),(-1,-1)]],'buttons':{k:xy(v) for k,v in centers.items()},'radiusRatioOfWidth':.333/w,'boundsNorm':bounds()}
print(out,flush=True)
with open(root+'/screen.json','w')as f:json.dump(out,f,indent=2)
def area(name,xyz,wh,power,col=(1,1,1),target=(0,0,0),roll=0):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.color=col;d.shape='RECTANGLE';d.size=wh[0];d.size_y=wh[1]
 obj=bpy.data.objects.new(name,d);s.collection.objects.link(obj);obj.location=xyz
 obj.rotation_mode='QUATERNION';obj.rotation_quaternion=(Vector(target)-obj.location).to_track_quat('-Z','Y') @ Quaternion((0,0,1),roll)
area('Softbox',(-6,7,10),(7,4),1260)
area('Hairline',(-6,1,3),(1,8),240,(.73,.89,1.),(-5,1,0),.32)
area('Bounce',(8,-4,6),(6,5),720,(.82,.91,1.))
area('Side',(10,3,-2),(6,3),840,(.55,.68,1.))
area('Top strip',(0,4.7,-3),(11,1.4),1230,(.60,.84,1.))
area('Left',(-3,-6,-2),(7,2),1130,(.52,.73,1.))
area('Strip',(-1.,-4.7,6),(4.6,.85),63,(1.,.98,.91),(3.85,.20,.81),.54)
area('Kick',(3,5,4),(2,.9),170,(1.,.97,.90),(3.85,1.81,.81),.49)
s.render.filepath=root+'/'+os.environ.get('FILE','deck.png')
bpy.ops.render.render(write_still=True)
