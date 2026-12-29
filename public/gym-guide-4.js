'use strict';
// Every entry pairs a source summary with separate, editable Optiyou choices.
// Keys are stable. Source references open externally, without embedded players.
const sources={
 pick:['Personal picks','biwe4Ixnnpc'],compare:['Jeff and Jesse','BR1sPQVrjrI'],
 goals:['Size vs strength','BK2HdRp4Oo0'],growth:['Rep selection','0XQr6QFPJgk'],
 full:['Total body A/B','R6gZoAzAhCg'],pull:['Pull days','IOl42YpK_Es'],push:['Push days','HE45jVN7XKM'],legs:['Leg days','X6H4l9R3DnY'],
 chest:['Chest ranking','ykQlXirszbo'],incline:['Upper chest','YqFfh5IZUBs'],pec:['Chest routine','89e518dl4I8'],
 back:['Back ranking','w4vU3tzVM70'],pulls:['Back routine','eE7dzM0iexc'],traps:['Trap ranking','w7OSC-RfKOI'],
 delts:['Shoulder ranking','tZafawk3arc'],shoulders:['Shoulder routine','jv31A4Ab4nA'],face:['Face pull technique','sHSY0Ao8QHs'],
 cuff:['Cuff training','tBR4N95asKo'],serratus:['Serratus work','CEiqDwif3b4'],
 biceps:['Biceps ranking','6g57DJntRXk'],curl:['Biceps routine','gozU3CUIizs'],tri:['Triceps ranking','ZrAiIvpZvhM'],arms:['Triceps routine','tMyFe-IL7Ks'],grip:['Forearm routine','4EkKhkSNjWY'],
 quads:['Quad ranking','Ud9hEOxJMpQ'],glutes:['Glute ranking','1jp2uhfO8M0'],hips:['Inner and outer thigh','RjexvOAsVtI'],calves:['Calf mechanics','3jTwNTm1EBE'],
 low:['Back and glutes','ydT74SAts7M'],abs:['Ab ranking','TqXwI1MWZks'],core:['Core routine','qk97w6ZmV90'],obliques:['Oblique training','Goe-ODprA1A']
};
const muscles=[];
function area(region,name,kind,pick,why,routine,refs,moves){
 muscles.push({region,name,kind,pick,why,routine,refs:refs.split(' '),moves:moves.split(' ')});
}
area('Chest','Mid chest','Personal pick','Flat dumbbell bench press',
'Cavaliere likes the freedom to adjust his arm path. The barbell makes small load increases easier. His ranking rewards heavy pressing, while cables let the arms travel farther across the body.',
'His chest session pairs each press with a fly in the same direction. The flat block uses four progressively lighter sets of 6, 8, 10 and 12 presses, each followed by a horizontal crossover.',
'pick chest pec','press machine');
area('Chest','Upper chest','Personal pick','Incline cable press',
'Starting wide lets him press and draw the arms together at once. Jesse prefers a low-to-high fly. In his ranking, Cavaliere also rates incline dumbbell and barbell presses highly.',
'In the second chest block he pairs an incline press with an upward cable sweep. He discusses roughly 30–45° for the incline bench. Our cable fly trains the inward sweep alone.',
'pick incline pec','upFly');
area('Chest','Lower chest','Personal pick','Weighted dip',
'He adds a half rep near the bottom to prolong the stretch. This is an advanced variation with substantial shoulder demands.',
'His third chest block pairs dips with high-to-low crossovers. Optiyou uses the cable portion so you can train the downward path without a dip station.',
'pick pec','downFly');
area('Chest','Serratus anterior','Technique','Cable jab',
'The press starts the movement. An extra reach at the end lets the shoulder blade glide around the rib cage. The upward angle adds a rotation demand.',
'His second push day ends with a push-up plus. A light cable punch separates the reach from the press so you can practise it one side at a time.',
'serratus push','jab');
area('Back','Lats','Personal pick','One-arm high cable row',
'He reaches high, then draws the elbow close to the body toward the hip. His broader ranking also rewards weighted pull-ups for vertical pulling and rows for horizontal pulling.',
'His back routine opens with heavier work including deadlifts and weighted chins. A one-arm high row or rocking pulldown comes later for 2–3 sets of 10–12.',
'pick back pulls','high lat dbr');
area('Back','Upper & mid back','Personal pick','Face pull',
'He values a pull that finishes with the hands apart and the shoulders rotating outward. A conventional row is easier to load for middle-back work.',
'In the back session he uses dead rows for 2–3 sets of 8–10. In the full-body plan he finishes with two sets of 12 face pulls, resetting before each rep.',
'compare face pulls full','face row');
area('Back','Upper traps','Ranked first','Trap-bar shrug',
'The centred handles let the arms hang beside the body while the shoulder blades elevate. Dumbbells give a similar hand position and are easier to find.',
'His back routine alternates Y and W raises before finishing with progressively longer shrug sets. Use the simpler dumbbell shrug here for elevation and keep rowing for the mid back.',
'traps pulls','shrug');
area('Back','Lower back','Technique','Glute bridge',
'His lower-back discussion uses the glutes to produce hip extension while the lumbar spine stays steady. The bridge trains hip extension with a steady trunk.',
'He demonstrates ten bridges with five-second holds. A standing hip hinge adds a different challenge to maintaining trunk position under load.',
'low glutes','bridge rdl');
area('Shoulders','Front delts','Personal pick','Dumbbell front raise',
'He likes an incline seat to start the arm farther behind the torso. A standing raise simplifies setup. Overhead pressing already involves the front delts.',
'His shoulder workout starts with overhead presses for 12, 8, 6 and 6 reps. Later he combines rear, side and front work for seven reps in each direction.',
'pick delts shoulders','front ohp');
area('Shoulders','Side delts','Personal pick','Cheat lateral raise',
'He uses momentum to lift a heavier weight, then controls the descent. His separate ranking favours the cable raise for tension low in the arc. Both Optiyou options use strict reps.',
'Push day one uses lateral raises with an extra half rep for three sets of 12–15 after pressing. Start with ordinary, controlled raises before adding complexity.',
'pick delts push','lateralCable lateral');
area('Shoulders','Rear delts','Personal pick','Wide-elbow seated row',
'A wider elbow path shifts the emphasis away from the tucked lat row. In his rankings the rear delt row also stands out because it can be loaded gradually.',
'He puts rear-delt work first in the three-way raise sequence. The shoulder routine closes with three sets of 15 face pulls, adding outward rotation.',
'pick delts shoulders','rear');
area('Shoulders','Rotator cuff','Routine choice','External rotation',
'Pressing and pulling already involve strong internal rotators. Cavaliere includes deliberate outward rotation to train the smaller muscles that turn the upper arm outward.',
'The first push workout closes with three light sets of 15–20. Use resistance you can control with the elbow still. This is general training guidance.',
'cuff push','rotate');
area('Arms','Biceps','Personal pick','Strict barbell curl into cheat curl',
'He extends a strict set with assisted reps and slow lowering. In his comparison of individual exercises, the standing alternating dumbbell curl ranks first for its freedom to turn the palm up.',
'His dedicated workout pairs cheat curls with drag curls for three rounds, then weighted chins with shorter chin reps. Incline curls and changes of grip finish the session. Optiyou uses strict curls.',
'pick biceps curl','alt dbc curl');
area('Arms','Brachialis','Personal pick','Cross-body hammer curl',
'Both hosts choose a thumb-up curl across the torso. Reducing palm-up rotation shifts some emphasis from the biceps toward other elbow flexors.',
'His biceps session changes forearm position at the end. A neutral-grip curl fits there as a separate accessory after palm-up curls.',
'compare curl','hammer');
area('Arms','Triceps','Personal pick','Lying triceps extension',
'Lowering behind the head places the long head under stretch. His ranking also puts this variation first. A close-grip press lets you involve the chest and move heavier loads.',
'The triceps session starts with heavier pin presses and dips, then combines a cable pushaway with pushdowns before extensions. Push day one pairs extensions with curls for three rounds of 10–12.',
'pick tri arms push','extend pushdown');
area('Arms','Forearms & grip','Compared options','Loaded carry or wrist roller',
'Carries challenge sustained grip. Reversing the wrist roller targets opposite sides of the forearm. Their comparison gives separate reasons for both choices.',
'His forearm workout adds wrist deviation and forearm rotation for two sets of 12–15, plus grip holds. The rotation drill below covers just one of those functions.',
'compare grip','wrist');
area('Legs','Quads','Top tier','Front squat and belt squat',
'An upright torso lets the knees travel while the quads work. He also values unilateral options including Bulgarian split squats and reverse lunges.',
'His split uses a barbell squat for four sets of 4–6 with one or two good reps left. Reverse lunges follow hip thrusts for 2–3 sets of 10–12 per leg.',
'quads legs','squat dbs leg lunge');
area('Legs','Glutes','Ranked first','Barbell hip thrust',
'The thrust loads hip extension near the top. Romanian deadlifts, forward step-ups and cable pull-throughs provide different resistance profiles.',
'He places three sets of 8–10 thrusts after squats and before reverse lunges. The floor bridge has less range and a different loading ceiling. It is a starting option.',
'glutes legs','bridge');
area('Legs','Hamstrings','Routine choice','Single-leg Romanian deadlift',
'A hinge loads the hamstrings as the hips move back. A sliding leg curl adds knee flexion. His ranking also rates the bilateral Romanian deadlift highly.',
'He alternates single-leg hinges for 2–3 sets of 10–12 per side with sliding bridge curls on the next leg day. The dumbbell hinge here uses both legs and covers hip extension only.',
'legs glutes','rdl');
area('Legs','Adductors','Routine choice','Goblet side lunge',
'Stepping out lengthens the inner thigh. Actively drawing the feet back together gives the adductors a role on the return.',
'His leg routine pairs side-to-side work with direct outer-hip work. Practise returning from a short step before adding weight or depth.',
'hips','lateralLunge');
area('Legs','Hip abductors','Routine choice','Band side step',
'The band resists moving the thigh away from the midline. Keeping tension on the return makes the trailing hip work as well.',
'He builds a lateral stepping ladder up to ten. Optiyou uses straight sets with the same step count each way for easier logging.',
'hips','band');
area('Legs','Calves','Alternating pair','Standing and seated raises',
'The straighter knee gives the gastrocnemius a greater role. Bending the knee shifts emphasis toward the soleus. Pause instead of bouncing through the bottom.',
'The leg split rotates the standing and seated versions between sessions. Both use three sets of 15–20 at the end of the workout.',
'legs calves','calf seatedCalf');
area('Core','Abs','Ranked first','Sliding tuck',
'He prioritizes rolling the pelvis toward the rib cage. Pulling the knees in with no pelvic motion lets hip flexors do much of the work.',
'His beginner circuit uses timed intervals of 30–60 seconds, starting with a reverse crunch and progressing through circles, tucks and plank variations. Our version counts controlled repetitions.',
'abs core','reverse');
area('Core','Obliques','Technique','Cable press-out',
'Moving the hands away from the body lengthens the lever. The obliques resist the sideways pull without turning the torso. Suitcase carries challenge resistance to side bending.',
'He shows standing and kneeling versions of the press. The beginner circuit also includes resisted step-outs and a plank pushaway, combining resistance to rotation and extension.',
'obliques abs core','pallof');
const programs=[
 {name:'Full body',goal:'Strength',schedule:'Alternate A and B on two nonconsecutive days, or train three days a week and reverse the order the next week. For example, A · B · A, then B · A · B.',
  description:'Cavaliere covers a lunge, squat, hinge, push, pull, carry and shoulder work. Both days start with a multidirectional lunge warm-up. Optiyou simplifies the equipment and leaves out loaded carries until routes are confirmed.',
  sessions:[
   ['Full body A','full','Squat and bench press for 3 × 5, with hip thrusts between them. Weighted chins, farmer carries and face pulls follow. We use a bridge, dumbbell press and pulldown.',
   'R1.squat.3.5 M1.bridge.3.10 D2.press.3.6 L1.lat.3.8 C1.face.2.12'],
   ['Full body B','full','Deadlift and overhead press for 3 × 5, with squats or reverse lunges between them. Rows, overhead carries and shoulder work follow. We use a dumbbell hinge, reverse lunge and cable row.',
   'D1.rdl.3.6 D1.lunge.2.10 D1.ohp.3.6 W1.row.3.10 C1.face.2.12']
 ]},
 {name:'Pull · Push · Legs',goal:'Muscle growth',schedule:'Pull A → Push A → Legs A → rest. Follow with the B sessions and rest again. This rolling split suits experienced lifters. Add rest days as needed.',
  description:'His preferred order leaves recovery between legs and the next heavy pull. The two rotations vary the first lift and accessory work. Optiyou uses fewer sets, straight sets and simpler movements. Both leg days use a bilateral hinge in place of alternating single-leg hinges and sliding curls.',
  sessions:[
   ['Pull A','pull','A heavy set of five deadlifts leads into supported rows, high pulls, pullovers, paired arm work and a posterior-chain finisher. Our version starts with a dumbbell hinge and uses a bench-supported one-arm row.',
   'D1.rdl.2.8 D2.dbr.3.10 C1.high.2.12 D1.alt.2.10 C1.pushdown.2.12 W1.rear.2.12'],
   ['Push A','push','Bench press for 4 × 4–6, then a downward crossover, shoulder press, extended lateral raises, paired arm work and external rotation. We use dumbbells and ordinary side raises.',
   'D2.press.3.8 C1.downFly.2.12 D1.ohp.2.10 D1.lateral.2.12 D2.extend.2.10 C1.rotate.2.15'],
   ['Legs A','legs','Squats lead into hip thrusts, reverse lunges, a hamstring exercise and standing calf raises. We use bodyweight bridges in place of thrusts.',
   'R1.squat.3.6 M1.bridge.3.10 D1.lunge.2.10 D1.rdl.2.10 D1.calf.3.15'],
   ['Pull B','pull','A wide-grip deadlift for 3 × 5 precedes weighted pull-ups, alternating rows, straight-arm cable work, arms and face pulls. We skip the second heavy hinge and start with a vertical pull.',
   'L1.lat.3.8 W1.row.3.10 C1.high.2.10 D1.hammer.2.10 C1.pushdown.2.12 C1.face.2.12'],
   ['Push B','push','Overhead pressing leads for 4 × 4–6. An underhand bench press, abduction rows, floor flys, close-grip pressing, curls and a push-up plus follow. We use a neutral press, cables and a serratus reach.',
   'D1.ohp.3.8 D2.press.3.10 C1.lateralCable.2.12 C1.upFly.2.12 C1.pushdown.2.12 D1.dbc.2.10 C1.jab.2.12'],
   ['Legs B','legs','The same squat, thrust and lunge sequence leads into the alternate hamstring and calf work. We keep the bridge and hinge, then switch to a seated raise to emphasize the soleus.',
   'R1.squat.3.6 M1.bridge.3.10 D1.lunge.2.10 D1.rdl.2.10 D2.seatedCalf.3.15']
 ]}
];
for(const program of programs){
 program.sessions=program.sessions.map(([name,ref,overview,recipe])=>({
  name,ref,overview,items:recipe.split(' ').map(spec=>{
   const [id,ex,sets,reps]=spec.split('.');
   return {id,ex,sets:+sets,reps:+reps};
  })
 }));
}
// Keep edited sessions intact when someone saves an entire rotation later.
function hasSession(state,x){
 return state.plans.some(p=>p.name===x.name&&JSON.stringify(p.items)===JSON.stringify(x.items));
}
function saveProgram(state,p){
 let added=0;
 for(const x of p.sessions){
  if(hasSession(state,x))continue;
  state.plans.push({name:x.name,items:structuredClone(x.items)});
  added++;
 }
 return added;
}
function saveSession(state,session){
 if(state.started)return false;
 const plan={name:session.name,items:structuredClone(session.items)};
 const same=state.plans.findIndex(p=>p.name===plan.name&&JSON.stringify(p.items)===JSON.stringify(plan.items));
 if(same<0)state.plans.push(plan);
 state.selected=same<0?state.plans.length-1:same;
 state.items=structuredClone(plan.items);
 return true;
}
function refs(keys){
 return `<div class="refs">${keys.map(k=>link(youtube(sources[k][1]),icon('play')+sources[k][0])).join('')}</div>`;
}
function programCards(){
 return `<div class="programs">${programs.map((p,i)=>btn(thumb(i?'C1':'R1')+`<span class="grow"><small>${p.goal}</small><strong>${p.name}</strong><small>${p.sessions.length} sessions · Preview plan</small></span>`+icon('right'),'program:'+i,'action')).join('')}</div>`;
}
function principles(){
 dialog('Strength or size?',`<div class="soft"><h3>Strength</h3><p>Practise the lift you want to improve early in the session. Cavaliere typically describes 4–8 reps per set and 5–15 sets per movement per week. He saves singles to triples for peaking and avoids grinding to failure.</p></div>
 <div class="soft"><h3>Muscle growth</h3><p>Choose a movement that challenges the intended muscle through a controlled range. He describes 5–30 reps, with lighter sets taken closer to fatigue, and 10–20 sets per muscle per week. He suggests at least 48 hours before training it hard again.</p></div>
 <small>ATHLEAN-X · Jeff Cavaliere</small>${refs(['goals','growth'])}
 <hr><h3>Putting it into practice</h3>
 <p>Those ranges describe his approach. Build up gradually. For healthy adults, ACSM recommends training all major muscle groups at least twice a week. Heavier loads favour strength. Around ten weekly sets per muscle can support growth. Reaching failure is optional.</p>
 <p>Start with fewer sets and a weight you can control. Warm up, then finish with a couple of clean reps in reserve. Rest until you can repeat your technique. When every set feels solid at your target, try the smallest load increase next time.</p>
 ${link('https://acsm.org/resistance-training-guidelines-update-2026/','ACSM · 2026 resistance training guidance')}
 ${link('https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/strength-training/art-20046670','Mayo Clinic · Getting started')}
 <small>Stop for pain. Ask a qualified professional for help with unfamiliar lifts or individual limitations.</small>
 ${btn('Explore plans','tab:1','primary')}`);
}
function muscleGuide(){
 return `<div class="summary"><div><h1>Muscle guide</h1><p class="details">Training notes from ATHLEAN-X</p></div></div>
 <div class="guideTools">${btn(icon('book')+'Strength or size?'+icon('right'),'principles','primary')}<input id="findMuscle" type="search" aria-label="Find a muscle or exercise" placeholder="Find a muscle or exercise"></div>
 <div id="library">${muscleResults('')}</div>
 <p class="attribution">Independent summaries of Jeff Cavaliere’s public videos. Exercise options and editable plans by Optiyou. No affiliation with ATHLEAN-X.</p>`;
}
function muscleResults(query){
 const groups=new Map();
 muscles.forEach((m,i)=>{
  if(![m.name,m.region,m.pick,...m.moves.map(ex=>exercises[ex][0])].join(' ').toLowerCase().includes(query.trim().toLowerCase()))return;
  if(!groups.has(m.region))groups.set(m.region,[]);
  groups.get(m.region).push(btn(`<span class="grow">${m.name}<small>${m.pick}</small></span>`+icon('right'),'muscle:'+i,'action muscleRow'));
 });
 return [...groups].map(([heading,items])=>`<section class="panel"><h2>${heading}</h2>${items.join('')}</section>`).join('')||'<p>No match. Try “arms”, “row” or “glutes”.</p>';
}
function libraryDetail(i){
 const m=muscles[i];
 const rows=m.moves.map(ex=>{
  const id=defaults.find(key=>stations[key][2].includes(ex));
  const recent=s.history.flatMap(h=>h.logs).filter(l=>l.ex===ex&&l.time>Date.now()-604800000).length;
  return btn(thumb(id)+`<span class="grow">${exercises[ex][0]}<small>${stations[id][0]}${recent?' · '+amount(recent,'set')+' in 7 days':''}</small></span>`+icon('right'),'station:'+id+':'+ex,'action guideMove');
 }).join('');
 dialog(m.name,`<div class="soft"><small>ATHLEAN-X · ${m.kind}</small><h3>${m.pick}</h3><p>${m.why}</p></div>
 <div><h3>In the routine</h3><p>${m.routine}</p></div>
 <hr><div><h3>Try at Cloverdale</h3><small>Optiyou options · Verify equipment on site</small>${rows}</div>
 <div><small>Watch on ATHLEAN-X</small>${refs(m.refs)}</div>
 ${btn('All muscle guides','tab:2','outline')}`);
}
function relatedGuide(ex){
 const k=muscles.findIndex(m=>m.moves[0]===ex);
 const i=k<0?muscles.findIndex(m=>m.moves.includes(ex)):k;
 return i<0?'':btn(icon('book')+muscles[i].name+' guide'+icon('right'),'muscle:'+i,'outline');
}
function programView(k){
 const p=programs[k];
 const missing=p.sessions.filter(x=>!hasSession(s,x)).length;
 dialog(p.name,`<strong>${p.goal} · Optiyou adaptation</strong><p>${p.schedule}</p>
 <div>${p.sessions.map((session,i)=>btn(thumb(session.items[0].id)+`<span class="grow">${session.name}<small>${session.items.length} exercises · ${session.items.reduce((a,x)=>a+x.sets,0)} sets</small></span>`+icon('right'),'session:'+k+':'+i,'action guideMove')).join('')}</div>
 ${missing?btn(icon('plus')+(missing===p.sessions.length?'Save all sessions':'Save '+amount(missing,'remaining session')),'saveProgram:'+k,'primary'):'<p class="soft" role="status">All sessions saved to Plans on this device.</p>'}
 <div><h3>How the split works</h3><p>${p.description}</p></div>
 <small>Source routines · ATHLEAN-X</small>${refs([...new Set(p.sessions.map(x=>x.ref))])}
 ${btn('Strength or size?','principles','outline')}`);
}
const sourceNotes={
 'Full body A':'After the lunge warm-up, the squat and barbell bench each get three sets of five. Hip thrusts use 3–4 sets of 10–12 and loaded chins use three sets of 6–10 to fatigue. He adds 3–4 farmer carries of 50 steps and finishes with 2 × 12 face pulls.',
 'Full body B':'He prescribes 3 × 5 for both the deadlift and standing barbell press. The squat or reverse lunge gets 3–4 sets of ten. Barbell rows get three sets of 10–12, then overhead carries for 3–4 trips of 50 steps and two sets of twelve for shoulder control.',
 'Pull A':'The deadlift has one working set of five after warm-ups. Chest-supported rows use 3 × 8–10, followed by three sets of high pulls and two or three of pullovers at 10–12 reps. Arms are paired. The closing floor drill uses three sets of 15–20.',
 'Pull B':'The wide-grip deadlift uses three sets of five with several reps left. Pull-ups use 3 × 6–8. The alternating rows get three sets of 10–12 each side and straight-arm cable work gets 2–3 × 12–15. Curls and pushdowns are paired, then face pulls for 3 × 15–20.',
 'Push A':'He leaves one or two reps in reserve on the bench. Crossovers get 3 × 10–12, standing dumbbell presses 4 × 8–10 and the extended side raises 3 × 12–15. Extensions and curls each get three sets of 10–12. Rotation finishes the day at 3 × 15–20.',
 'Push B':'The overhead press uses 4 × 4–6, then the underhand dumbbell press gets 3 × 8–10. Rows and floor flys each get three sets of 10–12. A narrower barbell press for 3 × 6–8 pairs with curls for 3 × 10–12 before the serratus work.',
 'Legs A':'Squats use 4 × 4–6, leaving one or two reps. Thrusts get 3 × 8–10. Lunges and single-leg hinges get two or three sets of 10–12 per leg. Straight-knee calf raises finish the session at 3 × 15–20.',
 'Legs B':'He retains the squat, thrust and lunge targets from the first rotation. He changes the hamstring exercise to two or three hard sets of sliding curls and uses bent-knee calf raises for three sets of 15–20.'
};
function sessionView(k,j){
 const x=programs[k].sessions[j];
 const dirty=JSON.stringify(s.items)!==JSON.stringify(s.plans[s.selected].items);
 dialog(x.name,`<div class="soft"><h3>What changes in Optiyou</h3><p>${x.overview}</p><details><summary>Original ATHLEAN-X targets</summary><p>${sourceNotes[x.name]}</p></details>${refs([x.ref])}</div>
 <div><h3>Optiyou version</h3><small>Editable targets · Sets × reps</small>
 ${x.items.map(it=>`<div class="line guideMove">${thumb(it.id)}<span class="grow">${itemName(it)}<small>${stations[it.id][0]}</small></span><strong>${it.sets} × ${it.reps}${side.has(it.ex)?'<small>per side</small>':''}</strong></div>`).join('')}</div>
 <small>Warm up first. Adjust targets to your experience. Leave a couple of good reps in reserve and rest as needed. Station positions are illustrative.</small>
 ${s.started?'<p>Finish your active workout before selecting a session.</p>'+btn('Resume workout','tab:0','primary'):(dirty?'<p>Selecting this session replaces today’s unsaved changes. Your saved plans and history stay intact.</p>':'')+btn(hasSession(s,x)?'Use saved session':'Save and use session','useSession:'+k+':'+j,'primary')}
 ${btn('Back to '+programs[k].name,'program:'+k,'outline')}`);
}
