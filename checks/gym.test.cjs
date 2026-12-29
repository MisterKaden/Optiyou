const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const ctx = {module:{exports:{}},structuredClone};
vm.runInNewContext(read('public/gym-data-1.js'),ctx);
const {fresh,stations,exercises,status,alternatives,swap,move,record,finish}=ctx.module.exports;
test('Only two squat racks. No invented availability outside the demo',()=>{
 const s=fresh();s.demo=false;
 assert.equal(s.slots.filter(id=>id&&stations[id][1]==='rack').length,2);
 for (const id of s.slots.filter(Boolean)) assert.equal(status(s,id),'unknown');
});
test('Offers the other rack before a variation and skips busy equipment',()=>{
 const s=fresh(),time=Date.now();
 assert.equal(alternatives(s,0)[0].id,'R2');
 s.reports.R2={state:'busy',time};
 assert.equal(alternatives(s,0)[0].ex,'dbs');
 assert.equal(swap(s,0,'R2','squat'),false);
 assert.equal(swap(s,0,'C1','curl'),false);
 s.reports.D1={state:'out',time};
 assert.equal(alternatives(s,0).length,0);
 assert.equal(status(s,'R2',time+300000),'unknown');
 assert.equal(status(s,'D1',time+300000),'out');
});
test('Switch after a set retains station, exercise, units and original routine',()=>{
 const s=fresh();s.started=1;
 assert.equal(record(s,0,100,8,'lb'),false);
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
vm.runInNewContext(read('public/gym-scan-1.js'),survey);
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
 const css=read('public/gym-2.css');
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
