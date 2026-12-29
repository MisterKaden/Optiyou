const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const ctx = {module:{exports:{}},structuredClone};
vm.runInNewContext(read('public/gym-data-4.js'),ctx);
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
 for(const file of ['public/index.html','public/gym-4.js','public/gym-4.css','public/gym-data-4.js']){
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
 for (const [, , list] of Object.values(stations)) for (const ex of list) assert.equal(exercises[ex].filter(Boolean).length,6);
 for (const file of ['index.html',...Array.from(read('public/index.html').matchAll(/(?:src|href)="(gym-[^"]+)"/g),m=>m[1])]){
  assert.ok(read('public/'+file).length>0);
  assert.ok(read('ios/Optiyou.xcodeproj/project.pbxproj').includes(file+' in Resources'));
  assert.ok(read('ios/project.yml').includes('../public/'+file));
 }
});
test('Every map spot, model and rendered image has a corresponding resource',()=>{
 const css=read('public/gym-4.css');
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

vm.runInNewContext(read('public/gym-guide-4.js'),ctx);
const {sources,programs,muscles,saveSession,saveProgram,sourceNotes,side,hand,unloaded}=vm.runInNewContext(
 '({sources,programs,muscles,saveSession,saveProgram,sourceNotes,side,hand,unloaded})',ctx);
test('Member surfaces contain no camera permission, capture route, mapping editor or field collection',()=>{
 for(const f of ['ios/Optiyou/Info.plist','ios/project.yml','ios/Optiyou/Gym/GymHome.swift','ios/Optiyou.xcodeproj/project.pbxproj','public/index.html','public/gym-4.js','public/gym-data-4.js','public/gym-guide-4.js','public/gym-4.css','public/gym-art-4.js']){
  assert.doesNotMatch(read(f),/NSCamera|WalkCapture|walk:|Survey|ScannerView|ARSession|placeStation|walkExport|gym-scan|\.walks\.|camera|walkMap|coordinates|type="file"/i,f);
 }
});
test('Each training area has source references and only offers loggable exercises',()=>{
 const linked=new Set();
 assert.equal(muscles.length,24);
 assert.equal(new Set(muscles.map(m=>m.name)).size,muscles.length);
 for(const m of muscles){
  assert.ok(m.why&&m.routine&&m.kind&&m.pick&&m.refs.length>=1&&m.moves.length);
  for(const k of m.refs)assert.match(sources[k][1],/^[A-Za-z0-9_-]{11}$/);
  for(const ex of m.moves){
   linked.add(ex);assert.ok(Object.values(stations).some(v=>v[2].includes(ex)),ex);
  }
 }
 assert.deepEqual([...linked].sort(),Object.keys(exercises).sort());
 const ids=new Set(Object.values(sources).map(v=>v[1]));
 assert.equal(ids.size,32);
 for(const [, , , , ,url] of Object.values(exercises))if(url.includes('youtube'))assert.ok(ids.has(new URL(url).searchParams.get('v')));
});
test('Each editable workout can run to completion and retain each logged movement',()=>{
 const sessions=programs.flatMap(p=>p.sessions); assert.equal(sessions.length,8);
 for(const session of sessions){
  assert.ok(sourceNotes[session.name]&&sources[session.ref]);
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
  assert.ok(read('public/gym-4.js').includes(key+':'));
  assert.ok(read('ios/Optiyou/Gym/GymSetSheet.swift').includes('entry.'+key));
 }
});
