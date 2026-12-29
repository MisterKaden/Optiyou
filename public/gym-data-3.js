'use strict';
// Stable station IDs stay with physical equipment when pins move. One station can support several movements.
const exercises = {
 squat:['Barbell squat','Squat','Set the hooks just below shoulder height. Check the safeties with staff. Rest the bar on your upper back.','Brace, sit down and back, then drive through both feet to stand.','Keep the load off your neck. Avoid bouncing or folding forward.','https://www.acefitness.org/resources/everyone/exercise-library/11/back-squat/'],
 dbs:['Dumbbell squat','Squat','Hold a dumbbell at each side with feet comfortably apart.','Bend your knees and hips together. Keep your spine neutral as you stand.','Avoid letting your knees cave in or heels lift.','squat/vid-20084682'],
 row:['Cable row','Horizontal pull','Sit at a low cable with feet braced and knees slightly bent.','Draw the handle toward your waist, then extend your arms slowly.','Avoid leaning far forward or using momentum.','seated-row/vid-20084688'],
 dbr:['One-arm row','Horizontal pull','Support a knee and hand on a stable bench. Hold a dumbbell in your free hand.','Pull toward your side with a steady trunk. Lower slowly. Repeat on the other side.','Avoid twisting your torso or rounding your back.','https://www.acefitness.org/resources/everyone/exercise-library/126/single-arm-row/'],
 press:['Dumbbell press','Horizontal push','Lie on a flat bench, weights over your chest and forearms vertical.','Press upward smoothly. Lower with control until your upper arms are level with your torso.','Avoid dropping your elbows too deep or locking out.','chest-press/vid-20084677'],
 machine:['Chest press','Horizontal push','Adjust the seat so the handles sit at or just below shoulder height.','Press forward, then bring your elbows back in line with your torso.','Avoid arching your back or locking your elbows.','chest-press/vid-20084687'],
 curl:['Cable curl','Elbow flexion','Face a low pulley with an underhand grip.','With wrists straight, bring the bar up by bending your elbows. Lower slowly.','Avoid swinging your body or curling your wrists.','biceps-curl/vid-20084690'],
 dbc:['Dumbbell curl','Elbow flexion','Stand with a weight in each hand and elbows near your sides.','Raise the weights by bending your elbows, then lower slowly.','Avoid swinging your arms or flexing your wrists.','biceps-curl/vid-20084675'],
 lat:['Lat pulldown','Vertical pull','Sit with a slightly wider than shoulder-width grip.','Draw the bar down in front toward your chest, then let it rise slowly.','Never pull the bar behind your neck.','lat-pull-down/vid-20084683'],
 leg:['Leg press','Leg press','Sit with feet flat at shoulder width on the footplate.','Press smoothly. Keep knees aligned with feet, stopping short of lockout.','Avoid letting the knees collapse inward or bending past 90 degrees.','leg-press/vid-20084684']
};
const stations = {
// label, icon, supported movements, evidence for equipment type (never for position)
 R1:['Squat rack 1','rack',['squat'],true], R2:['Squat rack 2','rack',['squat'],true],
 C1:['Dual Cable Cross','cable',['curl'],true], C2:['Cable tower','cable',['curl'],false],
 D1:['Dumbbells','bells',['dbs','dbc'],true], D2:['Flat bench + dumbbells','bench',['press','dbr'],false],
 W1:['Low row station','row',['row'],false], P1:['Chest press','press',['machine'],false],
 S1:['SYNRGY 360','rig',[],true], M1:['Raised stretching mat','mat',[],true],
 L1:['Lat pulldown','lat',['lat'],false], B1:['Seated leg press','leg',['leg'],false],
 T1:['Treadmills','tread',[],true], E1:['Ellipticals','elliptical',[],true],
 A1:['SCIFIT arm bike','arm',[],true], F1:['Power mill','steps',[],true],
 Y1:['Spin bikes','bike',[],true], X1:['TRX','straps',[],true],
 M2:['Medicine balls','balls',[],true], U1:['Resistance bands','bands',[],true]
};
const defaults=Object.keys(stations);
const plans=[
 {name:'Full body',items:[['R1','squat'],['W1','row'],['D2','press'],['C2','curl']]},
 {name:'Upper body',items:[['P1','machine'],['L1','lat'],['W1','row'],['D1','dbc']]},
 {name:'Dumbbell circuit',items:[['D1','dbs'],['D2','press'],['D1','dbc'],['D2','dbr']]}
].map(p=>({name:p.name,items:p.items.map(([id,ex])=>({id,ex,sets:3,reps:8}))}));
function fresh(){
 return {plans:structuredClone(plans),selected:0,items:structuredClone(plans[0].items),slots:defaults.concat([null,null,null,null]),
  notes:{},started:0,logs:[],history:[],unit:'lb',rest:0};
}
// Allowlist training fields so old pilot reports are discarded on first load.
function restoreTraining(raw){
 const state=fresh();
 if(!raw||!Array.isArray(raw.plans)||!raw.plans[raw.selected]||!raw.items?.length||!Array.isArray(raw.slots))return state;
 for(const key of [...Object.keys(state),'coordinates'])if(Object.hasOwn(raw,key))state[key]=raw[key];
 return state;
}
function alternatives(s,index){
 if(!s.items[index])return [];
 const item=s.items[index], group=exercises[item.ex][1];
 const options=[];
 for(const id of s.slots){
  if(!id||id===item.id)continue;
  for(const ex of stations[id][2]){
   if(exercises[ex][1]!==group)continue;
   const same=ex===item.ex;
   const level=Math.floor(s.slots.indexOf(id)/12)===Math.floor(s.slots.indexOf(item.id)/12);
   options.push({id,ex,same,level,score:(same?4:0)+(level?2:0)+(stations[id][3]?1:0)});
  }
 }
 return options.sort((a,b)=>b.score-a.score);
}
function swap(s,index,id,ex){
 if(!s.items[index]||s.logs.filter(l=>l.index===index).length>=s.items[index].sets)return false;
 if(!alternatives(s,index).some(a=>a.id===id&&a.ex===ex))return false;
 Object.assign(s.items[index],{id,ex});return true;
}
function move(s,id,pos){
 const old=s.slots.indexOf(id);
 if(old<0||!Number.isInteger(pos)||pos<0||pos>=s.slots.length)return;
 [s.slots[old],s.slots[pos]]=[s.slots[pos],id];
}
function record(s,index,load,reps,unit,now=Date.now()){
 const item=s.items[index];
 if(!item||!s.started||!Number.isFinite(load)||load<0||load>3000||!Number.isInteger(reps)||reps<1||reps>999||
   !['kg','lb'].includes(unit)||s.logs.filter(l=>l.index===index).length>=item.sets)return false;
 s.logs.push({index,id:item.id,ex:item.ex,load,reps,unit,time:now});
 s.unit=unit;s.rest=now+90000;return true;
}
function finish(s){
 if(!s.logs.length)return;
 s.history.unshift({name:s.plans[s.selected].name,logs:s.logs,started:s.started,end:Date.now()});
 s.items=structuredClone(s.plans[s.selected].items);s.logs=[];s.started=0;s.rest=0;
}
if(typeof module!=='undefined')module.exports={fresh,stations,exercises,restoreTraining,alternatives,move,swap,record,finish};
