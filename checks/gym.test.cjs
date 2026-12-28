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
