'use strict';
// Stable station IDs stay with physical equipment across plans. One station can support several movements.
const exercises = {
 squat:['Barbell squat','Squat','Set the hooks just below shoulder height. Check the safeties with staff. Rest the bar on your upper back.','Brace, sit down and back, then drive through both feet to stand.','Keep the load off your neck. Avoid bouncing or folding forward.'],
 dbs:['Dumbbell squat','Squat','Hold a dumbbell at each side with feet comfortably apart.','Bend your knees and hips together. Keep your spine neutral as you stand.','Avoid letting your knees cave in or heels lift.'],
 row:['Cable row','Horizontal pull','Sit at a low cable with feet braced and knees slightly bent.','Draw the handle toward your waist, then extend your arms slowly.','Avoid leaning far forward or using momentum.'],
 dbr:['One-arm row','Horizontal pull','Support a knee and hand on a stable bench. Hold a dumbbell in your free hand.','Pull toward your side with a steady trunk. Lower slowly. Repeat on the other side.','Avoid twisting your torso or rounding your back.'],
 press:['Dumbbell press','Horizontal push','Lie on a flat bench, weights over your chest and forearms vertical.','Press upward smoothly. Lower with control until your upper arms are level with your torso.','Avoid dropping your elbows too deep or locking out.'],
 machine:['Chest press','Horizontal push','Adjust the seat so the handles sit at or just below shoulder height.','Press forward, then bring your elbows back in line with your torso.','Avoid arching your back or locking your elbows.'],
 curl:['Cable curl','Elbow flexion','Face a low pulley with an underhand grip.','With wrists straight, bring the bar up by bending your elbows. Lower slowly.','Avoid swinging your body or curling your wrists.'],
 dbc:['Dumbbell curl','Elbow flexion','Stand with a weight in each hand and elbows near your sides.','Raise the weights by bending your elbows, then lower slowly.','Avoid swinging your arms or flexing your wrists.'],
 lat:['Lat pulldown','Vertical pull','Sit with a slightly wider than shoulder-width grip.','Draw the bar down in front toward your chest, then let it rise slowly.','Never pull the bar behind your neck.'],
 leg:['Leg press','Leg press','Sit with feet flat at shoulder width on the footplate.','Press smoothly. Keep knees aligned with feet, stopping short of lockout.','Avoid letting the knees collapse inward or bending past 90 degrees.']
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
const hand=new Set(['dbs','dbr','dbc','press','ohp','rdl','lunge','lateral','front','hammer','extend','shrug','calf','wrist','alt','seatedCalf']);
const side=new Set(['dbr','high','hammer','lunge','lateralCable','pallof','lateralLunge','band','alt','wrist','rotate','jab']);
const unloaded=new Set(['bridge','reverse','band']);
const targets={};
function movement(ex,at,name,pattern,reps,setup,action,avoid){
 exercises[ex]=[name,pattern,setup,action,avoid];
 for(const id of at.split(' '))stations[id][2].push(ex);
 targets[ex]={sets:2,reps};
}
movement('high','C1 C2','One-arm high row','Vertical pull',10,'Fit a single handle overhead. Step back into a staggered stance.','Reach up, then guide your elbow down toward your hip. Let the shoulder blade move on the return.','Keep your ribs down and avoid twisting to finish.');
movement('rear','W1','Rear delt row','Rear delts',12,'Sit tall at the low row with a broad grip and a light load.','Lead with elbows out, pulling toward the upper chest. Return slowly.','Avoid shrugging or rocking backward.');
movement('face','C1 C2','Rope face pull','Rear delts',12,'Set a rope at about face height. Step back until the cable is taut.','Draw the ends apart toward your temples. Let the hands finish wide and reset with control.','Avoid thrusting the hips forward or forcing shoulder rotation.');
movement('upFly','C1','Low-to-high fly','Chest fly',12,'Set both handles low. Stand slightly forward with one foot ahead.','Sweep the arms up and inward toward upper chest height with softly bent elbows.','Avoid turning the fly into a shrug or reaching too far back.');
movement('downFly','C1','High-to-low fly','Chest fly',12,'Set both pulleys high. Step forward slightly and brace.','Bring the upper arms down and inward, meeting in front of the lower chest. Reverse slowly.','Keep the elbow angle steady. Avoid folding at the waist.');
movement('ohp','D1','Overhead press','Vertical push',8,'Stand with dumbbells at shoulder height, palms slightly inward.','Brace and press overhead through a comfortable range. Lower to shoulder level.','Avoid leaning back or using leg drive.');
movement('front','D1','Front raise','Front delts',12,'Hold light dumbbells by your thighs, thumbs forward.','Raise both weights in front to shoulder level and lower smoothly.','Avoid arching or swinging.');
movement('lateral','D1','Lateral raise','Side delts',12,'Hold two light weights just forward of your sides.','Lead out with softly bent elbows, stopping around shoulder height. Lower slowly.','Avoid shrugging or tipping the thumbs down.');
movement('lateralCable','C1 C2','Cable lateral raise','Side delts',12,'Stand side-on to a low pulley. Hold a single handle in the far hand.','Raise your arm out slightly forward of your side. Control the return across the body.','Avoid leaning or yanking from the bottom.');
movement('hammer','D1','Cross-body hammer curl','Neutral curl',10,'Stand with a dumbbell in each hand and palms inward.','Bring one weight toward the opposite upper chest, thumb up. Lower, then alternate.','Keep wrists straight. Avoid swinging the shoulder.');
movement('alt','D1','Alternating curl','Elbow flexion',10,'Hold a dumbbell in each hand with elbows by your sides.','Curl one arm while turning the palm up. Lower fully under control, then alternate.','Avoid bending your wrist or rocking back.');

movement('extend','D2','Lying triceps extension','Elbow extension',10,'Lie on a stable flat bench. Start light with palms facing and dumbbells over the shoulders.','Bend the elbows to lower the weights beside and slightly behind the head. Straighten smoothly.','Keep weights clear of your face. Avoid a forced stretch.');
movement('pushdown','C1 C2','Rope pushdown','Elbow extension',12,'Face a high pulley with a rope. Keep elbows close to your sides.','Extend your elbows to bring the rope down beside your thighs, then return slowly.','Avoid driving with the shoulders or leaning your weight onto the rope.');
movement('shrug','D1','Dumbbell shrug','Scapular elevation',12,'Stand tall with a dumbbell by each thigh.','Lift your shoulders toward your ears. Pause and lower slowly.','Avoid rolling your shoulders or poking your chin forward.');
movement('wrist','D2','Wrist rotation','Forearm rotation',12,'Support one forearm on your thigh, elbow bent and wrist just beyond your knee. Begin unloaded.','Rotate from thumb up toward palm up, then toward palm down in a comfortable arc.','Avoid forcing the end range or using a heavy lever.');
movement('rdl','D1','Romanian deadlift','Hip hinge',8,'Start standing with dumbbells close to the thighs and knees slightly bent.','Brace and push your hips back. Stop at hamstring tension, then stand tall.','Avoid rounding to reach the floor or leaning back at the top.');
movement('lunge','D1','Reverse lunge','Lunge',10,'Start with body weight and an open floor. Add dumbbells only when steady.','Step back, lower both knees comfortably and press through the front foot to return. Alternate.','Keep the front heel down. Avoid knee collapse.');
movement('lateralLunge','D1','Goblet side lunge','Side lunge',8,'Hold one light dumbbell at your chest with room to step sideways.','Step wide and sit into that hip as the trailing leg lengthens. Draw the feet together on the return.','Avoid forcing depth or rolling the foot inward.');
movement('band','U1','Band side step','Hip abduction',10,'Use an intact loop just above both knees. Stand with slight knee flexion in clear space.','Step sideways under tension, then follow slowly. Count each direction separately.','Keep your pelvis level. Avoid snapping the feet together.');
movement('calf','D1','Standing calf raise','Calves',15,'Start on level ground with a stable support within reach. Begin unloaded.','With knees nearly straight, rise through the balls of your feet. Pause and lower slowly.','Avoid bouncing or letting ankles roll out.');
movement('seatedCalf','D2','Seated calf raise','Calves',15,'Sit on a stable bench with bent knees. Secure one light dumbbell on each thigh above the knee.','Keep the balls of your feet planted as heels rise and lower under control.','Avoid placing the weights on kneecaps or letting them roll.');
movement('bridge','M1','Glute bridge','Hip extension',10,'Lie on your back on a stable mat, knees bent, feet flat and clear of edges.','Brace, squeeze the glutes and lift your hips until shoulders, hips and knees line up. Pause and lower.','Avoid arching through the lower back or pushing on the neck.');
movement('reverse','M1','Reverse crunch','Trunk flexion',10,'Lie on a stable mat clear of the edges with hips and knees bent.','Exhale and curl the pelvis gently toward the ribs. Lower slowly to the mat.','Avoid swinging the legs or rolling onto the neck.');
movement('pallof','C1 C2','Anti-rotation press','Anti-rotation',10,'Stand side-on to a chest-height cable. Hold a light handle at the sternum with both hands.','Press straight ahead, pause and return without turning. Repeat facing the other way.','Avoid shifting your hips toward the pulley.');


movement('rotate','C1 C2','Cable external rotation','Shoulder rotation',15,'Set a light cable at elbow height. Hold it in your far hand with the elbow bent at your side.','Rotate the forearm outward through a comfortable arc and return slowly. Switch sides.','Keep the upper arm still. Avoid twisting your torso.');
movement('jab','C1 C2','Serratus cable punch','Serratus',12,'Face away from a low cable, light handle in one hand. Stagger your stance.','Press forward and slightly up, then reach a little farther with the shoulder blade. Return in control.','Avoid shrugging or rotating your trunk.');
// Additional options for single-station and focused sessions.
movement('straight','C1 C2','Straight-arm pulldown','Lat isolation',12,'Face a high pulley with a rope or bar. Step back slightly and soften your elbows.','Bring your arms down toward your thighs in an arc. Let them rise slowly.','Keep the elbow angle steady and avoid folding at the waist.');
movement('singleRow','C1 C2','Standing cable row','Horizontal pull',10,'Set a handle at lower chest height. Stand facing the cable with one foot forward.','Pull one elbow toward the ribs. Let the shoulder blade travel forward on the return. Switch sides.','Keep your hips facing the pulley. Avoid leaning away from the cable.');
movement('wideDB','D2','Wide-elbow dumbbell row','Rear delts',12,'Brace one hand on a stable bench and stand with feet apart. Hold a light weight in the other hand.','Draw the elbow out and back toward the upper ribs. Lower slowly and repeat on the other side.','Avoid twisting the trunk or raising the elbow above shoulder level.');
movement('reverseFly','C1','Cable reverse fly','Rear delts',12,'Stand centred between shoulder-height pulleys, holding the opposite handle in each hand. Use light resistance.','Open your arms with soft elbows until they line up with your trunk. Slowly return.','Keep cables clear of your neck. Avoid pulling your arms behind you.');
movement('rowDB','D1','Two-dumbbell row','Horizontal pull',10,'Hold a dumbbell in each hand. Hinge at your hips with knees soft and brace your trunk.','Row both weights toward the lower ribs. Lower while keeping the same torso angle.','Stop if you cannot hold the hinge. Avoid snapping upright.');
movement('cablePress','C1','Standing cable press','Horizontal push',10,'Face away from two chest-height handles with a staggered stance. Start light with hands near your chest.','Press forward and slightly inward. Return slowly until the elbows reach the torso.','Keep your feet planted. Avoid letting the cables drag your shoulders back.');
movement('singlePress','C1 C2','One-arm cable press','Horizontal push',10,'Face away from a chest-height pulley. Use a stable split stance and hold one handle beside your chest.','Press straight ahead with a steady trunk. Bring the handle back under control and switch sides.','Avoid letting the cable turn your hips or pull the elbow behind your trunk.');
movement('midFly','C1','Chest-height cable fly','Chest fly',12,'Set both pulleys around chest height. Step forward with a staggered stance and softly bent elbows.','Sweep your arms together in front of your chest. Reverse slowly until the arms are level with the torso.','Avoid locking the elbows or stretching deeply behind the shoulders.');
movement('neutral','D2','Neutral-grip bench press','Horizontal push',10,'Lie on the bench with feet supported and palms facing each other. Begin with light dumbbells.','Lower with elbows near the ribs in a comfortable range. Press evenly above the chest.','Avoid bouncing the arms at the bottom or letting the wrists fold.');
movement('pushup','M1','Push-up','Horizontal push',8,'Use a clear, firm floor area by the mat, away from edges. Place hands slightly wider than the shoulders.','Brace from shoulders to heels, lower your chest as one unit, then press the floor away.','Avoid sagging at the hips or forcing depth. Use the kneeling version if needed.');
movement('kneeling','M1','Kneeling push-up','Horizontal push',8,'Use a stable padded floor space with hands just outside shoulder width. Keep a line from knees to shoulders.','Lower the chest between your hands and press back up, moving hips and shoulders together.','Avoid folding at the hips or pushing through wrist or shoulder discomfort.');
movement('squeeze','D2','Dumbbell squeeze press','Horizontal push',10,'Lie on a flat bench with two light, flat-sided dumbbells held together over your chest.','Keep gentle inward pressure while lowering and pressing above the chest.','Use stable, matching weights. Keep them away from the face and avoid a maximal squeeze.');
for(const ex of ['wideDB','rowDB','neutral','squeeze'])hand.add(ex);
for(const ex of ['singleRow','wideDB','singlePress'])side.add(ex);
for(const ex of ['pushup','kneeling'])unloaded.add(ex);

movement('risePress','C1 C2','Low cable press','Upward press',10,'With your back to a low pulley, bring a light handle to your lower chest. Stagger your feet.','Press forward, up and inward to just below eye level. Return along the same path.','Avoid leaning back or letting your elbow drift behind the ribs.');
movement('dropPress','C1 C2','High cable press','Downward press',10,'Face away from a high pulley with a light handle beside your chest. Step forward and brace.','Press down and across toward the opposite front pocket. Return slowly.','Stay tall and keep the front of your shoulder comfortable.');
movement('plus','M1','Quadruped push-up plus','Serratus',10,'On a stable padded floor, set hands under shoulders and knees under hips.','Keep elbows straight. Press the floor away until the shoulder blades spread, then ease back to neutral.','Keep the neck long. Avoid rounding the whole spine to reach farther.');
movement('slide','M1','Forearm wall slide','Upward rotation',8,'Find clear wall space near the mats. Place forearms on the wall at shoulder width, elbows below shoulder height.','Press lightly into the wall. Slide up as far as comfortable, reach gently and slide down.','Avoid flaring your ribs or forcing the hands overhead.');
movement('proneY','M1','Prone Y raise','Lower traps',8,'Lie face down on a firm mat, forehead on a folded towel. Reach diagonally overhead with thumbs up.','Lift the hands a little, pause for a breath and lower slowly. Use a shorter reach if needed.','Keep chest and forehead supported. Skip painful overhead ranges.');
movement('cShrug','C1 C2','Low cable shrug','Scapular elevation',12,'Stand near a low pulley with a single handle beside your thigh. Keep the cable clear of your feet.','Lift the shoulder vertically, pause and ease it back down. Switch sides.','Keep the head still and avoid leaning away from the pulley.');
movement('scaption','D1','Thumbs-up raise','Front delts',10,'Stand with light weights and thumbs up. Angle your arms slightly forward of your sides.','Raise smoothly toward shoulder height and slowly retrace the arc.','Keep the trunk quiet and avoid shrugging or forcing height.');
movement('cuff','D2','Side-lying external rotation','Shoulder rotation',10,'Lie securely on your side on a wide flat bench. Support your head. Tuck a towel under the top elbow, bent 90 degrees. Start unloaded.','Turn the forearm up while keeping the elbow on the towel. Lower over three seconds.','Avoid rolling backward. Use a floor mat instead if the bench is narrow.');
movement('ropeCurl','C1 C2','Rope hammer curl','Neutral curl',10,'Hold a low rope with palms facing. Stand tall with elbows beside the ribs.','Curl both ends toward your shoulders with thumbs up. Lower together.','Avoid rocking back or bending your wrists.');
movement('reverseCurl','D1','Overhand curl','Overhand curl',10,'Stand with very light dumbbells in front of the thighs, palms back.','Keep knuckles up as you curl toward the lower chest. Lower slowly.','Use less weight than a regular curl. Avoid folding at the wrists.');
movement('supportCurl','D2','Supported curl','Elbow flexion',10,'Sit with feet wide. Brace the back of one upper arm against the inner thigh with the elbow free.','Turn the palm up, curl the weight, pause and lower under control.','Keep your torso still. Avoid snapping the elbow straight.');
movement('overTri','C1 C2','Overhead rope extension','Elbow extension',12,'Face away from a high cable, rope ends beside your head. Step forward with light tension and hinge slightly.','With upper arms by your ears, straighten the elbows forward and return slowly.','Skip if overhead reach is uncomfortable. Avoid letting the rope pull your trunk back.');
movement('wExt','D2','Wrist extension','Wrist extension',12,'Sit and support one forearm on your thigh, palm down, hand past the knee. Start very light.','Lift the back of your hand, pause and lower smoothly.','Avoid lifting the forearm or tightening your grip excessively.');
movement('wFlex','D2','Wrist curl','Wrist flexion',12,'Sit with one forearm resting on the thigh, palm up and wrist just past your knee.','Curl the palm up toward the forearm and lower slowly.','Keep fingers closed around a light handle. Avoid bouncing at the bottom.');
movement('grip','D1','Dumbbell grip holds','Grip',5,'Stand tall with a manageable dumbbell in each hand, clear of people and obstacles.','Close both hands firmly for five seconds. Set the weights down with a hip hinge between reps.','Keep breathing and stop well before the handles slip.');
movement('split','D1','Split squat','Lunge',8,'Use a stable staggered stance with feet hip width apart and back heel up. Start unloaded.','Bend both knees and lower straight down. Drive through the front foot to rise. Finish one side before switching.','Keep the front knee tracking with the toes and avoid wobbling.');
movement('walkout','M1','Bridge walkout','Knee flexion',5,'Lie on a clear, nonslip floor with heels under knees. Raise into a low bridge.','Walk the heels two small steps out, then pull them back in and lower. Count one trip as a rep.','Keep hips level. Shorten the step if your pelvis drops. Stop for cramps.');
movement('dig','M1','Heel-dig bridge','Hip extension',10,'Lie on your back, heels a little farther from your hips than in a normal bridge. Lift toes gently.','Press heels down and draw them toward you without sliding. Lift hips slightly, pause and lower.','Avoid arching or gripping with the toes.');
movement('inner','M1','Side-lying adduction','Hip adduction',10,'Lie on one side, lower leg straight and top foot resting in front of that knee.','Raise the bottom leg a short way, pause and slowly lower.','Keep your pelvis stacked. Avoid swinging the leg.');
movement('outer','M1','Side-lying abduction','Hip abduction',12,'Lie on one side, bottom knee bent, top leg straight in line with your body.','Reach the top heel away, lift the leg a little and lower slowly.','Avoid rolling the pelvis or turning the toes up.');
movement('deadBug','M1','Dead bug','Anti-extension',8,'Lie face up, arms toward ceiling, hips and knees bent at right angles.','Exhale as you lower one heel and reach the opposite arm back. Return, then switch sides.','Shorten the reach if your ribs flare or your back arches.');
movement('dog','M1','Bird dog','Trunk stability',8,'Start on hands and knees on a firm floor. Brace gently.','Extend one leg and the opposite arm. Pause, return slowly and alternate.','Reach long rather than high. Avoid rotating at the waist.');
movement('sideLift','M1','Bent-knee side bridge','Lateral stability',8,'Lie on your side with knees bent and elbow directly under your shoulder.','Press down through forearm and knees. Lift hips into line with shoulders and knees, then lower gently.','Avoid rolling forward or hanging on your shoulder.');
movement('tap','M1','Quadruped shoulder tap','Anti-rotation',8,'Start on hands and knees, wrists under shoulders. Widen the knees a little.','Lift one hand to tap the opposite shoulder, replace it and alternate.','Keep your belt line level. Use smaller hand lifts if needed.');
for(const ex of ['scaption','cuff','reverseCurl','supportCurl','wExt','wFlex','grip','split'])hand.add(ex);
for(const ex of ['risePress','dropPress','cShrug','cuff','supportCurl','wExt','wFlex','split','inner','outer','deadBug','dog','sideLift','tap'])side.add(ex);
for(const ex of ['plus','slide','proneY','walkout','dig','inner','outer','deadBug','dog','sideLift','tap'])unloaded.add(ex);
const controlOnly=new Set(['rotate','cuff','wrist','jab']);
movement('march','M1','Standing march','Hip flexion',8,'Stand tall on level ground beside a stable support. Rest a hand on it.','Lift one knee to a comfortable height, pause two seconds and lower without rocking. Alternate legs.','Avoid leaning back or pushing through a pinch.');
movement('seatedMarch','D2','Seated march','Hip flexion',8,'Sit tall on a steady bench, feet flat under knees. Place both hands beside you.','Lift one thigh slightly, hold for two seconds, lower quietly and alternate.','Stop before the back rounds or you feel pinching.');
side.add('march');side.add('seatedMarch');unloaded.add('march');unloaded.add('seatedMarch');

function restSeconds(item){
 return item.reps<=6&&['squat','leg','press','rdl','ohp','dbs','lat','row','dbr','machine','neutral'].includes(item.ex)?180:90;
}
const defaults=Object.keys(stations);
const plans=[
 {name:'Full body',items:[['R1','squat'],['W1','row'],['D2','press'],['C2','curl']]},
 {name:'Upper body',items:[['P1','machine'],['L1','lat'],['W1','row'],['D1','dbc']]},
 {name:'Dumbbell circuit',items:[['D1','dbs'],['D2','press'],['D1','dbc'],['D2','dbr']]}
].map(p=>({name:p.name,items:p.items.map(([id,ex])=>({id,ex,sets:3,reps:8}))}));
function fresh(){
 return {recovery:[],goal:'strength',plans:structuredClone(plans),selected:0,items:structuredClone(plans[0].items),slots:defaults.concat([null,null,null,null]),
  notes:{},started:0,logs:[],history:[],unit:'lb',rest:0};
}
// Allowlist training fields so old pilot reports are discarded on first load.
function restoreTraining(raw){
 const state=fresh();
 if(!raw||!Array.isArray(raw.plans)||!raw.plans[raw.selected]||!raw.items?.length||!Array.isArray(raw.slots))return state;
 for(const key of Object.keys(state))if(key!=='slots'&&Object.hasOwn(raw,key))state[key]=raw[key];
 if(!['strength','growth'].includes(state.goal))state.goal='strength';
 state.recovery=Array.isArray(state.recovery)?state.recovery.filter(x=>typeof x?.name==='string'&&Number.isFinite(x.time)):[];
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
 s.unit=unit;s.rest=now+restSeconds(item)*1000;return true;
}
function finish(s){
 if(!s.logs.length)return;
 const complete=s.logs.length===s.items.reduce((n,it)=>n+it.sets,0)&&s.logs.every(l=>l.id===s.items[l.index]?.id&&l.ex===s.items[l.index]?.ex);
 s.history.unshift({complete,recipe:complete?JSON.stringify(s.items):null,name:s.plans[s.selected].name,logs:s.logs,started:s.started,end:Date.now()});
 s.items=structuredClone(s.plans[s.selected].items);s.logs=[];s.started=0;s.rest=0;
}
if(typeof module!=='undefined')module.exports={fresh,stations,exercises,restoreTraining,alternatives,swap,record,finish};
