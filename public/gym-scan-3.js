'use strict';
// Source: City of Surrey RFQ 1220-040-2025-038, Cloverdale maintenance schedule.
// Some entries are parts of a multi-station system. They are not floor coordinates.
const GymScan=(()=>{
 const inventory=[
 ["Assisted Dip/Chin - Selectorized", 1],
 ["Bench", 12],
 ["Chest Press - Selectorized", 1],
 ["Eagle Chest Press – Selectorized", 1],
 ["Lat Pull – Selectorized", 1],
 ["Lat Pulldown – Selectorized", 1],
 ["Leg Curl – Selectorized", 2],
 ["Leg Press – Selectorized", 2],
 ["Multi Jungle – Adjustable Cable Crossover", 1],
 ["Multi Jungle – Adjustable Cable Crossover/ Tricep Pushdown", 1],
 ["Multi Jungle – Adjustable Pulley", 1],
 ["Multi Jungle – Lat Pulldown", 1],
 ["Multi Jungle – Low Row", 1],
 ["Pec Fly/Rear Delt - Selectorized", 1],
 ["Dumbbell Rack", 4],
 ["Full Rack", 1],
 ["Half Rack", 2],
 ["Accessory Rack", 1],
 ["Barbell Rack", 2],
 ["Row – Selectorized", 1],
 ["Cable Crossover – Selectorized", 1],
 ["Dual Cable Cross – Selectorized", 1],
 ["Shoulder Press - Selectorized", 1],
 ["Synrgy Jungle – Adjustable Cable", 2],
 ["Synrgy Jungle – Dip Bar", 1],
 ["Synrgy Jungle – Step", 2],
 ["Climber – Stepmill", 4],
 ["Climber – Stepper", 1],
 ["Elliptical – Lateral", 1],
 ["Elliptical", 11],
 ["Indoor Cycle Bike", 27],
 ["Rowing Machine", 1],
 ["Air Bike", 1],
 ["Recumbent Bike", 6],
 ["Upright Bike", 4],
 ["Treadmill – Manual/Motor Less", 2],
 ["Treadmill", 9],
 ["Smith Machine", 1]
];
 const makes=['Life Fitness','Hammer Strength','Cybex','Keiser','Octane','FreeMotion','Technogym','Precor','Matrix','Hoist','SCIFIT','Concept2','Nautilus','Star Trac','StairMaster','Rogue','Atlantis','Woodway','True Fitness','Panatta','Gym80','Eleiko','Sorinex','NordicTrack','BowFlex','Assault Fitness','Schwinn'];
 // Previous equipment is a recognition vocabulary only. No pin or make is filled from historical stock.
 const history=[
 ['95TI','Life Fitness','Treadmill'],['CLST','Life Fitness','Treadmill'],['CFLST','Life Fitness','Treadmill'],
 ['PRO4700','Octane','Elliptical'],['PRO3700','Octane','Elliptical'],['750A','Cybex','Arc trainer'],
 ['750AT','Cybex','Arc trainer'],['M3','Keiser','Indoor cycle'],['95C','Life Fitness','Upright bike'],
 ['95R','Life Fitness','Recumbent bike'],['SYNRGY360','Life Fitness','Functional trainer']
 ];
 const types=[
 ['Leg press',/LEG PRESS/],['Leg curl',/LEG CURL|HAMSTRING CURL/],['Leg extension',/LEG EXTENSION/],
 ['Chest press',/CHEST PRESS/],['Shoulder press',/SHOULDER PRESS/],['Pec fly',/PEC FLY|PEC DECK|REAR DELT/],
 ['Lat pulldown',/LAT PULL/],['Dual cable cross',/DUAL CABLE CROSS\b/],['Cable crossover',/CABLE CROSSOVER/],
 ['Cable station',/ADJUSTABLE (CABLE|PULLEY)/],['Low row',/LOW ROW/],['Seated row',/SEATED ROW/],
 ['Assisted dip or chin',/DIP.{0,8}CHIN|CHIN.{0,8}DIP/],['Smith machine',/SMITH MACHINE/],
 ['Squat rack',/(SQUAT|FULL|HALF|POWER) RACK/],['Dumbbell rack',/DUMBBELL RACK/],['Bench',/\bBENCH\b/],
 ['Treadmill',/TREADMILL/],['Elliptical',/ELLIPTICAL/],['Indoor cycle',/INDOOR CYCLE|SPIN BIKE/],
 ['Recumbent bike',/RECUMBENT/],['Upright bike',/UPRIGHT BIKE/],['Air bike',/AIR BIKE/],
 ['Rowing machine',/ROWER|ROWING MACHINE/],['Step mill',/STEP ?MILL|POWER ?MILL/],
 ['Stepper',/STEPPER/],['Arm bike',/ARM BIKE|ARM ERGOMETER/],['Arc trainer',/ARC TRAINER/],
 ['Functional trainer',/SYNRGY ?360|FUNCTIONAL TRAINER/]
 ];
 const clean=t=>t.toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim();
 const compact=t=>clean(t).replaceAll(' ','');
 function identify(lines){
  const usable=lines.filter(t=>!/(S[\s./-]*N\b|SERIAL|https?:|@)/i.test(t)).map(t=>t.trim());
  const text=usable.map(clean).join(' ');
  const brands=makes.filter(make=>usable.some(l=>(' '+clean(l)+' ').includes(' '+clean(make)+' ')||compact(l)===compact(make)));
  const make=brands.length===1?brands[0]:'';
  const names=types.filter(([,re])=>re.test(text)).map(([name])=>name);
  const shown=[...usable.join(' ').toUpperCase().matchAll(/\bMODEL(?:\s+(?:NUMBER|NO\.?|CODE))?\s*[:#-]?\s*([A-Z0-9][A-Z0-9./-]{1,25})\b/g)];
  const codes=[...new Set(shown.map(m=>m[1]).filter(c=>/\d/.test(c)))];
  const hits=history.filter(([code,brand])=>usable.some(l=>compact(l)===code||(' '+clean(l)+' ').includes(' '+code+' '))&&(!make||brand===make)&&(code.length>3||make===brand));
  const known=hits.length===1?hits[0]:null;
  const conflict=brands.length>1||names.length>1||codes.length>1||hits.length>1||
    (known&&codes.length&&compact(codes[0])!==known[0])||(known&&names.length&&names[0]!==known[2]);
  return {make,type:names.length>1?'':names[0]||known?.[2]||'',model:conflict?'':codes[0]||known?.[0]||'',
   basis:conflict?'Conflicting labels':codes.length?'Model field':known?'Visible code · historical match':'Partial label', conflict:!!conflict};
 }
 function build(raw){
  const pins=[];
  for(const sample of raw.observations){
   const hit=identify(sample.lines);
   if(sample.manual)hit.basis='Manual';
   if(!sample.manual&&!hit.make&&!hit.type&&!hit.model&&!hit.conflict)continue;
   const point=sample.point||null;
   // Never collapse identical-looking machines by brand or model alone.
   const previous=pins.find(p=>!p.manual&&!sample.manual&&!p.conflict&&!hit.conflict&&point&&p.point&&
    Math.hypot(point[0]-p.point[0],point[1]-p.point[1])<0.48&&
    ['make','model','type'].every(k=>!p[k]||!hit[k]||p[k]===hit[k]));
   if(previous){
    for(const key of ['make','model','type'])previous[key] ||= hit[key];
    if(hit.model)previous.basis=hit.basis;
    previous.sightings++; continue;
   }
   if(!point&&!sample.manual){
    const last=pins.at(-1);
    if(last&&!last.point&&!last.manual&&sample.seconds-last.lastTime<1.6&&['make','type','model'].every(k=>last[k]===hit[k])){
     last.lastTime=sample.seconds;last.sightings++;continue;
    }
   }
   pins.push({...hit,manual:sample.manual,point,seconds:sample.seconds,lastTime:sample.seconds,
     sightings:1,verified:false,station:''});
  }
  return {id:raw.id,zone:raw.zone,level:raw.level,date:Date.now(),path:raw.path,planes:raw.planes,pins};
 }
 function sketch(zone,level){
  if(!zone.trim()||![1,2].includes(level))throw Error('Choose a zone and floor');
  return {id:crypto.randomUUID(),zone:zone.trim().slice(0,80),level,date:Date.now(),sketch:true,path:[],planes:[],pins:[]};
 }
 function geometry(run){
  // A manual sketch has a fixed, unitless canvas. Adding a pin cannot rescale prior positions.
  if(run.sketch)return {project:p=>p,k:1};
  const all=run.path.concat(run.planes.flat(),run.pins.map(p=>p.point).filter(Boolean));
  const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  const left=xs.length?Math.min(...xs):0,top=ys.length?Math.min(...ys):0;
  const w=Math.max(1,...xs.map(x=>x-left)),h=Math.max(1,...ys.map(y=>y-top));
  const k=Math.min(312/w,222/h);
  const project=p=>[180+(p[0]-left-w/2)*k,135+(p[1]-top-h/2)*k];
  return {project,k};
 }
 function validate(file){
  const r=file?.run;
  const str=(t,n)=>typeof t==='string'&&t.length<=n;
  const pt=p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<10000);
  if(file?.format!=='optiyou-walk-1'||!r||!str(r.zone,120)||![1,2].includes(r.level)||
     !Number.isFinite(r.date)||!Array.isArray(r.path)||r.path.length>3000||!r.path.every(pt)||
     !Array.isArray(r.planes)||r.planes.length>1500||!r.planes.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(pt))||
     !Array.isArray(r.pins)||r.pins.length>1000)throw Error('Bad survey');
  const pins=r.pins.map(p=>{
   if(![p.type,p.make,p.model,p.basis].every(s=>str(s,100))||!(p.point===null||pt(p.point))||
      !Number.isFinite(p.seconds)||!Number.isInteger(p.sightings))throw Error('Bad pin');
   return {type:p.type,make:p.make,model:p.model,point:p.point,basis:p.basis,seconds:p.seconds,
    sightings:p.sightings,verified:false,station:''};
  });
  if(r.sketch===true&&(r.path.length||r.planes.length||pins.some(p=>p.point&&(p.point[0]<0||p.point[0]>360||p.point[1]<0||p.point[1]>270))))throw Error('Bad sketch');
  return {id:crypto.randomUUID(),sketch:r.sketch===true,example:r.example===true,level:r.level,zone:r.zone,date:r.date,path:r.path,planes:r.planes,pins};
 }
 return {inventory,identify,build,geometry,validate,sketch};
})();
if(typeof module!=='undefined')module.exports=GymScan;
