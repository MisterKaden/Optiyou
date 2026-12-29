const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const ctx = {module:{exports:{}},structuredClone};
vm.runInNewContext(read('public/gym-data-7.js'),ctx);
const {fresh,stations,exercises,restoreTraining,alternatives,swap,record,finish}=ctx.module.exports;
test('Existing members keep plans, personal records and notes while old pilot reports are discarded',()=>{
 const s=fresh();s.started=10;s.notes.R1='Seat 2';
 assert.ok(record(s,0,100,8,'lb'));finish(s);
 s.started=20;assert.ok(record(s,0,105,8,'lb'));
 const restored=restoreTraining({...s,coordinates:{R1:[25,38]},slots:s.slots.slice().reverse(),demo:true,reports:{R1:{state:'busy',time:Date.now()}}});
 assert.deepEqual(JSON.parse(JSON.stringify(restored)),JSON.parse(JSON.stringify(s)));
 assert.equal('reports' in restored,false);assert.equal('demo' in restored,false);
 assert.equal('status' in ctx.module.exports,false);
});
test('Swaps use exercise compatibility and layout only. No report can block a set',()=>{
 const s=fresh();s.started=1;s.reports={R1:{state:'busy'},R2:{state:'out'}};
 assert.equal(s.slots.filter(id=>id&&stations[id][1]==='rack').length,2);
 assert.equal(alternatives(s,0)[0].id,'R2');
 assert.equal(alternatives(s,0)[1].ex,'dbs');
 assert.ok(alternatives(s,0).every(option=>!('state' in option)));
 assert.equal(swap(s,0,'C1','curl'),false);
 assert.equal(record(s,0,100,8,'lb'),true);
 assert.ok(swap(s,0,'R2','squat'));assert.ok(record(s,0,105,8,'lb'));
 assert.ok(record(s,0,110,8,'lb'));assert.equal(swap(s,0,'D1','dbs'),false);
});
test('Planner has no machine reporting controls, state polling or simulated labels',()=>{
 for(const file of ['public/index.html','public/gym-8.js','public/gym-8.css','public/gym-data-7.js']){
  assert.doesNotMatch(read(file),/\b(?:busy|out of service|in use|check on arrival|availability|available|demo|blocked)\b|\.reports\b|status\(s,/i);
 }
});
test('Switch after a set retains station, exercise, units and original routine',()=>{
 const s=fresh();s.started=1;
 
 assert.ok(swap(s,0,'R2','squat'));assert.ok(record(s,0,105,8,'lb'));
 assert.ok(swap(s,0,'D1','dbs'));assert.ok(record(s,0,12,7,'kg'));
 assert.equal(s.items[0].sets,3);assert.equal(s.items[0].reps,8);
 finish(s);
 assert.equal(s.history[0].logs[0].id,'R2');assert.equal(s.history[0].logs[1].ex,'dbs');
 assert.equal(s.history[0].logs[1].unit,'kg');assert.equal(s.items[0].id,'R1');
 assert.equal(s.rest,0);assert.equal(s.logs.length,0);
});
test('Invalid values and extra sets are rejected',()=>{
 const s=fresh();s.started=1;
 for (const tuple of [[-2,1,'kg'],[Infinity,2,'kg'],[10,1.5,'lb'],[10,0,'lb'],[5,10,'g']])
  assert.equal(record(s,1,...tuple),false);
 for(let i=0;i<3;i++)assert.ok(record(s,1,42,8,'kg'));
 assert.equal(record(s,1,42,8,'kg'),false);
});
test('All movements have form guidance, and both build descriptions bundle the same assets',()=>{
 for (const [, , list] of Object.values(stations)) for (const ex of list) assert.equal(exercises[ex].filter(Boolean).length,5);
 for (const file of ['index.html',...Array.from(read('public/index.html').matchAll(/(?:src|href)="(gym-[^"]+)"/g),m=>m[1])]){
  assert.ok(read('public/'+file).length>0);
  assert.ok(read('ios/Optiyou.xcodeproj/project.pbxproj').includes(file+' in Resources'));
  assert.ok(read('ios/project.yml').includes('../public/'+file));
 }
});
test('Every map spot, model and rendered image has a corresponding resource',()=>{
 const css=read('public/gym-8.css');
 for(const id of Object.keys(stations))assert.ok(css.includes('.model-'+id+'{background-position:'));
 fresh().slots.forEach((_,i)=>assert.ok(css.includes('.pos'+i+'{left:')));
 const files=[...css.matchAll(/url\((gym-[^)]+\.webp)\)/g)].map(m=>m[1]);
 assert.equal(new Set(files).size,4);
 for(const file of files){
  const data=fs.readFileSync(path.join(__dirname,'..','public',file));
  assert.equal(data.toString('ascii',8,12),'WEBP');
  assert.ok(read('ios/Optiyou.xcodeproj/project.pbxproj').includes(file+' in Resources'));
  assert.ok(read('ios/project.yml').includes('../public/'+file));
 }
});
test('App icon has an opaque 1024px RGB master and a compiled asset catalog',()=>{
 const root='ios/Optiyou/Assets.xcassets/AppIcon.appiconset/';
 const [{filename}]=JSON.parse(read(root+'Contents.json')).images;
 const png=fs.readFileSync(path.join(__dirname,'..',root,filename));
 assert.equal(png.readUInt32BE(16),1024);assert.equal(png.readUInt32BE(20),1024);
 assert.equal(png[25],2);
 assert.ok(read('ios/Optiyou.xcodeproj/project.pbxproj').includes('Assets.xcassets in Resources'));
 assert.ok(read('ios/project.yml').includes('APPICON_NAME: AppIcon'));
});

vm.runInNewContext(read('public/gym-guide-8.js'),ctx);
const {startingTarget,memberCue,catalog,collections,completeRecovery,recoveryPlans,drills,programs,muscles,saveSession,saveProgram,side,hand,unloaded}=vm.runInNewContext(
 '({startingTarget,memberCue,catalog,collections,completeRecovery,recoveryPlans,drills,programs,muscles,saveSession,saveProgram,side,hand,unloaded})',ctx);
test('Member surfaces contain no camera permission, capture route, mapping editor or field collection',()=>{
 for(const f of ['ios/Optiyou/Info.plist','ios/project.yml','ios/Optiyou/Gym/GymHome.swift','ios/Optiyou.xcodeproj/project.pbxproj','public/index.html','public/gym-8.js','public/gym-data-7.js','public/gym-guide-8.js','public/gym-8.css','public/gym-art-4.js']){
  assert.doesNotMatch(read(f),/NSCamera|WalkCapture|walk:|Survey|ScannerView|ARSession|placeStation|walkExport|gym-scan|\.walks\.|camera|walkMap|coordinates|type="file"/i,f);
 }
});
test('Each training area has goal-specific advice and only offers loggable exercises',()=>{
 const linked=new Set();
 assert.equal(muscles.length,26);
 assert.equal(new Set(muscles.map(m=>m.name)).size,muscles.length);
 for(const m of muscles){
  assert.ok(m.why&&m.strength&&m.growth&&m.strength!==m.growth&&m.moves.length);
  for(const ex of m.moves){
   linked.add(ex);assert.ok(Object.values(stations).some(v=>v[2].includes(ex)),ex);
  }
 }
 assert.deepEqual([...linked].sort(),Object.keys(exercises).sort());

});
test('Each editable workout can run to completion and retain each logged movement',()=>{
 const sessions=catalog.flatMap(p=>p.sessions); assert.equal(sessions.length,90);
 for(const session of sessions){
  assert.ok(session.overview&&session.name);
  const s=fresh();assert.ok(saveSession(s,session));s.started=20;
  assert.equal(saveSession(s,sessions[1]),false);
  let expected=0;
  s.items.forEach(({id,ex,reps,sets},i)=>{
   assert.ok(stations[id][2].includes(ex),id+' '+ex);
   assert.ok(sets>0&&sets<=20);
   for(let j=0;j<sets;j++){assert.ok(record(s,i,unloaded.has(ex)?0:20,reps,'kg'));expected++;}
  });
  finish(s);
  assert.equal(s.history[0].name,session.name);assert.equal(s.history[0].logs.length,expected);
  assert.ok(saveSession(s,session));assert.equal(s.plans.length,4);
  s.items[0].sets=19;assert.notEqual(session.items[0].sets,19);
 }
});
test('Save all is repeatable and leaves an active workout untouched',()=>{
 const s=fresh();s.started=10;record(s,0,20,8,'lb');
 const capture=()=>JSON.stringify([s.items,s.logs,s.plans[s.selected],s.started]);
 const before=capture();
 for(const p of programs){
  assert.equal(saveProgram(s,p),p.sessions.length);
  assert.equal(saveProgram(s,p),0);
  assert.equal(capture(),before);
 }
 assert.equal(s.plans.length,11);
});
test('Side, load and bodyweight conventions agree with the native bridge',()=>{
 assert.ok(side.has('lunge')&&hand.has('lunge'));
 assert.ok(side.has('pallof')&&!hand.has('pallof'));
 assert.ok(unloaded.has('bridge'));
 for(const key of ['perHand','perSide','unloaded']){
  assert.ok(read('ios/Optiyou/Gym/GymHome.swift').includes('let '+key+': Bool'));
  assert.ok(read('public/gym-8.js').includes(key+':'));
  assert.ok(read('ios/Optiyou/Gym/GymSetSheet.swift').includes('entry.'+key));
 }
});
test('Training material is self-contained and the only external destination is the facility',()=>{
 for(const file of ['public/gym-data-7.js','public/gym-guide-8.js','docs/training-guide.md']){
  assert.doesNotMatch(read(file),/https?:|<iframe|<video|\bwatch\?v=|\bembed\b/i,file);
 }
 const app=read('public/gym-8.js');
 assert.deepEqual(Array.from(app.matchAll(/https?:\/\/([^/]+)/g),m=>m[1]),['www.surrey.ca']);
 assert.ok(read('ios/Optiyou/Gym/GymHome.swift').includes('let hosts = ["www.surrey.ca"]'));
});
test('Goal changes only new targets and survives a restart',()=>{
 const s=fresh();
 delete s.goal;
 assert.equal(restoreTraining(s).goal,'strength');
 s.goal='growth';
 assert.equal(restoreTraining(s).goal,'growth');
 assert.equal(startingTarget('lat','strength').reps,6);
 assert.equal(startingTarget('lat','growth').reps,10);
 assert.equal(memberCue(s,'R1','squat').target,'3 × 8');
 assert.equal(memberCue(s,'D2','dbr').target,'3 × 10 per side');
 saveSession(s,programs[0].sessions[0]);
 assert.equal(s.goal,'strength');
 saveSession(s,programs[1].sessions[0]);
 assert.equal(s.goal,'growth');
});
test('Progression checks the same station, exercise, set pattern, units and load across two visits',()=>{
 const s=fresh();
 const result=()=>memberCue(s,'R1','squat').cue;
 const log=(reps=8)=>({id:'R1',ex:'squat',index:0,reps,load:30,unit:'kg'});
 const session=()=>({logs:[log(),log(),log()]});
 s.history=[session()];
 assert.doesNotMatch(result(),/smallest increase/);
 s.history.push(session());
 assert.match(result(),/smallest increase/);
 for(const patch of [{unit:'lb'},{load:32},{id:'R2'},{ex:'dbs'},{reps:7},{index:1}]){
  s.history[1]=session();
  Object.assign(s.history[1].logs[0],patch);
  assert.doesNotMatch(result(),/smallest increase/);
 }
 s.history[0].logs[1]=log(6);
 assert.match(result(),/fell short/);
 s.history[0].logs.pop();
 assert.match(result(),/different set pattern/);
});
test('Each targeted collection has a short option, both goals and distinct exercise orders',()=>{
 assert.equal(collections.length,3);
 const recipes=new Set();
 for(const p of collections){
  assert.equal(p.sessions.length,10);
  assert.equal(new Set(p.sessions.map(x=>x.goal)).size,2);
  assert.ok(p.sessions.some(x=>x.items.reduce((total,it)=>total+it.sets,0)<=6));
  for(const x of p.sessions){
   const state=fresh();
   assert.ok(saveSession(state,x));
   assert.equal(state.goal,x.goal);
   recipes.add(x.items.map(it=>it.ex).join(' '));
  }
 }
 assert.equal(recipes.size,30);
});
test('Recovery guide has complete cues and stays separate from workouts, personal bests and progression',()=>{
 assert.equal(recoveryPlans.length,45);
 const s=fresh();
 const original=JSON.stringify(s);
 recoveryPlans.forEach((plan,i)=>{
  assert.ok(plan.focus&&plan.equipment&&plan.steps.length>=2);
  for(const key of plan.steps)assert.equal(drills[key].filter(Boolean).length,4);
  assert.ok(completeRecovery(s,i,1000+i));
 });
 assert.equal(s.recovery.length,45);
 assert.equal(restoreTraining(s).recovery[0].name,recoveryPlans.at(-1).name);
 assert.equal(JSON.stringify({...s,recovery:[]}),original);
 assert.equal(completeRecovery(s,999),false);
 s.started=100;
 assert.equal(completeRecovery(s,0),false);
 assert.equal(s.recovery.length,45);
});
test('Previous member state keeps its plans, logs and goal with no fabricated recovery activity',()=>{
 const s=fresh();delete s.recovery;s.started=1;s.goal='growth';record(s,0,65,8,'kg');
 const restored=restoreTraining(s);
 assert.equal(restored.recovery.length,0);
 assert.deepEqual(restored.logs,s.logs);
 assert.deepEqual(restored.plans,s.plans);
 assert.equal(restored.goal,'growth');
});

const {tracks,paths,nextVisit,checkPractice,checkDue,paused,restSeconds}=vm.runInNewContext(
 '({tracks,paths,nextVisit,checkPractice,checkDue,paused,restSeconds})',ctx);
test('Every muscle has a complementary pair, progression and individual setup',()=>{
 assert.equal(tracks.length,muscles.length);
 const unique=new Set();
 for(const [i,p] of tracks.entries()){
  const m=muscles[i];
  assert.equal(m.name,p.name);assert.equal(p.sessions.length,2);
  assert.ok(p.description&&p.schedule);
  const state=fresh();assert.equal(saveProgram(state,p),2);assert.equal(saveProgram(state,p),0);
  for(const x of p.sessions){
   assert.ok(x.items.some(it=>m.moves.includes(it.ex)),p.name);
   unique.add(x.items.map(it=>it.ex).join(' '));
   for(const it of x.items)assert.equal(exercises[it.ex].filter(Boolean).length,5);
  }
 }
 assert.equal(unique.size,tracks.length*2);
 assert.equal(new Set(catalog.flatMap(p=>p.sessions.map(x=>x.name))).size,90);
});
test('A/B hints use complete matching visits and ignore partial, modified and swapped sessions',()=>{
 const s=fresh(),p=tracks[0];
 function visit(j,mode){
  saveSession(s,p.sessions[j]);s.started=10;
  if(mode==='edited')s.items[0].sets++;
  if(mode==='swap')assert.ok(swap(s,0,'P1','machine'));
  s.items.forEach((it,i)=>{
   for(let k=0;k<it.sets;k++)if(mode!=='partial'||k>0)record(s,i,15,it.reps,'kg');
  });
  finish(s);
 }
 for(const mode of ['partial','edited','swap']){
  visit(0,mode);assert.equal(nextVisit(s,p).index,0);
 }
 visit(0);assert.equal(nextVisit(s,p).index,1);
 visit(1,'partial');assert.equal(nextVisit(s,p).index,1);
 visit(1);assert.equal(nextVisit(s,p).index,0);
 assert.equal(restSeconds(p.sessions[0].items[0]),180);
 assert.equal(restSeconds(p.sessions[0].items[1]),90);
});
test('Every recovery path offers three distinct choices with form criteria, a safe stop and no automatic advancement',()=>{
 assert.equal(paths.length,15);
 assert.equal(new Set(recoveryPlans.map(x=>x.name)).size,45);
 for(const p of paths){
  assert.equal(p.stages.length,3);
  assert.equal(new Set(p.stages.map(x=>x[1])).size,3);
  assert.ok(p.why&&p.stages.every(x=>x[2]));
 }
 const s=fresh(),today=new Date(2026,11,28,13).getTime(),tomorrow=new Date(2026,11,29,7).getTime();
 assert.ok(completeRecovery(s,0,today));
 assert.equal(checkDue(s.recovery[0],today+1000),false);
 assert.equal(checkPractice(s,0,'steady',today+1000),false);
 assert.equal(checkPractice(s,0,'skip',tomorrow),false);
 assert.ok(checkPractice(s,0,'worse',tomorrow));
 assert.equal(checkPractice(s,0,'steady',tomorrow),false);
 assert.ok(paused(restoreTraining(s),0));
 assert.equal(completeRecovery(s,1,tomorrow),false);
 s.recovery[0].reviewed=true;
 assert.ok(completeRecovery(s,0,tomorrow));
 assert.ok(checkPractice(s,0,'steady',tomorrow+86400000));
 assert.equal(s.recovery[0].stage,0);
 assert.equal(s.history.length,0);
});
test('Control drills never advise an automatic jump in resistance',()=>{
 for(const ex of ['rotate','cuff','jab','wrist']){
  const id=Object.keys(stations).find(id=>stations[id][2].includes(ex));
  const s=fresh();s.items=[{ex,id,reps:8,sets:1}];
  s.history=[1,2].map(()=>({logs:[{id,ex,index:0,load:1,reps:8,unit:'kg'}]}));
  assert.match(memberCue(s,id,ex).cue,/very light/);
 }
});

const atlasCtx={atob};
for(let i=1;i<=6;i++)vm.runInNewContext(read('public/gym-atlas-'+i+'.js'),atlasCtx);
const anatomy=vm.runInNewContext(read('public/gym-motion-1.js')+'\nmakeAtlas(optiMeshes)',atlasCtx);
test('All atlas triangles refer to actual vertices and every muscle guide has a visible target',()=>{
 assert.equal(anatomy.keys.length,195);
 for(const k of anatomy.keys){
  const {p,t,normal,n}=anatomy.load(k);
  assert.ok(n>0&&t.length%3===0&&t.every(index=>index<n));
  assert.ok(p.every(Number.isFinite)&&normal.every(Number.isFinite));
 }
 const f=anatomy.frame(165,170);
 assert.equal(anatomy.targets.length,muscles.length);
 muscles.forEach((m,i)=>{
  const s=anatomy.atlasPose(i);
  assert.equal(anatomy.aspectNames[i],m.name);
  f.render(s,{mode:s.mode,quality:0});
  assert.ok(f.ids.filter(k=>s.ids.includes(Math.abs(k))).length>100,m.name);
 });
});
test('The joint centre stays fixed and motion preserves rigid bone distances',()=>{
 const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 assert.equal(anatomy.studies.length,6);
 for(const s of anatomy.studies){
  assert.ok(Math.abs(Math.hypot(...s.axis)-1)<1e-6);
  for(const frac of [0,.25,.5,.75,1]){
   const theta=frac*s.arc;
   assert.ok(dist(s.pivot,anatomy.spin(s,theta,...s.pivot,1))<1e-5);
   for(const [m] of anatomy.chosenMeshes(s,'bones',0)){
    const q=anatomy.poseMesh(m,s,theta);
    for(let j=0;j<q.length-3;j+=63){
     assert.ok(Math.abs(dist(m.p.slice(j,j+3),m.p.slice(-3))-dist(q.slice(j,j+3),q.slice(-3)))<.001,s.name);
    }
   }
  }
  const f=anatomy.frame(170,185);
  f.render(s,{angle:s.arc,quality:0});
  assert.ok(f.ids.filter(k=>s.ids.includes(k)).length>100,s.name);
  for(const k of s.ids){
   const m=anatomy.load(k);
   assert.ok(m.w.some(w=>w===0)&&m.w.some(w=>w>.75));
   assert.ok(m.w.every(w=>Number.isFinite(w)&&w>=0&&w<=1));
  }
  f.render(s,{mode:'bones',quality:0});
  assert.ok(f.ids.every(k=>!k||anatomy.bone(k)));
  if(s.path!=null)assert.ok(paths[s.path]);
 }
});
test('Right-sided rotation and abduction point in the intended anatomical directions',()=>{
 const [ext,int,abd,flex,,hip]=anatomy.studies;
 function move(s,d){return anatomy.spin(s,s.arc,...s.pivot.map((v,i)=>v+d[i]),1).map((v,i)=>v-s.pivot[i]);}
 assert.ok(move(ext,[0,-1,0])[0]<0&&move(int,[0,-1,0])[0]>0);
 for(const s of [abd,hip])assert.ok(move(s,[0,0,-1])[0]<0);
 assert.ok(move(flex,[0,0,-1])[1]<0);
});
