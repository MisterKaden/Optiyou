'use strict';
function makeAtlas(source){
 const rad=Math.PI/180, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const cuff=[32547,32553,32544,13414],delt=[34680,34682,34684],arm=[37684,37686,37668,37695,37697,37699,37665],hand=k=>k===23725||k>=24435&&k<=24472,foot=k=>k>=24482&&k<=24528||k>=32634&&k<=32658||k===43253||k===230986,fore=k=>k>=38400&&k<38900||k===37705,axial=k=>k>=7486&&k<=7488||k>=9165&&k<=13076||k===16202;
 const bone=k=>k<=13076||[13322,13395,16586,23130,23464,23467,24474,24477,24480,258847].includes(k)||hand(k)||foot(k);
 const targets=[[79979],[34690],[45874],[13398],[13358],[13381,13383,33584],[33586],[22740,22751,22878],[34680],[34682],[34684],cuff,[37684,37686],[37668],[37695,37697,37699],[38460,38486,38479,38501,38495,38498,38638,38617,38463,38560],[38928,38930,38932,38934],[22328],[22358,22448,45888,45891],[22452,22456,22459,43883],[22330,22332],[45957,45960,22558],[13377],[13336,13892],[33581],[22322,22342]];
 const aspectNames=['Mid chest','Upper chest','Lower chest','Serratus anterior','Lats','Upper & mid back','Upper traps','Lower back','Front delts','Side delts','Rear delts','Rotator cuff','Biceps','Brachialis','Triceps','Forearms & grip','Quads','Glutes','Hamstrings','Adductors','Hip abductors','Calves','Abs','Obliques','Lower traps','Hip flexors'];
 const views=[-17,-19,-25,-64,-149,-157,-161,-147,-24,-84,-139,-151,-35,-54,-125,-25,-19,-135,-162,29,-114,-154,-18,-47,-163,-28];
 const shoulder=[-161.26,-71.10,1325.49],elbow=[-211,-67,1055],hip=[-81.52,-93.01,820.11];
 const studies=[
  ['External rotation',11,[32547,32553],shoulder,[-49.74,4.1,-270.49],20,[-126,-51,1293],-151,13,254,'Infraspinatus and teres minor','Both run from the back of the shoulder blade to the greater tubercle. Watch the top of the upper arm turn outward while the blade stays still.','The shoulder blade is fixed here to make the turn easier to see.',0],
  ['Internal rotation',11,[13414],shoulder,[-49.74,4.1,-270.49],-18,[-121,-56,1288],-23,10,238,'Subscapularis','This muscle covers the rib-facing surface of the shoulder blade. It pulls on the lesser tubercle as the upper arm turns inward.','The rib cage is hidden to reveal the front of the blade.',1],
  ['Arm abduction',9,[34682,32544],shoulder,[0,1,0],20,[-149,-59,1266],-118,7,313,'Middle deltoid and supraspinatus','The middle deltoid lifts the upper arm away from the body. Supraspinatus crosses above the joint and contributes to the lift and stability.','A small arc isolates the upper arm. The shoulder blade also moves in a real lift.',3],
  ['Elbow flexion',12,[37686,37684,37668],elbow,[-1,.065,.055],53,[-215,-133,1114],-72,9,562,'Biceps and brachialis','The biceps attaches to the radius. Brachialis lies beneath it and pulls on the ulna. Follow the forearm as both bones turn about the elbow.','Forearm rotation is held constant. Isolate a muscle to see the deeper layer.',null],
  ['Elbow extension',14,[37699,37697,37695],elbow,[-1,.065,.055],53,[-213,-133,1114],-121,10,562,'Triceps brachii','The three heads converge toward the olecranon at the back of the ulna. Follow the back of the elbow as the forearm straightens.','The joint starts bent. The first half of the loop shows extension.',null],
  ['Hip abduction',20,[22330,22332],hip,[0,1,0],21,[-83,-77,806],-118,14,379,'Gluteus medius and minimus','These muscles run from the outer ilium to the greater trochanter. They move the thigh sideways and help keep the pelvis level in single-leg stance.','The pelvis stays fixed. Gluteus maximus is hidden to expose the deeper layers.',4]
 ].map(([name,group,ids,pivot,axis,arc,center,yaw,pitch,span,focus,info,note,path],index)=>({index,name,group,ids,pivot,axis:axis.map(v=>v/Math.hypot(...axis)),arc,center,yaw,pitch,span,focus,info,note,path}));
 const cache=new Map();
 function load(k){
  if(cache.has(k))return cache.get(k);
  const [name,n,count,code]=source[k],data=atob(code);
  let offset=0;
  function value(){let x=0,j=0,c;do{c=data.charCodeAt(offset++);x|=(c&127)<<j;j+=7}while(c&128);return (x>>>1)^-(x&1)}
  const p=new Float32Array(n*3),t=new Uint16Array(count),normal=new Float32Array(p.length);
  const lo=[1e5,1e5,1e5],hi=[-1e5,-1e5,-1e5];
  for(let i=0;i<p.length;i++){const j=i%3,v=p[i]=(i>=3?p[i-3]:0)+value()/16;lo[j]=Math.min(lo[j],v);hi[j]=Math.max(hi[j],v)}
  for(let i=0,j=0;i<count;i++)t[i]=(j+=value());
  if(offset!==data.length)throw Error('Mesh length '+k);
  for(let i=0;i<count;i+=3){
   const a=t[i]*3,b=t[i+1]*3,c=t[i+2]*3,x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
   let X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u,m=1/Math.max(.0001,Math.sqrt(Math.sqrt(X*X+Y*Y+Z*Z)));
   for(let j of [a,b,c]){normal[j]+=X*m;normal[j+1]+=Y*m;normal[j+2]+=Z*m}
  }
  for(let i=0;i<p.length;i+=3){
   const m=1/(Math.hypot(normal[i],normal[i+1],normal[i+2])||1);
   normal[i]*=m;normal[i+1]*=m;normal[i+2]*=m;
  }
  const mesh={k,name,p,t,lo,hi,normal,center:lo.map((x,i)=>(x+hi[i])/2),n,project:new Float32Array(n*5)};
  cache.set(k,mesh);return mesh;
 }
 const keys=Object.keys(source).map(Number);
 function musclesFor(k){return targets.findIndex(ids=>ids.includes(k))}
 function atlasPose(group){
  if(group<0)return {center:[0,-91,765],span:1570,yaw:-21,pitch:2,ids:[],group};
  const ids=targets[group],a=ids.map(load),lo=[0,1,2].map(j=>Math.min(...a.map(m=>m.lo[j]))),hi=[0,1,2].map(j=>Math.max(...a.map(m=>m.hi[j])));
  const center=lo.map((x,i)=>(x+hi[i])/2);
  return {group,ids,center,mode:[3,5,7,11,13,19,22,25].includes(group)?'deep':'layered',span:Math.max(285,(hi[2]-lo[2])*1.46,(hi[0]-lo[0])*1.85),yaw:views[group],pitch:6};
 }
 function include(k,s){
  const i=s.index;
  if(i==null)return true;
  if(i<=2)return [13395,13322,23130,...cuff,...(i===2?delt:[])].includes(k);
  if(i<5)return [13395,13322,23130,23464,23467,...arm,...delt,38486,37705].includes(k)||hand(k);
  return [16586,16202,24474,22330,22332,24486,24477,24480].includes(k);
 }
 // Fraction of the joint rotation applied at each vertex. Bones remain rigid.
 function influence(i,k,x,y,z){
  if(i<=2){
   if(k===23130)return 1;
   if(cuff.includes(k)){
    if(k===13414)return smooth((-y-45)/39)*smooth((-x-93)/58);
    return smooth((-x-108)/65)*smooth((-y+13)/61);
   }
   if(delt.includes(k))return smooth((1350-z)/104);
  }else if(i<=4){
   if([23464,23467].includes(k)||hand(k))return 1;
   if([37686,37684,37668].includes(k))return smooth((1200-z)/168);
   if([37695,37697,37699].includes(k))return smooth((1120-z)/66);
   if(k===37705)return smooth((1070-z)/32);if(k===38486)return smooth((1140-z)/83);
  }else if(i===5){
   if([24474,24477,24480,24486].includes(k))return 1;
   if(k===22330||k===22332)return smooth((918-z)/112)*smooth((-x-73)/57);
  }
  return 0;
 }
 function spin(s,angle,x,y,z,w){
  if(!w||!angle)return [x,y,z];
  const [X,Y,Z]=s.pivot,[a,b,c]=s.axis,phi=angle*w*rad,u=Math.cos(phi),v=Math.sin(phi);
  x-=X;y-=Y;z-=Z;const d=(x*a+y*b+z*c)*(1-u);
  return [X+x*u+(b*z-c*y)*v+a*d,Y+y*u+(c*x-a*z)*v+b*d,Z+z*u+(a*y-b*x)*v+c*d];
 }
 function poseMesh(m,s,angle){
  const {p,k}=m;if(!angle||s.index==null)return p;
  if(m.study!==s.index){
   m.study=s.index;m.w=new Float32Array(m.n);m.moving=false;
   for(let i=0;i<m.n;i++)if(m.w[i]=influence(s.index,k,p[i*3],p[i*3+1],p[i*3+2]))m.moving=true;
   m.q=new Float32Array(p.length);
  }
  if(!m.moving)return p;
  for(let i=0;i<p.length;i+=3){
   const q=spin(s,angle,p[i],p[i+1],p[i+2],m.w[i/3]);m.q[i]=q[0];m.q[i+1]=q[1];m.q[i+2]=q[2];
   if((s.index===3||s.index===4)&&(k===37684||k===37686||k===37668)){
    // Blend toward the displaced distal anchor instead of forcing the entire belly through the hinge.
    const z=p[i+2],anchor=k===37668?[-215,-71,1012]:[-227,-81,1010],weight=k===37668?smooth((1100-z)/84):smooth((1175-z)/159),pin=spin(s,angle,...anchor,1),blend=smooth((z-1013)/32);
    for(let j=0;j<3;j++)m.q[i+j]+=blend*(p[i+j]+(pin[j]-anchor[j])*weight-m.q[i+j]);
   }
  }
  return m.q;
 }
 function chosenMeshes(s,mode,selected){
  const a=[];
  for(const k of keys){
   if(!include(k,s))continue;
   const isBone=bone(k),active=selected?k===selected:s.ids.includes(k);
   if(mode==='bones'&&!isBone)continue;
   if(mode==='isolate'&&!active&&!isBone)continue;
   if(mode==='deep'&&!isBone&&!active&&[13892,13377,...delt,22328,37684,37686,22330,33581,33584,33586,13358,13336,79979,34690,45874,38928].includes(k))continue;
   const m=load(k),color=isBone?1:active?2:0;
   a.push([m,1,color]);
   if(s.index==null&&!axial(k))a.push([m,-1,color]);
  }
  return a;
 }
 const tables=[];
 for(let color=0;color<3;color++){
  const lut=new Uint32Array(65536);
  for(let i=0;i<65536;i++){
   let x=(i%256-127.5)/127.5,y=((i>>8)-127.5)/127.5,z=Math.sqrt(Math.max(0,1-x*x-y*y)),r=1-z;
   let key=clamp(-.50*x+.68*y+.55*z),fill=clamp(.74*x+.22*y+.24*z),edge=clamp(.9*x+.35*y-.2*z)**3;
   let soft=clamp(.35+.65*(-.44*x+.61*y+.67*z)),spec=clamp(-.30*x+.4*y+.863*z)**22,glow=(.36+.58*clamp(y+.26))*r*r;
   const q=.11+.17*soft+.63*key+.15*fill,shine=spec*26+edge*86+glow*70;
   const rgb=color===1?[210*q+23+shine,199*q+24+shine,177*q+30+shine]:color===2?[84+185*q+shine,8+65*q+shine,4+41*q+shine]:[18+109*q+shine,21+115*q+shine,27+122*q+shine];
   lut[i]=(255<<24)|(clamp(rgb[2],0,255)<<16)|(clamp(rgb[1],0,255)<<8)|clamp(rgb[0],0,255);
  }
  tables.push(lut);
 }
 // Orthographic projection and a depth buffer also supply picking and occlusion.
 function frame(width,height){
  const W=width,H=height,N=W*H,zbuf=new Float32Array(N),ids=new Int32Array(N),rgba=new Uint32Array(N),bg=new Uint32Array(N);
  for(let i=0;i<N;i++){
   let x=(i%W)/W-.50,y=Math.floor(i/W)/H-.36,h=Math.exp(-5*x*x-3*y*y);
   bg[i]=0xff000000|((20+34*h)<<16)|((16+29*h)<<8)|(13+25*h);
  }
  function raster(m,p,mirror,color,view){
   const {scale:L,xx,xy,yx,yy,yz,zx,zy,zz,X,Y,Z}=view,{t,project:d,normal:n}=m;
   const lut=tables[color],code=m.k*mirror;
   const mid=(m.center[0]*mirror-X)*xx+(m.center[1]-Y)*xy,up=(m.center[0]*mirror-X)*yx+(m.center[1]-Y)*yy+(m.center[2]-Z)*yz;
   let radius=.5*Math.hypot(m.hi[0]-m.lo[0],m.hi[1]-m.lo[1],m.hi[2]-m.lo[2]);
   if(p===m.p&&(Math.abs(mid)>radius+W/(2*L)||Math.abs(up)>radius+H/(2*L)))return;
   for(let i=0,j=0;i<p.length;i+=3,j+=5){
    const x=p[i]*mirror-X,y=p[i+1]-Y,z=p[i+2]-Z;
    d[j]=W*.5+(x*xx+y*xy)*L;d[j+1]=H*.5-(x*yx+y*yy+z*yz)*L;d[j+2]=(x*zx+y*zy+z*zz)*L;
    let a=n[i]*mirror,b=n[i+1],c=n[i+2];
    if(p!==m.p){
     const [u,v,w]=view.axis,ang=view.theta*m.w[i/3],co=Math.cos(ang),si=Math.sin(ang),dot=(1-co)*(a*u+b*v+c*w);
     const ax=a*co+(v*c-w*b)*si+u*dot,by=b*co+(w*a-u*c)*si+v*dot;c=c*co+(u*b-v*a)*si+w*dot;a=ax;b=by;
    }
    d[j+3]=127.5+127.5*(a*xx+b*xy);d[j+4]=127.5+127.5*(a*yx+b*yy+c*yz);
   }
   for(let i=0;i<t.length;i+=3){
    const a=t[i]*5,b=t[i+1]*5,c=t[i+2]*5,x=d[a],y=d[a+1],ux=d[b]-x,uy=d[b+1]-y,vx=d[c]-x,vy=d[c+1]-y,det=ux*vy-uy*vx;
    if(mirror*det>=-.0001)continue;
    const x0=Math.max(0,Math.ceil(x+Math.min(0,ux,vx))),x1=Math.min(W-1,Math.floor(x+Math.max(0,ux,vx))),y0=Math.max(0,Math.ceil(y+Math.min(0,uy,vy))),y1=Math.min(H-1,Math.floor(y+Math.max(0,uy,vy)));
    if(x0>x1||y0>y1)continue;
    const du=vy/det,dv=-uy/det;
    for(let j=y0;j<=y1;j++){
     let u=du*(x0-x)-vx/det*(j-y),v=dv*(x0-x)+ux/det*(j-y);
     for(let l=x0,h=j*W+x0;l<=x1;l++,h++,u+=du,v+=dv){
      let w=1-u-v;if(u<-.00001||v<-.00001||w<-.00001)continue;
      const z=w*d[a+2]+u*d[b+2]+v*d[c+2];if(z<=zbuf[h])continue;
      zbuf[h]=z;ids[h]=code;
      const nx=w*d[a+3]+u*d[b+3]+v*d[c+3],ny=w*d[a+4]+u*d[b+4]+v*d[c+4];
      rgba[h]=lut[(nx|0)+((ny|0)<<8)];
     }
    }
   }
  }
  function render(s,{yaw=s.yaw,pitch=s.pitch,zoom=1,angle=0,mode='layered',selected=0,center=s.center,quality=1}={}){
   zbuf.fill(-1e6);ids.fill(0);rgba.set(bg);
   const a=yaw*rad,b=pitch*rad,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
   const view={scale:Math.min(H,W*(s.group===-1?2:1.18))/s.span*zoom,xx:ca,xy:sa,yx:-sa*sb,yy:ca*sb,yz:cb,zx:sa*cb,zy:-ca*cb,zz:sb,X:center[0],Y:center[1],Z:center[2],theta:angle*rad,axis:s.axis};
   const meshes=chosenMeshes(s,mode,selected);
   for(const [m,mirror,color] of meshes)raster(m,poseMesh(m,s,angle),mirror,color,view);
   const taps=quality===2?32:quality===1?12:6,range=Math.min(W,H)*.046,offsets=[];
   for(let j=0;j<taps;j++){
    const a=j*2.39996,d=1+range*((j+1)/taps)**1.7;
    offsets.push([Math.round(Math.cos(a)*d),Math.round(Math.sin(a)*d),d]);
   }
   for(let h=0;h<N;h++){
    if(!ids[h])continue;
    const z=zbuf[h],x=h%W;let shade=0;
    for(let j=0;j<taps;j++){
     const o=offsets[j],off=x+o[0];if(off<0||off>=W)continue;
     const v=zbuf[h+o[1]*W+o[0]]-z;
     if(v>.60*o[2]&&v<range*4)shade+=Math.min(1,(v/o[2]-.6)*.75)*(1-v/(range*4));
    }
    const fac=1-1.22*shade/taps,col=rgba[h];
    rgba[h]=0xff000000|((fac*((col>>16)&255))<<16)|((fac*((col>>8)&255))<<8)|(fac*(col&255));
   }
   return rgba;
  }
  return {render,ids,rgba,width,height};
 }
 return {studies,load,frame,keys,targets,aspectNames,atlasPose,musclesFor,influence,spin,poseMesh,chosenMeshes,bone};
}

function optiyouAtlas(root,{close,go,initial=0,group=null}={}){
 const A=optiyouAtlas.engine??=makeAtlas(globalThis.optiMeshes);
 const el=id=>root.querySelector('#oa-'+id);
 const caps=t=>t.charAt(0).toUpperCase()+t.slice(1);
 const shortName=id=>({37684:'Biceps · short head',37686:'Biceps · long head',37699:'Triceps · long head',37697:'Triceps · lateral head',37695:'Triceps · medial head',34682:'Middle deltoid',34680:'Anterior deltoid',34684:'Posterior deltoid',34690:'Clavicular fibres',79979:'Sternocostal fibres',45874:'Abdominal fibres',33581:'Lower trapezius',33584:'Middle trapezius',33586:'Upper trapezius'}[id]||caps(A.load(id).name));
 const icons={play:'M8 5 19 12 8 19Z',pause:'M8 5v14M16 5v14',close:'M5 5l14 14M19 5 5 19',minus:'M5 12h14',plus:'M5 12h14M12 5v14',home:'M4 10a8 8 0 1 1 1 7M4 4v6h6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7'};
 const svg=id=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[id]}" fill="${id==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 const b=(id,label)=>`<button id="oa-${id}" type="button" title="${label}" aria-label="${label}">${svg(id)}</button>`;
 root.innerHTML=`<div class="oa-main">
 <div class="oa-head"><span>OPTIYOU <em> / </em> ANATOMY</span>${close?b('close','Close anatomy'):'<span>3D</span>'}</div>
 <div class="oa-panel">
 <div class="oa-tools">${b('prev','Previous view')}<select id="oa-menu" aria-label="Choose a movement or muscle">
 <optgroup label="Movement studies">${A.studies.map((s,i)=>`<option value="s${i}">${s.name}</option>`).join('')}</optgroup>
 <optgroup label="Muscle atlas"><option value="m-1">Whole body</option>${A.aspectNames.map((t,i)=>`<option value="m${i}">${t}</option>`).join('')}</optgroup></select>${b('next','Next view')}</div>
 <div class="oa-space"><canvas id="oa-screen" tabindex="0" aria-label="Interactive anatomy. Use arrow keys to rotate, plus or minus to zoom."></canvas>
 <span id="oa-side"></span><div class="oa-zoom">${b('plus','Zoom in')}${b('minus','Zoom out')}${b('home','Reset view')}</div>
 <span id="oa-picked" role="status"></span></div>
 <div class="oa-controls"><div id="oa-time">${b('play','Play movement')}<input id="oa-range" type="range" min="0" max="1000" value="0" aria-label="Move through the demonstration"><button type="button" id="oa-speed" aria-label="Playback speed">1×</button></div>
 <div id="oa-layers" role="group" aria-label="Anatomical layers"></div></div></div>
 <div class="oa-content">
 <small id="oa-count"></small><h2 id="oa-title"></h2>
 <div id="oa-targets"></div><p id="oa-info"></p>
 <div id="oa-note"></div><div id="oa-links"></div>
 <details><summary>About this model</summary>
 <p>Drag to rotate. Use + and − to zoom or pinch on a touchscreen. Tap a structure to identify it. Select a muscle name to highlight it separately. Red shows selection only.</p>
 <p>Selected anatomy of one adult male. The body view mirrors right-side structures. The motion studies show the right side. Bone rotations use estimated centres and simplified axes. Soft tissue motion is illustrative. This model cannot measure muscle activation, diagnose an injury or set a safe range of motion.</p>
 <p>BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution 4.0 International. Reduced and animated from the 3.0 mesh set via Kevin Moerman. Mitsuhashi et al. (2009), doi 10.1093/nar/gkn613. Data doi 10.18908/lsdba.nbdc00837-000. Licence at creativecommons.org/licenses/by/4.0/</p></details>
 </div></div>`;
 const screen=el('screen'),ctx=screen.getContext('2d',{alpha:false}),menu=el('menu'),range=el('range');
 let s,mode,selected=0,yaw,pitch,zoom,phase=0,playing=false,speed=1,frame,raf,stamp=0,settle,alive=true,held=new Map(),start=null,drag=false,center,wasPlaying=false;
 const precise=()=>s.index!=null;
 function size(fast=false){
  const {width,height}=screen.getBoundingClientRect();if(!width||!height)return;
  const d=Math.min(fast?550:1050,Math.max(width,height)*Math.min(fast?1.4:2.5,window.devicePixelRatio*1.25));
  let w=Math.round(d*width/Math.max(width,height)),h=Math.round(d*height/Math.max(width,height));
  if(w!==frame?.width||h!==frame?.height){
   screen.width=w;screen.height=h;frame=A.frame(w,h);
   frame.image=new ImageData(new Uint8ClampedArray(frame.rgba.buffer),w,h);
  }
 }
 function draw(fast=false){
  if(!alive)return;size(fast);if(!frame)return;
  const progress=.5-.5*Math.cos(phase*2*Math.PI),angle=precise()?s.arc*(s.index===4?1-progress:progress):0;
  frame.render(s,{yaw,pitch,zoom,center,angle,mode,selected,quality:fast?0:1});
  ctx.putImageData(frame.image,0,0);
  if(precise()){
   range.value=Math.round(phase*1000);
   range.setAttribute('aria-valuetext',(phase>.5?'Return':'Move')+' · '+Math.round(progress*100)+'%');
   el('side').textContent='Right  /  '+(phase>.5?'Return':'Move');
  }
 }
 function refresh(){draw(true);clearTimeout(settle);settle=setTimeout(()=>{if(!playing)draw()},135)}
 function tick(now){
  if(!playing||!alive)return;
  if(stamp&&!document.hidden)phase=(phase+Math.min(120,now-stamp)*speed/5000)%1;
  stamp=now;draw(true);raf=requestAnimationFrame(tick);
 }
 function play(on){
  playing=on&&precise();cancelAnimationFrame(raf);stamp=0;
  el('play').innerHTML=svg(playing?'pause':'play');
  el('play').setAttribute('aria-label',playing?'Pause movement':'Play movement');
  el('play').title=playing?'Pause movement':'Play movement';
  if(playing)raf=requestAnimationFrame(tick);else draw();
 }
 function reset(){yaw=s.yaw;pitch=s.pitch;zoom=1;center=s.center.slice();el('picked').textContent=''}
 function links(){
  const g=selected?A.musclesFor(selected):s.group;
  const index=g>=0?g:s.group;
  let html='';
  if(index>=0){
   if(precise())html+=`<button data-visit="m${index}">See on body</button>`;
   else html+=A.studies.filter(v=>v.group===index||(v.index===3&&index===13)||([8,10].includes(index)&&v.index===2)).map(v=>`<button data-visit="s${v.index}">${svg('play')}${v.name}</button>`).join('');
   if(go)html+=`<button data-jump="track:${index}">${A.aspectNames[index]} program</button>`;
   if(go&&s.path!=null)html+=`<button data-jump="path:${s.path}">Recovery guide</button>`;
  }
  if(precise()||s.group>=0)html+=`<button data-visit="m-1">Whole body</button>`;
  if(!precise())html+='<button data-visit="s0">Movement studies</button>';
  el('links').innerHTML=html;
 }
 function labels(){
  const names={layered:'Surface',deep:'Deeper',isolate:'Isolate',bones:'Bones'};
  if(precise())names.layered='Context';
  const modes=precise()?['layered','isolate','bones']:['layered','deep',...(s.group>=0||selected?['isolate']:[]),'bones'];
  el('layers').innerHTML=modes.map(k=>`<button data-layer="${k}" aria-pressed="${mode===k}">${names[k]}</button>`).join('');
  const ids=selected&&!s.ids.includes(selected)?[selected,...s.ids]:s.ids;
  el('targets').innerHTML=ids.map(k=>`<button data-muscle="${k}" aria-pressed="${mode!=='bones'&&(!selected||selected===k)}">${shortName(k)}</button>`).join('');
  el('picked').textContent=mode==='bones'?'Skeleton':selected?shortName(selected):'Drag to rotate · Tap to identify';
  links();
 }
 function choose(key){
  const i=+key.slice(1);menu.value=key;
  s=key[0]==='s'?A.studies[i]:A.atlasPose(i);
  selected=0;phase=0;reset();
  mode=s.mode||'layered';
  el('side').textContent='Atlas  /  3D';
  el('time').hidden=!precise();
  el('count').textContent=precise()?`Movement   ${String(i+1).padStart(2,'0')}  /  06`:i<0?'26 muscle groups':`Muscle   ${String(i+1).padStart(2,'0')}  /  26`;
  el('title').textContent=precise()?s.focus:A.aspectNames[i]||'Explore the body';
  el('info').textContent=precise()?s.info:i<0?'Choose a muscle from the menu or tap it on the model. Rotate to see the back, or remove the outer layer to reach deeper structures.':muscles[i].why;
  el('note').textContent=precise()?s.note:'Red marks your selection. Some structures overlap. Choose a different layer to see what lies underneath.';
  labels();play(precise()&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 }
 const move=(dx,dy)=>{yaw-=dx*.53;pitch=clamp(pitch+dy*.44,-84,84);refresh()};
 function magnify(d){zoom=clamp(zoom*d,.48,3.7);refresh()}
 const distance=()=>{const [a,b]=held.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 function pick(e){
  if(!frame)return;
  const r=screen.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*frame.width/r.width),y=Math.floor((e.clientY-r.top)*frame.height/r.height);
  const k=Math.abs(frame.ids[y*frame.width+x]);
  if(k&&A.bone(k)){el('picked').textContent=caps(A.load(k).name);return}
  selected=selected===k?0:k||0;
  if(!selected&&s.group===-1&&mode==='isolate')mode='layered';
  labels();draw(playing);
 }
 screen.onpointerdown=e=>{
  if(!held.size){start=[e.clientX,e.clientY];drag=false;wasPlaying=playing;if(playing)play(false)}
  else drag=true;
  held.set(e.pointerId,{x:e.clientX,y:e.clientY});screen.setPointerCapture(e.pointerId);
 };
 screen.onpointermove=e=>{
  const a=held.get(e.pointerId);if(!a)return;
  if(!drag&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<4)return;
  drag=true;const old=held.size===2?distance():0;held.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(old>0)magnify(distance()/old);else move(e.clientX-a.x,e.clientY-a.y);
 };
 screen.onpointerup=screen.onpointercancel=e=>{
  if(!held.delete(e.pointerId))return;
  if(!held.size){if(!drag&&e.type==='pointerup')pick(e);if(wasPlaying)play(true);else refresh()}
 };
 screen.onkeydown=e=>{
  const dirs={ArrowRight:[-20,0],ArrowLeft:[20,0],ArrowUp:[0,20],ArrowDown:[0,-20]};
  if(dirs[e.key])move(...dirs[e.key]);else if(e.key==='+'||e.key==='=')magnify(1.2);else if(e.key==='-')magnify(.83);else return;
  e.preventDefault();
 };
 screen.onwheel=e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();magnify(Math.exp(-e.deltaY*.008))}};
 range.oninput=()=>{if(playing)play(false);phase=+range.value/1000;refresh()};
 menu.onchange=()=>choose(menu.value);
 root.onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset;
  if(d.visit)return choose(d.visit);
  if(d.jump)return go(d.jump);
  if(d.layer){mode=d.layer;labels();draw(playing);return}
  if(d.muscle){selected=+d.muscle===selected?0:+d.muscle;if(mode==='bones'||selected)mode='isolate';if(s.group<0&&!selected)mode='layered';labels();draw(playing);return}
  switch(btn.id){
   case 'oa-close':close();return;
   case 'oa-prev':case 'oa-next':choose(menu.options[(menu.selectedIndex+(btn.id==='oa-next'?1:-1)+menu.length)%menu.length].value);return;
   case 'oa-speed':speed=speed===1?.5:1;btn.textContent=speed+'×';return;
   case 'oa-play':play(!playing);return;
   case 'oa-home':reset();labels();draw(playing);return;
   case 'oa-plus':magnify(1.25);return;
   case 'oa-minus':magnify(.8);return;
  }
 };
 const observer=new ResizeObserver(()=>{if(!playing)refresh()});
 choose(group!=null?'m'+group:'s'+initial);observer.observe(screen);
 return ()=>{alive=false;cancelAnimationFrame(raf);clearTimeout(settle);observer.disconnect();root.onclick=null;frame=null};
}
