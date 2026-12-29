'use strict';
// Each area connects a movement choice with two distinct ways to practise it.
const muscles=[];
function area(region,name,moves,why,strength,growth){
 muscles.push({region,name,moves:moves.split(' '),why,strength,growth});
}
area('Chest','Mid chest','press machine neutral squeeze pushup kneeling singlePress cablePress midFly',
 'A press brings the upper arms toward the middle of the chest. Dumbbells let each arm find its own path. A machine gives you a repeatable starting position.',
 'Lead with the press you want to improve. Use the same bench or seat setting so you can compare sets across visits.',
 'Choose the version that keeps the chest working through a comfortable stretch. Slow the return and press both sides evenly.');
area('Chest','Upper chest','upFly',
 'The upper fibres of the chest help move the arm up and across the body. Starting with low cables combines those two directions.',
 'Build pressing strength with a bench or machine press first. Use the upward fly afterward to practise the diagonal path with a light load.',
 'Keep the bend in your elbows steady. If you have to shrug to finish, reduce the load or end the arc a little lower.');
area('Chest','Lower chest','downFly',
 'High handles let you draw your arms toward the lower edge of your chest. Both arms should trace the same arc.',
 'Use this after a press. Keep the torso angle steady so a heavier stack never turns the movement into a bodyweight lean.',
 'Let the cables pull your arms apart slowly. Finish each rep at the same height without allowing the shoulders to tip forward.');
area('Chest','Serratus anterior','jab',
 'The serratus helps the shoulder blade glide around your rib cage. You can feel that movement in the last few centimetres of a reach.',
 'Use a light load and pause at full reach. A quiet torso makes it easier to tell whether the shoulder blade is doing the work.',
 'Give the reach and the return equal attention. Stop the set when a shrug or a twist starts replacing the reach.');
area('Back','Lats','lat high dbr straight',
 'The lats draw the upper arm toward the ribs. A pulldown lets you use both arms together. A single handle lets you adjust the path on each side.',
 'Start with a pulldown while your grip is fresh. Use a repeatable grip width and keep the top and bottom of each rep consistent.',
 'Try the high row one side at a time. Reach up between reps and bring the elbow toward your hip without turning your shoulders.');
area('Back','Upper & mid back','row face singleRow rowDB',
 'Rows bring your shoulder blades toward each other. A face pull also asks the shoulders to rotate outward, which makes it a lighter finishing movement.',
 'Use a braced row as your main pull. Pause briefly as the handle reaches you and keep your trunk angle steady.',
 'Let your shoulder blades spread as you reach forward. Pair rows with a few controlled face pulls if your shoulders still feel fresh.');
area('Back','Upper traps','shrug',
 'The upper traps lift the shoulder blades. Dumbbells at your sides leave a clear path for that short vertical movement.',
 'Hold the top position for a moment. Increase the load only if you can still reach the same height without bouncing.',
 'Lower fully between reps and keep your head still. If grip fatigue cuts sets short, try shrugs earlier in the workout.');
area('Back','Lower back','rdl bridge',
 'During a hip hinge, the muscles along your spine help hold the trunk steady as the hips move. A bridge lets you practise hip extension with your upper back supported.',
 'Choose a hinge depth you can repeat with a steady spine. Use a side view or a coach to check where your pelvis stops moving.',
 'Begin with short, controlled hinges. If holding the trunk steady becomes the limit, finish hip work with a supported bridge.');
area('Shoulders','Front delts','ohp front',
 'The front shoulder helps raise your arm forward. Overhead pressing also uses the triceps, while a front raise keeps the elbow angle nearly fixed.',
 'Put overhead work first on the day you want to improve it. Finish each press with your ribs stacked over your hips.',
 'Count the pressing you already do. Add front raises only when you want more direct work and can keep your torso still.');
area('Shoulders','Side delts','lateralCable lateral',
 'The side shoulder lifts the arm away from the body. A cable can provide resistance near the start of the lift. A dumbbell feels most demanding closer to shoulder height.',
 'Treat each raise as a control exercise. Build a steady path and a clean pause before trying a larger load.',
 'Use a cable for one arm at a time or dumbbells for both. Keep the lifting height consistent through the final rep.');
area('Shoulders','Rear delts','rear face wideDB reverseFly',
 'Moving the upper arm outward and back shifts the work toward the back of the shoulder. A wider elbow path distinguishes this row from a lat-focused pull.',
 'Use a stable seated position. Pause with elbows wide and shoulders relaxed before returning to the start.',
 'Choose the rear delt row when you want to focus on moving the arms back. A face pull adds outward rotation and usually needs a lighter load.');
area('Shoulders','Rotator cuff','rotate',
 'The rotator cuff helps steady the shoulder joint. External rotation turns your forearm out while the upper arm stays close to your side.',
 'Practise a small, smooth arc with light resistance. End the set when your elbow starts drifting away from your ribs.',
 'Keep the load modest and the return slow. Add a clean rep before considering a heavier cable setting.');
area('Arms','Biceps','alt dbc curl',
 'The biceps bend the elbow and turn the palm upward. Alternating dumbbells let you practise that turn on each side. A cable gives you a consistent line of pull.',
 'Keep the shoulder still so you can compare elbow strength over time. Use the same grip and range on each visit.',
 'Turn the palm up as you curl and lower slowly. If the last few reps need a swing, choose a lighter weight.');
area('Arms','Brachialis','hammer',
 'The brachialis bends your elbow regardless of hand position. A thumb-up grip offers a different way to train the elbow flexors after palm-up curls.',
 'Start on the less confident side and match its clean reps on the other. Keep the wrist straight as the weight rises.',
 'Bring the weight across your torso with a quiet upper arm. Alternate sides slowly enough that each rep starts from stillness.');
area('Arms','Triceps','pushdown extend',
 'The triceps straighten the elbow. Moving the upper arm toward your head during a lying extension puts the long head in a more lengthened position than a pushdown.',
 'Use a pushdown after your main press. Pick a cable height and stance you can repeat, and keep your elbows in place.',
 'Try lying extensions if the position is comfortable. Keep the weights beside your head and use pushdowns if the overhead position feels awkward.');
area('Arms','Forearms & grip','wrist',
 'Forearm rotation changes which way your palm faces. Supporting the elbow makes that small movement easier to isolate. Rows and hinges also challenge your grip.',
 'Practise turning a very light weight with a steady wrist. Leave direct forearm work until after lifts that depend on your grip.',
 'Use a comfortable arc in both directions. Keep the same hand position on the weight so the lever stays consistent.');
area('Legs','Quads','squat dbs leg lunge',
 'The quads straighten the knee as you stand or press a platform away. A rack demands balance and bracing. A seated press supports your trunk.',
 'Choose one main squat or press and practise it first. Use the same stance and repeatable depth to track improvement.',
 'Try the leg press if balancing limits your squats. A reverse lunge adds single-leg work when you have room to step back.');
area('Legs','Glutes','bridge lunge rdl',
 'Your glutes extend the hips. A bridge challenges the finish of that motion, while lunges and hinges start with the hips more deeply bent.',
 'Practise a strong, level finish on bridges. Use a hinge or reverse lunge when you want to work through a longer range.',
 'Pair a lunge or hinge with a bridge. Pause briefly at the top of the bridge and keep the lower back comfortable.');
area('Legs','Hamstrings','rdl',
 'The hamstrings lengthen as the hips move back with softly bent knees. A Romanian deadlift trains their role in hip extension. Knee curls train a different function.',
 'Keep the dumbbells close and practise the same hip path each time. Finish the descent when the hips stop moving back.',
 'Use a slow descent and come up smoothly. A consistent stretch is a better depth cue than the distance to the floor.');
area('Legs','Adductors','lateralLunge',
 'A side lunge lengthens the inner thigh on one side as the other hip takes your weight. The adductors help bring your legs together again.',
 'Learn to return from a short step without losing balance. Add distance gradually before adding load.',
 'Keep the working foot planted and control the shift from side to side. Begin with the side that has less comfortable range.');
area('Legs','Hip abductors','band',
 'The muscles on the outside of the hip move the leg sideways and help keep your pelvis level when standing on one leg.',
 'Take small steps against a light loop. Build up the distance you can cover with level hips before choosing a firmer band.',
 'Keep some tension as the trailing leg follows. Count steps in each direction and use the same band position next time.');
area('Legs','Calves','calf seatedCalf',
 'Both calf muscles help lift the heel. A straighter knee gives the gastrocnemius a greater role. A bent knee places more emphasis on the soleus.',
 'Use a steady support and pause at the top. Work through a repeatable range without bouncing off the floor.',
 'Try standing raises in one session and seated raises in the next. Let your heels settle between reps and compare each variation separately.');
area('Core','Abs','reverse',
 'Rolling the pelvis toward the ribs shortens the abdominal muscles. The small lift of the tailbone is the part to watch in a reverse crunch.',
 'Start each rep from stillness. Build control by briefly holding the pelvic curl before lowering.',
 'Exhale as you curl and take your time on the return. End the set when you need leg momentum to lift your pelvis.');
area('Core','Obliques','pallof',
 'A cable pulling from one side tries to turn your trunk. Reaching farther forward gives that pull more leverage and asks your obliques to resist it.',
 'Hold each reach for a breath with your hips and shoulders facing forward. Match the distance on both sides.',
 'Extend the arms slowly and keep the handle centred. Increase the reach only as far as you can keep your trunk still.');

const programs=[
 {name:'Full body',goal:'Strength',schedule:'Start with two days a week with a rest day between them. Alternate A and B. If you add a third day, continue the sequence on your next visit.',
  description:'Each session starts with the lift to practise while you are fresh. A pairs a squat with a horizontal press. B pairs a hip hinge with an overhead press. The remaining movements balance pulling, single-leg work and trunk control.',
  sessions:[
   ['A · Squat & press','Set up your rack first. After the squat, use one bench for pressing and rowing. Finish with a cable exercise to practise holding your torso steady.',
   'R1.squat.3.5 D2.press.3.6 D2.dbr.3.8 C1.pallof.2.10'],
   ['B · Hinge & pull','Begin with dumbbells for the hinge and press. Keep the reverse lunges light enough to stay balanced, then move to the pulldown and mat.',
   'D1.rdl.3.6 D1.ohp.3.6 D1.lunge.2.8 L1.lat.3.8 M1.reverse.2.10']
 ]},
 {name:'Push · Pull · Legs',goal:'Muscle growth',schedule:'Start with Push A, Pull A and Legs A on separate training days. Next time through, use the B sessions. Rest between visits as needed.',
  description:'Each day starts with a larger movement, then moves to more focused work. The A and B sessions change the first exercise or the angle of pull. Keep a separate record for each variation so the comparison stays useful.',
  sessions:[
   ['Push A · Chest','Use the bench for pressing, then move to the cable station. Change the handle height to work the chest, side shoulders and triceps in sequence.',
   'D2.press.3.10 C1.upFly.2.12 C1.lateralCable.2.12 C1.pushdown.2.12'],
   ['Pull A · Rows','Start with a supported row. Follow with a pulldown, then use the low row for a wider elbow path to finish the back work.',
   'D2.dbr.3.10 L1.lat.3.10 W1.rear.2.12 D1.alt.2.10'],
   ['Legs A · Squat','Begin with the squat. Use a moderate hinge for the back of the thighs and finish the lower-body work with straight-knee calf raises.',
   'R1.squat.3.8 D1.rdl.3.10 D1.calf.3.15 M1.reverse.2.10'],
   ['Push B · Shoulders','Train the overhead press first. Follow it with a lateral raise while you have the dumbbells, then use a supported chest press and a light triceps exercise.',
   'D1.ohp.3.8 D1.lateral.2.12 P1.machine.3.10 C1.pushdown.2.12'],
   ['Pull B · Lats','Begin with a vertical pull. Use the cable row for a horizontal pull, then practise shoulder control and finish with a neutral grip curl.',
   'L1.lat.3.10 W1.row.3.10 C1.face.2.12 D1.hammer.2.10'],
   ['Legs B · Hinge','Train the hinge first. Follow it with the seated leg press, then return to hip extension on the mat and finish with bent-knee calf raises.',
   'D1.rdl.3.8 B1.leg.3.10 M1.bridge.2.12 D2.seatedCalf.3.15']
 ]}
];
// Alternative sessions. A collection is a menu, never a weekly prescription.
const collections=[
 {name:'Back',art:'L1',sessions:[
 ['Lat focus','growth','Lead with a vertical pull, then bring one elbow toward your hip at a time. Finish with a straight-arm arc so elbow flexion plays a smaller role.','L1.lat.3.10 C1.high.2.10 C1.straight.2.12'],
 ['Mid-back strength','strength','Start with a stable, braced row. Follow with a supported one-arm row, then finish lighter with the elbows out. Pause briefly at the ribs.','W1.row.3.6 D2.dbr.2.8 W1.rear.2.12'],
 ['Upper back & rear delts','growth','Widen the row path, then open the arms with nearly straight elbows. Finish with a light rope pull and let the hands travel apart.','W1.rear.3.10 C1.reverseFly.2.12 C1.face.2.12'],
 ['Vertical pull strength','strength','Practise the pulldown with a repeatable grip. Take enough rest to keep the torso quiet. Finish with single-arm work and a lighter row.','L1.lat.3.6 C1.high.2.8 C1.singleRow.2.10'],
 ['One cable station','growth','Move the cable from high to chest height. Use the same handle for both rows and keep the ribs still. Finish with the rope if fitted.','C1.high.3.10 C1.singleRow.3.10 C1.face.2.12'],
 ['Dumbbells & bench','growth','Use the bench for support on both rows. Change from a tucked elbow to a wider path, then stand for shrugs.','D2.dbr.3.10 D2.wideDB.2.12 D1.shrug.2.12'],
 ['Traps & shoulder blades','growth','Start with a vertical shrug. Next, move the shoulder blades toward one another in a seated row. Finish with controlled outward rotation.','D1.shrug.3.12 W1.row.2.10 C1.face.2.12'],
 ['Hinge & row','strength','Practise a hip hinge while fresh. Switch to a supported bench row so holding the trunk in a hinge does not limit the pull.','D1.rdl.3.6 D2.dbr.3.8 L1.lat.2.8'],
 ['Two pulls, short session','strength','Use the seated row first, then the pulldown. Keep each return smooth and leave a couple of clean reps in reserve.','W1.row.2.6 L1.lat.2.8'],
 ['Lats & elbow flexors','growth','Keep arm work last. Use a straight-arm cable arc after pulldowns, then turn the palm upward through the curl.','L1.lat.3.10 C1.straight.2.12 D1.alt.2.10']
 ]},
 {name:'Chest',art:'P1',sessions:[
 ['Flat press strength','strength','Use fresh sets on the flat bench and keep both weights level. Follow with a lighter cable fly to work the inward sweep.','D2.press.3.6 C1.midFly.2.12'],
 ['Upper chest emphasis','growth','Begin with a stable press and follow it with an upward cable arc. Finish with a small reach at the end of a light punch.','P1.machine.3.10 C1.upFly.3.12 C1.jab.2.10'],
 ['Lower chest emphasis','growth','Start on the bench. Set the pulleys higher for the second movement and bring the hands toward the lower chest. Finish with controlled floor reps.','D2.press.3.10 C1.downFly.2.12 M1.pushup.2.8'],
 ['Cable angles','growth','Press from chest height first. Use a lighter load for the two fly paths and keep a gentle bend in the elbows.','C1.cablePress.3.10 C1.upFly.2.12 C1.downFly.2.12'],
 ['Neutral grip & triceps','strength','Use palms-facing presses with a consistent depth. Follow with elbow extensions and keep those weights light and clear of your face.','D2.neutral.3.6 D2.extend.2.10'],
 ['Single-arm control','growth','Press one side at a time while keeping your hips square. Match both sides before changing to a two-arm fly. Finish with the shoulder blade reach.','C1.singlePress.3.10 C1.midFly.2.12 C1.jab.2.12'],
 ['Machine press strength','strength','Set the seat once and record the position. Practise smooth pressing before switching to a lighter single-arm press to challenge trunk control.','P1.machine.3.6 C2.singlePress.2.10 C2.pushdown.2.10'],
 ['Bench only','growth','Use ordinary presses first. Change to lighter, matching flat-sided weights and maintain gentle inward pressure during the squeeze press.','D2.press.3.10 D2.squeeze.2.12'],
 ['Push-up practice','strength','Use the floor with no equipment. Start with full push-ups and finish from the knees to shorten the lever. Leave a few clean reps in reserve.','M1.pushup.2.6 M1.kneeling.2.8'],
 ['Chest & back balance','growth','Pair a two-arm press with a row for each side. Finish with a horizontal fly and a light reverse fly at the same cable station.','D2.press.3.10 D2.dbr.3.10 C1.midFly.2.12 C1.reverseFly.2.12']
 ]},
 {name:'Full body',art:'R1',sessions:[
 ['Dumbbell rack only','growth','Keep one area and change the load to suit each lift. Finish the standing row before the hinge so your trunk is fresh for the pull.','D1.dbs.3.10 D1.ohp.2.10 D1.rowDB.2.10 D1.rdl.2.10'],
 ['Machine circuit','growth','Use supported stations for the main lifts. Record seat settings before moving on and finish with a controlled pelvic curl.','B1.leg.3.10 P1.machine.3.10 W1.row.3.10 M1.reverse.2.10'],
 ['Squat & vertical pull','strength','Use the rack first and then work down from overhead. Keep the press and anti-rotation finish controlled as fatigue builds.','R1.squat.3.5 L1.lat.3.6 D2.neutral.2.8 C1.pallof.2.8'],
 ['Hinge & horizontal push','strength','Hinge first. Alternate the demand on your legs and upper body, then finish with a supported row.','D1.rdl.3.6 P1.machine.3.6 D1.lunge.2.8 W1.row.2.8'],
 ['One side at a time','growth','Work both sides before moving on. Start each exercise with the less confident side and match its range and reps.','D1.lunge.2.10 C1.singlePress.2.10 C1.singleRow.2.10 C1.pallof.2.8'],
 ['Cable & floor','growth','Start on the floor with a bridge. Move to one cable station for a standing press, high row and anti-rotation hold on each rep.','M1.bridge.3.12 C1.cablePress.3.10 C1.high.3.10 C1.pallof.2.10'],
 ['Three lifts, short session','strength','Cover a squat, press and row with two sets each. Keep the transitions simple by using one bench for both upper-body exercises.','D1.dbs.2.8 D2.press.2.8 D2.dbr.2.8'],
 ['Lateral movement','growth','Change direction with a side lunge. Use a braced press and pull, then make the last few side steps small and deliberate.','D1.lateralLunge.2.8 P1.machine.3.10 W1.row.3.10 U1.band.2.10'],
 ['Overhead strength','strength','Practise the overhead press before leg work. Return to a vertical pull and finish with a low-load hip extension.','D1.ohp.3.6 B1.leg.3.8 L1.lat.3.8 M1.bridge.2.10'],
 ['Back-led full body','growth','Prioritize the bench-supported pull before pressing at the same bench. Finish with a squat and a lighter straight-arm lat movement.','D2.dbr.3.10 D2.press.2.10 D1.dbs.3.10 C1.straight.2.12']
 ]}
];
for(const group of collections){
 group.sessions=group.sessions.map(([name,goal,overview,recipe])=>({name,goal,overview,recipe}));
}

const catalog=programs.concat(collections);
for(const group of catalog){
 group.sessions=group.sessions.map(raw=>{
  const [name,overview,recipe]=Array.isArray(raw)?raw:[raw.name,raw.overview,raw.recipe];
  const goal=raw.goal||(group.goal==='Strength'?'strength':'growth');
  const items=recipe.split(' ').map(spec=>{
   const [id,ex,sets,reps]=spec.split('.');
   return {id,ex,sets:+sets,reps:+reps};
  });
  return {name,overview,goal,items};
 });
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
function matchGoal(state,session){
 const chosen=catalog.flatMap(p=>p.sessions).find(x=>x.name===session.name&&JSON.stringify(x.items)===JSON.stringify(session.items));
 if(chosen)state.goal=chosen.goal;
}
function saveSession(state,session){
 if(state.started)return false;
 const plan={name:session.name,items:structuredClone(session.items)};
 const same=state.plans.findIndex(p=>p.name===plan.name&&JSON.stringify(p.items)===JSON.stringify(plan.items));
 if(same<0)state.plans.push(plan);
 matchGoal(state,session);
 state.selected=same<0?state.plans.length-1:same;
 state.items=structuredClone(plan.items);
 return true;
}
function programCards(){
 return `<div class="programs">${programs.map((p,i)=>btn(thumb(i?'C1':'R1')+`<span class="grow"><small>${p.goal}</small><strong>${p.name}</strong><small>${p.sessions.length} sessions · Preview plan</small></span>`+icon('right'),'program:'+i,'action')).join('')}</div>`;
}
function muscleResults(query){
 const groups=new Map();
 muscles.forEach((m,i)=>{
  if(![m.name,m.region,...m.moves.map(ex=>exercises[ex][0])].join(' ').toLowerCase().includes(query.trim().toLowerCase()))return;
  if(!groups.has(m.region))groups.set(m.region,[]);
  groups.get(m.region).push(btn(`<span class="grow">${m.name}<small>${exercises[m.moves[0]][0]}</small></span>`+icon('right'),'muscle:'+i,'action muscleRow'));
 });
 return [...groups].map(([heading,items])=>`<section class="panel"><h2>${heading}</h2>${items.join('')}</section>`).join('')||'<p>No match. Try “arms”, “row” or “glutes”.</p>';
}
function relatedGuide(ex){
 const k=muscles.findIndex(m=>m.moves[0]===ex);
 const i=k<0?muscles.findIndex(m=>m.moves.includes(ex)):k;
 return i<0?'':btn(icon('book')+muscles[i].name+' guide'+icon('right'),'muscle:'+i,'outline');
}
function programView(k){
 const p=programs[k];
 const missing=p.sessions.filter(x=>!hasSession(s,x)).length;
 dialog(p.name,`<strong>${p.goal} · Training schedule</strong><p>${p.schedule}</p>
 <div>${p.sessions.map((session,i)=>btn(thumb(session.items[0].id)+`<span class="grow">${session.name}<small>${session.items.length} exercises · ${session.items.reduce((a,x)=>a+x.sets,0)} sets</small></span>`+icon('right'),'session:'+k+':'+i,'action guideMove')).join('')}</div>
 ${missing?btn(icon('plus')+(missing===p.sessions.length?'Save all sessions':'Save '+amount(missing,'remaining session')),'saveProgram:'+k,'primary'):'<p class="soft" role="status">All sessions saved to Plans on this device.</p>'}
 <div><h3>How the plan works</h3><p>${p.description}</p></div>
 ${btn('Strength or size?','principles','outline')}`);
}
function sessionView(k,j){
 const x=catalog[k].sessions[j];
 const dirty=JSON.stringify(s.items)!==JSON.stringify(s.plans[s.selected].items);
 dialog(x.name,`<div class="soft"><small>${goalName(x.goal)} · ${x.items.reduce((sum,it)=>sum+it.sets,0)} sets</small><h3>Session focus</h3><p>${x.overview}</p></div>
 <div><h3>Exercise order</h3><small>Editable targets · Sets × reps</small>
 ${x.items.map(it=>`<div class="line guideMove">${thumb(it.id)}<span class="grow">${itemName(it)}<small>${stations[it.id][0]}</small></span><strong>${it.sets} × ${it.reps}${side.has(it.ex)?'<small>per side</small>':''}</strong></div>`).join('')}</div>
 <small>Warm up first. Adjust targets to your experience. Leave a couple of good reps in reserve and rest as needed. Station positions are illustrative.</small>
 ${s.started?'<p>Finish your active workout before selecting a session.</p>'+btn('Resume workout','tab:0','primary'):(dirty?'<p>Selecting this session replaces today’s unsaved changes. Your saved plans and history stay intact.</p>':'')+btn(hasSession(s,x)?'Use saved session':'Save and use session','useSession:'+k+':'+j,'primary')}
 ${btn('Back to '+catalog[k].name,k<programs.length?'program:'+k:'returnCollection:'+(k-programs.length),'outline')}`);
}

function goalName(goal){
 return goal==='strength'?'Strength':'Muscle growth';
}
function goalSelector(i=''){
 return `<div class="group goal" role="group" aria-label="Training goal">${['strength','growth'].map(g=>`<button type="button" data-act="goal:${g}:${i}" class="${s.goal===g?'chosen':''}" aria-pressed="${s.goal===g}">${goalName(g)}</button>`).join('')}</div>`;
}
function startingTarget(ex,goal){
 if(['squat','leg','machine','press','rdl','ohp','dbs','lat','row','dbr'].includes(ex)){
  return goal==='strength'?{sets:3,reps:6}:{sets:3,reps:10};
 }
 return {...(targets[ex]||{sets:2,reps:10})};
}
function memberCue(state,id,ex){
 const planned=state.items.find(it=>it.id===id&&it.ex===ex);
 const {sets,reps}=planned||startingTarget(ex,state.goal);
 const sessions=state.history.map(h=>h.logs.filter(l=>l.id===id&&l.ex===ex)).filter(logs=>logs.length);
 const prior=sessions[0]||[];
 const target=`${sets} × ${reps}${side.has(ex)?' per side':''}`;
 const label=planned?'Today’s target':goalName(state.goal)+' · Starting point';
 let cue='Start with a comfortable effort. Leave room for a couple of smooth reps on the final set.';
 if(prior.length){
  const met=logs=>logs.length===sets&&logs.every(l=>l.index===logs[0].index&&l.reps>=reps);
  const comparable=sessions.slice(0,2).every(logs=>logs.every(l=>l.unit===prior[0].unit&&l.load===prior[0].load));
  if(prior.length!==sets||prior.some(l=>l.index!==prior[0].index))cue='Your last visit had a different set pattern. Treat this target as a fresh starting point.';
  else if(!met(prior))cue='Some sets fell short of this rep target last time. Choose a manageable effort and aim for consistent reps before adding resistance.';
  else if(unloaded.has(ex))cue='You reached this rep target last time. Repeat it with a brief pause and a controlled return.';
  else if(prior[0].load>0&&sessions.length>=2&&sessions.slice(0,2).every(met)&&comparable)cue='You reached this target twice at the same load. If both visits felt controlled and you had reps to spare, consider the smallest increase.';
  else cue='You reached this rep target last time. Repeat it with the same range and smooth technique before increasing resistance.';
 }
 return {label,target,cue,prior};
}
function coaching(id,ex){
 const {label,target,cue,prior}=memberCue(s,id,ex);
 return `<div class="soft"><small>${label}</small><h3>${target}</h3><p>${cue}</p>${prior.length?`<small>Last time here · ${prior.map(logged).join(' · ')}</small>`:''}</div>`;
}
function principles(){
 dialog('Strength or size?',`<div class="soft"><h3>Strength</h3><p>Practise the lift you want to improve near the start of your session. The full-body plan uses shorter sets on the main lifts. Rest until you can repeat the same technique.</p></div>
 <div class="soft"><h3>Muscle growth</h3><p>Choose a movement you can control through a comfortable range. The split uses longer sets and changes the angle or exercise across visits. Let the final reps feel challenging while keeping the movement smooth.</p></div>
 <div><h3>How to progress</h3><p>Keep the setup consistent. Record your reps and load after each set. When you can repeat your target with a couple of good reps left, consider the smallest increase. If the jump feels too large, keep the load steady.</p></div>
 <small>Your goal changes tips and starting targets for new exercises. Your current workout, saved plans and history stay intact. Stop for pain and ask staff for help with unfamiliar equipment.</small>
 ${btn('Explore plans','tab:1','primary')}`);
}
function muscleGuide(){
 return `<div class="summary"><div><h1>Muscle guide</h1><p class="details">Choose a goal for training tips and starting targets.</p></div></div>
 <div class="guideTools">${goalSelector()}<input id="findMuscle" type="search" aria-label="Find a muscle or exercise" placeholder="Find a muscle or exercise"></div>
 ${btn(icon('book')+'Strength or size?'+icon('right'),'principles','goalHelp')}
 <div id="library">${muscleResults('')}</div>`;
}
function libraryDetail(i){
 const m=muscles[i];
 const rows=m.moves.map(ex=>{
  const id=s.items.find(it=>it.ex===ex)?.id||defaults.find(key=>stations[key][2].includes(ex));
  const planned=s.items.some(it=>it.ex===ex);
  const recent=s.history.flatMap(h=>h.logs).filter(l=>l.ex===ex&&l.time>Date.now()-604800000).length;
  return btn(thumb(id)+`<span class="grow">${exercises[ex][0]}<small>${stations[id][0]}${planned?' · In workout':''}${recent?' · '+amount(recent,'set')+' in 7 days':''}</small></span>`+icon('right'),'station:'+id+':'+ex,'action guideMove');
 }).join('');
 dialog(m.name,`<div><h3>How it works</h3><p>${m.why}</p></div>
 ${goalSelector(i)}<div class="soft"><h3>${goalName(s.goal)}</h3><p>${m[s.goal]}</p></div>
 <div><h3>Try at Cloverdale</h3><small>Check equipment and attachments on site.</small>${rows}</div>
 ${focusedLinks(m)}
 ${btn('All muscle guides','tab:2','outline')}`);
}
// Guided movement practice is separate from load-based training and personal records.
const drills={
 swing:['Supported pendulum','2 small swings each way','Support yourself with one hand on a steady counter and lean forward. Let the other arm hang loose. Shift your weight gently so the arm swings forward and back, then side to side.','Keep the swings small. Let your body shift move the arm.'],
 set:['Shoulder blade setting','3 gentle reps','Lie face down on a firm mat with your forehead supported and arms by your sides. Gently draw your shoulder blades slightly together and down. Breathe, relax and reset.','Keep your neck relaxed. Avoid squeezing hard or lifting your chest.'],
 out:['Outward rotation','3 slow reps per cleared side','Use a very light band on a secure elbow-height anchor. Stand side-on with the working arm farther from the anchor. Bend the elbow to a right angle by your ribs. Turn your forearm outward a short way, then slowly return.','Keep the upper arm still. Avoid twisting your trunk.'],
 inward:['Inward rotation','3 slow reps per cleared side','Stand with the working side near a secure elbow-height band anchor. Keep the bent elbow beside your ribs. Guide the hand toward your abdomen and slowly release.','Stay within the rotation range your clinician allows. Keep the wrist straight.'],
 row:['Light band row','3 slow reps per cleared side','Face a secure band anchor at elbow height. With light tension, draw the elbow toward your side and let the shoulder blade move back. Return slowly.','Keep your neck long. Stop the elbow at your side without forcing it behind you.'],
 shell:['Side-lying clamshell','3 slow reps per cleared side','Lie on your side with hips and knees bent, feet stacked. Keep your heels touching as you open the upper knee a little. Lower with control.','Keep your pelvis still. Skip this position if lying on your side hurts.'],
 abduction:['Side-lying leg lift','3 slow reps per cleared side','Support your head and bend the lower knee. With the upper leg straight and in line with your trunk, lift it a small distance. Lower slowly.','Keep toes forward and hips stacked. Avoid rolling back to lift higher.'],
 adduction:['Inner thigh lift','3 slow reps per cleared side','Lie on the working side, lower leg straight. Bend the top knee and rest that foot in front of the lower leg. Lift the lower leg a few centimetres and return.','Only cross the leg if that position is cleared and comfortable. Keep your pelvis steady.'],
 bridge:['Low bridge','3 slow reps','Lie on your back with knees bent and both feet flat. Gently tighten your abdomen and buttocks. Lift the pelvis a little, pause and lower smoothly.','Keep pressure even across your feet. Stop before your back arches.'],
 brace:['Abdominal brace','3 relaxed breaths','Lie on your back with feet flat and knees bent. Gently firm your abdomen while keeping your ribs quiet. Take a normal breath, release and repeat.','Keep breathing freely throughout.'],
 extension:['Bent-knee hip extension','3 slow reps per cleared side','Lie face down with a thin pillow beneath your hips. Bend one knee to roughly a right angle. Lift the thigh slightly, then lower it slowly.','Keep the front of your pelvis supported and avoid twisting or arching.'],
 knee:['Seated knee extension','3 slow reps per cleared side','Sit upright on a stable chair. Gently tighten the front of your thigh and straighten one knee within a comfortable range. Lower the foot slowly.','Keep the back of your thigh supported. Avoid kicking or forcing a straight knee.'],
 raise:['Straight-leg raise','3 slow reps per cleared side','Lie on your back with one knee bent and the working leg straight. Tighten the front of the thigh, raise the straight leg a short way, then lower it.','Stop if you cannot keep the working knee straight or your back comfortable.'],
 ankle:['Seated ankle movement','3 slow cycles per cleared side','Sit securely with the foot free to move. Gently point the toes away and draw them back toward you through an easy range.','Let the ankle move without swinging your knee.'],
 calf:['Supported heel raise','3 slow reps on both feet','Only if cleared for full weight bearing, stand on level ground holding a steady counter. Lift both heels a little together and lower slowly.','Keep your weight evenly shared and your ankles upright. Avoid bouncing.']
};
const recoveryPlans=[
 ['Shoulders','Gentle shoulder motion','Shoulder joint and shoulder blade','Counter and mat','swing set'],
 ['Shoulders','Rotator cuff · outward','Infraspinatus and teres minor','Counter and light band','swing out'],
 ['Shoulders','Rotator cuff · inward','Subscapularis','Counter and light band','swing inward'],
 ['Shoulders','Shoulder blade control','Middle trapezius and rhomboids','Mat and light band','set row'],
 ['Hips','Outer hip stability','Gluteus medius and minimus','Mat','shell abduction'],
 ['Hips','Hip extension','Gluteus maximus','Mat and pillow','bridge extension'],
 ['Hips','Inner thigh control','Hip adductors and trunk','Mat','brace adduction'],
 ['Hips','Pelvic control','Abdominals and glutes','Mat','brace bridge shell'],
 ['Knees','Knee extension','Quadriceps','Stable chair and mat','knee raise'],
 ['Ankles','Ankle motion & calf control','Ankle flexors and calf muscles','Stable chair and counter','ankle calf']
].map(([region,name,focus,equipment,list])=>({region,name,focus,equipment,steps:list.split(' ')}));
const regions=[...new Set(recoveryPlans.map(r=>r.region))];
const precautions='Use only pain-free movements. Stop for pain, catching, tingling, new weakness or worsening symptoms. If you feel worse later or the next morning, pause and get advice before repeating.';
const urgent='Seek urgent care for sudden severe pain, a hot or swollen joint, fever with joint pain, or inability to move your arm. Seek emergency care for a deformed limb, new numbness after injury, severe hip pain after a fall or inability to bear weight.';
function completeRecovery(state,id,when=Date.now()){
 if(!Number.isInteger(id)||!recoveryPlans[id]||state.started)return false;
 state.recovery.unshift({name:recoveryPlans[id].name,time:when});
 return true;
}

if(typeof icons!=='undefined')icons.recovery='M3 12h4l3-8 4 16 3-8h4';
let filterKey='all',queryText='';
function focusedCards(){
 return `<section class="discover"><h2>Targeted workouts</h2>
 <div class="focusCards">${collections.map((p,i)=>btn(thumb(p.art)+`<span class="grow"><strong>${p.name}</strong><small>${p.sessions.length} workouts</small></span>`+icon('right'),'collection:'+i,'action')).join('')}</div>
 ${btn(icon('recovery')+'<span class="grow"><strong>Recovery</strong><small>Shoulders, hips, knees and ankles</small></span>'+icon('right'),'recovery:0','action recoveryCard')}
 </section><h2 class="saved">Training programs</h2>`;
}
function collectionRows(index,filter='all',text=''){
 const p=collections[index];
 const term=text.toLowerCase().trim();
 return p.sessions.map((x,j)=>{
  const n=x.items.reduce((v,it)=>v+it.sets,0);
  const matches=[x.name,...x.items.flatMap(it=>[itemName(it),stations[it.id][0]])].join(' ').toLowerCase().includes(term);
  if(!matches||!(filter==='all'||filter===x.goal||(filter==='short'&&n<=6)))return '';
  return btn(thumb(x.items[0].id)+`<span class="grow">${x.name}<small>${goalName(x.goal)} · ${n} sets${hasSession(s,x)?' · Saved':''}</small></span>`+icon('right'),'session:'+(index+programs.length)+':'+j,'action guideMove');
 }).join('')||'<p>No matches. Try another exercise or clear the filter.</p>';
}
function collectionView(index){
 const p=collections[index];
 dialog(p.name+' workouts',`<p>Choose one session for your next visit. Each has a different focus.</p>
 <input id="workoutQuery" type="search" aria-label="Search workouts" placeholder="Search by exercise or equipment">
 <div class="group filters" role="group" aria-label="Workout type">${[['all','All'],['strength','Strength'],['growth','Growth'],['short','≤ 6 sets']].map(([key,label])=>`<button type="button" aria-pressed="${filterKey===key}" class="${filterKey===key?'chosen':''}" data-act="filter:${index}:${key}">${label}</button>`).join('')}</div>
 <div id="sessionList"></div>`);
 const field=$('workoutQuery');
 field.value=queryText;
 field.oninput=()=>{queryText=field.value;$('sessionList').innerHTML=collectionRows(index,filterKey,queryText);};
 field.oninput();
}
function recoveryView(k){
 const region=regions[k];
 dialog('Recovery',`<p>Gentle movement practice for adults. Choose one focus and check each movement before starting.</p>
 <div class="group filters" role="group" aria-label="Body area">${regions.map((name,j)=>`<button type="button" aria-pressed="${j===k}" class="${j===k?'chosen':''}" data-act="recovery:${j}">${name}</button>`).join('')}</div>
 <div>${recoveryPlans.map((r,i)=>r.region!==region?'':btn(`<span class="grow">${r.name}<small>${r.focus}</small><small>${r.steps.length} movements · ${r.equipment}</small></span>`+icon('right'),'recoverPlan:'+i,'action guideMove')).join('')}</div>
 <small>These sessions are separate from lifting. There are no weight targets or automatic increases.</small>`);
}
function recoveryPreview(i){
 const r=recoveryPlans[i];
 dialog(r.name,`<div class="soft"><small>${r.region} · ${r.focus}</small><h3>Before you start</h3><p>For general conditioning or movements already cleared by your physiotherapist. If you have pain, an injury, recent surgery or movement restrictions, get individual clearance first. Follow your clinician’s dose and limits.</p></div>
 <p>${precautions}</p><p class="safety">${urgent}</p>
 <div><h3>${r.equipment}</h3><p>Warm up gently for 5–10 minutes if comfortable. Start with one easy round. Rest as needed.${r.equipment.includes('band')?' Use an intact, very light band on a secure exercise anchor. Check the attachment before use.':''}</p></div>
 <div>${r.steps.map((key,n)=>`<details class="drill"><summary>${n+1}. ${drills[key][0]}</summary><strong>${drills[key][1]}</strong><p>${drills[key][2]}</p><p>${drills[key][3]}</p></details>`).join('')}</div>
 ${s.started?'<p>Finish your workout before starting a recovery session.</p>'+btn('Resume workout','tab:0','primary'):btn('Start guided session','recoverStep:'+i+':0','primary')}
 ${btn('Back to '+r.region.toLowerCase(),'recovery:'+regions.indexOf(r.region),'outline')}`);
}
function recoveryStep(i,n){
 const r=recoveryPlans[i];
 if(s.started||!r?.steps[n])return;
 const [name,dose,form,cue]=drills[r.steps[n]];
 dialog(r.name,`<small>Movement ${n+1} of ${r.steps.length} · ${r.focus}</small>
 <progress value="${n+1}" max="${r.steps.length}" aria-label="Current movement"></progress>
 <div><h2>${name}</h2><p>${dose}</p></div><p>${form}</p>
 <div class="soft"><h3>Form check</h3><p>${cue}</p></div><p class="safety">Stop right away for pain or worsening symptoms. Use only the range and dose cleared for you.</p>
 ${n+1===r.steps.length?btn('Finish and log recovery','recoverFinish:'+i,'primary'):btn('Next movement','recoverStep:'+i+':'+(n+1),'primary')}
 ${btn('Stop session','recoverStop','outline')}${n?btn('Previous movement','recoverStep:'+i+':'+(n-1),'tiny'):''}`);
}
function recoveryHistory(){
 if(!s.recovery.length)return '';
 return `<section class="panel recoveryHistory"><h2>Recovery history</h2><p>${amount(s.recovery.length,'guided session')} · Separate from lifting sets</p>${s.recovery.slice(0,5).map(x=>`<div class="line guideMove"><strong>${esc(x.name)}</strong><small>${date(x.time)}</small></div>`).join('')}</section>`;
}
function focusedLinks(m){
 const n=collections.findIndex(p=>p.name===m.region);
 const k=regions.indexOf(m.region==='Legs'?(m.name==='Calves'?'Ankles':m.name==='Quads'?'Knees':'Hips'):m.region);
 return (n>=0?btn('Explore '+m.region.toLowerCase()+' workouts','collection:'+n,'outline'):'')+(k>=0?btn('Recovery · '+regions[k],'recovery:'+k,'outline'):'');
}

