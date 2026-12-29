const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const ctx = {module:{exports:{}},structuredClone};
vm.runInNewContext(read('public/gym-data-3.js'),ctx);
const {fresh,stations,exercises,restoreTraining,alternatives,swap,move,record,finish}=ctx.module.exports;
test('Existing members keep plans, personal records and maps while old pilot reports are discarded',()=>{
 const s=fresh();s.started=10;s.notes.R1='Seat 2';s.coordinates={R1:[25,38]};
 assert.ok(record(s,0,100,8,'lb'));finish(s);
 s.started=20;assert.ok(record(s,0,105,8,'lb'));
 const restored=restoreTraining({...s,demo:true,reports:{R1:{state:'busy',time:Date.now()}}});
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
 for(const file of ['public/index.html','public/gym-3.js','public/gym-3.css','public/gym-data-3.js']){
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
test('Pins can change levels without losing a station',()=>{
 const s=fresh();move(s,'R1',23);move(s,'R2',23);
 assert.equal(s.slots[23],'R2');assert.equal(s.slots[1],'R1');
 assert.equal(new Set(s.slots.filter(Boolean)).size,20);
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
const survey={module:{exports:{}},crypto:require('node:crypto')};
vm.runInNewContext(read('public/gym-scan-3.js'),survey);
const scan=survey.module.exports;
const example=(observations)=>scan.build({id:'sample',zone:'Test',level:1,path:[[0,0],[4,3]],planes:[[[0,0],[0,2]]],observations});
const at=(x,seconds,lines=['Octane','PRO4700'])=>({seconds,point:x===null?null:[x,1],lines,manual:false});
test('City schedule quantities transcribe to 114 across 38 categories',()=>{
 assert.equal(scan.inventory.length,38);
 assert.equal(scan.inventory.reduce((n,entry)=>n+entry[1],0),114);
});
test('Model field and historical vocabulary require visible evidence',()=>{
 assert.equal(scan.identify(['Life Fitness','Chest Press']).model,'');
 assert.equal(scan.identify(['Life Fitness','MODEL NO. LF-12345']).model,'LF-12345');
 assert.equal(scan.identify(['Octane','PRO4700']).model,'PRO4700');
 assert.equal(scan.identify(['M3']).model,'');
 assert.equal(scan.identify(['Keiser','M3']).type,'Indoor cycle');
 assert.equal(scan.identify(['Cybex','Keiser','M3']).model,'');
 assert.equal(scan.identify(['SERIAL NO. 123456']).model,'');
 assert.equal(scan.identify(['Life Fitness','95R','95C']).model,'');
});
test('Merge adjacent sightings only. Never invent a coordinate or retain raw OCR.',()=>{
 const result=example([at(1,0),at(1.2,1),at(2.4,2),at(null,3),at(null,4),at(null,9),at(0,10,['OPEN 24 HOURS'])]);
 assert.equal(result.pins.length,4);
 assert.equal(result.pins[0].sightings,2);
 assert.equal(result.pins[2].point,null);
 assert.equal(JSON.stringify(result).includes('lines'),false);
 assert.ok(result.pins.every(p=>p.verified===false));
});
test('Same position with different brands and manually marked machines stays separate',()=>{
 const manual={...at(2,2,[]),manual:true};
 const r=example([at(2,0,['Keiser']),at(2,1,['Cybex']),manual]);
 assert.equal(r.pins.length,3);
 const g=scan.geometry(r);const [x,y]=g.project([2,1]);
 assert.ok(x>=24&&x<=336&&y>=24&&y<=246);
});
test('Import rejects malformed geometry and strips local station checks',()=>{
 const run=example([at(1,0)]);run.pins[0].verified=true;run.pins[0].station='R1';
 const imported=scan.validate({format:'optiyou-walk-1',run});
 assert.equal(imported.pins[0].verified,false);
 assert.equal(imported.pins[0].station,'');
 run.path.push([1,'<script>']);assert.throws(()=>scan.validate({format:'optiyou-walk-1',run}));
});
test('Every map spot, model and rendered image has a corresponding resource',()=>{
 const css=read('public/gym-3.css');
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

test('Sketch coordinates stay fixed as entries are added, saved and re-imported',()=>{
 const run=scan.sketch('  Racks  ',1);
 assert.equal(run.zone,'Racks');assert.equal(run.path.length+run.planes.length,0);
 const point=[29,75];
 assert.deepEqual(scan.geometry(run).project(point),point);
 run.pins.push({type:'Bench',make:'',model:'',basis:'Manual',point,sightings:0,seconds:0,station:'D2',verified:true});
 const restored=scan.validate(JSON.parse(JSON.stringify({format:'optiyou-walk-1',run})));
 assert.equal(restored.sketch,true);assert.deepEqual(scan.geometry(restored).project(restored.pins[0].point),point);
 assert.equal(restored.pins[0].station,'');assert.equal(restored.pins[0].verified,false);
 run.pins[0].point=[420,1];assert.throws(()=>scan.validate({format:'optiyou-walk-1',run}));
 assert.throws(()=>scan.sketch('  ',1));assert.throws(()=>scan.sketch('zone',3));
});
test('The native scanner starts with video off and requires permission and an empty zone',()=>{
 assert.match(read('ios/Optiyou/Gym/WalkCapture.swift'),/var clipEnabled = false/);
 assert.match(read('ios/Optiyou/Gym/WalkSurveyView.swift'),/I have permission and the zone is empty/);
});
