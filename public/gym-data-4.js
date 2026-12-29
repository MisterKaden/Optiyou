'use strict';
// Stable station IDs stay with physical equipment across plans. One station can support several movements.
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
const youtube=id=>'https://www.youtube.com/watch?v='+id;
const hand=new Set(['dbs','dbr','dbc','press','ohp','rdl','lunge','lateral','front','hammer','extend','shrug','calf','wrist','alt','seatedCalf']);
const side=new Set(['dbr','high','hammer','lunge','lateralCable','pallof','lateralLunge','band','alt','wrist','rotate','jab']);
const unloaded=new Set(['bridge','reverse','band']);
const targets={};
function movement(ex,at,name,pattern,reps,video,setup,action,avoid){
 exercises[ex]=[name,pattern,setup,action,avoid,youtube(video)];
 for(const id of at.split(' '))stations[id][2].push(ex);
 targets[ex]={sets:2,reps};
}
movement('high','C1 C2','One-arm high row','Vertical pull',10,'eE7dzM0iexc','Fit a single handle overhead. Step back into a staggered stance.','Reach up, then guide your elbow down toward your hip. Let the shoulder blade move on the return.','Keep your ribs down and avoid twisting to finish.');
movement('rear','W1','Rear delt row','Rear delts',12,'tZafawk3arc','Sit tall at the low row with a broad grip and a light load.','Lead with elbows out, pulling toward the upper chest. Return slowly.','Avoid shrugging or rocking backward.');
movement('face','C1 C2','Rope face pull','Rear delts',12,'sHSY0Ao8QHs','Set a rope at about face height. Step back until the cable is taut.','Draw the ends apart toward your temples. Let the hands finish wide and reset with control.','Avoid thrusting the hips forward or forcing shoulder rotation.');
movement('upFly','C1','Low-to-high fly','Chest fly',12,'89e518dl4I8','Set both handles low. Stand slightly forward with one foot ahead.','Sweep the arms up and inward toward upper chest height with softly bent elbows.','Avoid turning the fly into a shrug or reaching too far back.');
movement('downFly','C1','High-to-low fly','Chest fly',12,'89e518dl4I8','Set both pulleys high. Step forward slightly and brace.','Bring the upper arms down and inward, meeting in front of the lower chest. Reverse slowly.','Keep the elbow angle steady. Avoid folding at the waist.');
movement('ohp','D1','Overhead press','Vertical push',8,'jv31A4Ab4nA','Stand with dumbbells at shoulder height, palms slightly inward.','Brace and press overhead through a comfortable range. Lower to shoulder level.','Avoid leaning back or using leg drive.');
movement('front','D1','Front raise','Front delts',12,'tZafawk3arc','Hold light dumbbells by your thighs, thumbs forward.','Raise both weights in front to shoulder level and lower smoothly.','Avoid arching or swinging.');
movement('lateral','D1','Lateral raise','Side delts',12,'tZafawk3arc','Hold two light weights just forward of your sides.','Lead out with softly bent elbows, stopping around shoulder height. Lower slowly.','Avoid shrugging or tipping the thumbs down.');
movement('lateralCable','C1 C2','Cable lateral raise','Side delts',12,'tZafawk3arc','Stand side-on to a low pulley. Hold a single handle in the far hand.','Raise your arm out slightly forward of your side. Control the return across the body.','Avoid leaning or yanking from the bottom.');
movement('hammer','D1','Cross-body hammer curl','Neutral curl',10,'biwe4Ixnnpc','Stand with a dumbbell in each hand and palms inward.','Bring one weight toward the opposite upper chest, thumb up. Lower, then alternate.','Keep wrists straight. Avoid swinging the shoulder.');
movement('alt','D1','Alternating curl','Elbow flexion',10,'6g57DJntRXk','Hold a dumbbell in each hand with elbows by your sides.','Curl one arm while turning the palm up. Lower fully under control, then alternate.','Avoid bending your wrist or rocking back.');

movement('extend','D2','Lying triceps extension','Elbow extension',10,'ZrAiIvpZvhM','Lie on a stable flat bench. Start light with palms facing and dumbbells over the shoulders.','Bend the elbows to lower the weights beside and slightly behind the head. Straighten smoothly.','Keep weights clear of your face. Avoid a forced stretch.');
movement('pushdown','C1 C2','Rope pushdown','Elbow extension',12,'tMyFe-IL7Ks','Face a high pulley with a rope. Keep elbows close to your sides.','Extend your elbows to bring the rope down beside your thighs, then return slowly.','Avoid driving with the shoulders or leaning your weight onto the rope.');
movement('shrug','D1','Dumbbell shrug','Scapular elevation',12,'w7OSC-RfKOI','Stand tall with a dumbbell by each thigh.','Lift your shoulders toward your ears. Pause and lower slowly.','Avoid rolling your shoulders or poking your chin forward.');
movement('wrist','D2','Wrist rotation','Forearm rotation',12,'4EkKhkSNjWY','Support one forearm on your thigh, elbow bent and wrist just beyond your knee. Begin unloaded.','Rotate from thumb up toward palm up, then toward palm down in a comfortable arc.','Avoid forcing the end range or using a heavy lever.');
movement('rdl','D1','Romanian deadlift','Hip hinge',8,'1jp2uhfO8M0','Start standing with dumbbells close to the thighs and knees slightly bent.','Brace and push your hips back. Stop at hamstring tension, then stand tall.','Avoid rounding to reach the floor or leaning back at the top.');
movement('lunge','D1','Reverse lunge','Lunge',10,'X6H4l9R3DnY','Start with body weight and an open floor. Add dumbbells only when steady.','Step back, lower both knees comfortably and press through the front foot to return. Alternate.','Keep the front heel down. Avoid knee collapse.');
movement('lateralLunge','D1','Goblet side lunge','Side lunge',8,'RjexvOAsVtI','Hold one light dumbbell at your chest with room to step sideways.','Step wide and sit into that hip as the trailing leg lengthens. Draw the feet together on the return.','Avoid forcing depth or rolling the foot inward.');
movement('band','U1','Band side step','Hip abduction',10,'RjexvOAsVtI','Use an intact loop just above both knees. Stand with slight knee flexion in clear space.','Step sideways under tension, then follow slowly. Count each direction separately.','Keep your pelvis level. Avoid snapping the feet together.');
movement('calf','D1','Standing calf raise','Calves',15,'X6H4l9R3DnY','Start on level ground with a stable support within reach. Begin unloaded.','With knees nearly straight, rise through the balls of your feet. Pause and lower slowly.','Avoid bouncing or letting ankles roll out.');
movement('seatedCalf','D2','Seated calf raise','Calves',15,'X6H4l9R3DnY','Sit on a stable bench with bent knees. Secure one light dumbbell on each thigh above the knee.','Keep the balls of your feet planted as heels rise and lower under control.','Avoid placing the weights on kneecaps or letting them roll.');
movement('bridge','M1','Glute bridge','Hip extension',10,'ydT74SAts7M','Lie on your back on a stable mat, knees bent, feet flat and clear of edges.','Brace, squeeze the glutes and lift your hips until shoulders, hips and knees line up. Pause and lower.','Avoid arching through the lower back or pushing on the neck.');
movement('reverse','M1','Reverse crunch','Trunk flexion',10,'qk97w6ZmV90','Lie on a stable mat clear of the edges with hips and knees bent.','Exhale and curl the pelvis gently toward the ribs. Lower slowly to the mat.','Avoid swinging the legs or rolling onto the neck.');
movement('pallof','C1 C2','Anti-rotation press','Anti-rotation',10,'Goe-ODprA1A','Stand side-on to a chest-height cable. Hold a light handle at the sternum with both hands.','Press straight ahead, pause and return without turning. Repeat facing the other way.','Avoid shifting your hips toward the pulley.');


movement('rotate','C1 C2','Cable external rotation','Shoulder rotation',15,'tBR4N95asKo','Set a light cable at elbow height. Hold it in your far hand with the elbow bent at your side.','Rotate the forearm outward through a comfortable arc and return slowly. Switch sides.','Keep the upper arm still. Avoid twisting your torso.');
movement('jab','C1 C2','Serratus cable punch','Serratus',12,'CEiqDwif3b4','Face away from a low cable, light handle in one hand. Stagger your stance.','Press forward and slightly up, then reach a little farther with the shoulder blade. Return in control.','Avoid shrugging or rotating your trunk.');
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
 for(const key of Object.keys(state))if(key!=='slots'&&Object.hasOwn(raw,key))state[key]=raw[key];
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
if(typeof module!=='undefined')module.exports={fresh,stations,exercises,restoreTraining,alternatives,swap,record,finish};
