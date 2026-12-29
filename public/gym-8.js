'use strict';
const $=id=>document.getElementById(id);
const sheet=$('sheet'), app=$('app'), storeKey='optiyou.training.v1';
const native=window.webkit?.messageHandlers?.gym;
let s=fresh(),tab=0,level=0,focus=0,editor,chartKey='',noticeTimer,volatile=false;
try {s=restoreTraining(JSON.parse(localStorage.getItem(storeKey)));}catch{volatile=true;}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(s));}catch{volatile=true;}}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const city='https://www.surrey.ca/parks-recreation/recreation-facilities/cloverdale-recreation-centre';
const btn=(text,action,cls='',label='')=>`<button type="button" class="${cls}" data-act="${action}" ${label?'aria-label="'+esc(label)+'"':''}>${text}</button>`;
const link=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const count=i=>s.logs.filter(l=>l.index===i).length;
const total=()=>s.items.reduce((a,b)=>a+b.sets,0);
const levelOf=id=>Math.floor(s.slots.indexOf(id)/12);
const thumb=id=>`<span class="thumb">${product(id)}</span>`;
const itemName=a=>exercises[a.ex][0];
const date=t=>new Date(t).toLocaleDateString('en-CA',{month:'short',day:'numeric'});
const amount=(n,label)=>n+' '+label+(n===1?'':'s');
const logged=l=>l?((l.load===0&&unloaded.has(l.ex)?(l.ex==='band'?'Band':'Bodyweight'):l.load+' '+l.unit+(hand.has(l.ex)?' each':''))+' × '+l.reps+(side.has(l.ex)?' per side':'')):'No previous set';
const last=(id,ex)=>s.history.find(h=>h.logs.some(l=>l.id===id&&l.ex===ex))?.logs.filter(l=>l.id===id&&l.ex===ex)||[];
function notice(t){
 clearTimeout(noticeTimer);$('notice').textContent=t;$('notice').hidden=false;
 noticeTimer=setTimeout(()=>$('notice').hidden=true,3200);
}
function dialog(title,body){
 sheet.innerHTML=`<div class="line"><h2 id="title">${esc(title)}</h2>${btn(icon('close'),'close','','Close')}</div><div class="stack">${body}</div>`;
 if(!sheet.open)sheet.showModal();else sheet.querySelector('button')?.focus({preventScroll:true});sheet.scrollTop=0;
}
function focusItem(i){focus=i;level=levelOf(s.items[i].id);}
function next(i){
 const ids=s.items.map((_,k)=>(i+1+k)%s.items.length).filter(k=>count(k)<s.items[k].sets);
 const j=ids[0];
 if(j!==undefined)focusItem(j);
 return j;
}
function header(){
 $('head').innerHTML=btn(mark+'OPTIYOU','tab:0','brand','Optiyou workout')+
 '<nav aria-label="Training">'+['Workout','Plans','Guide','Progress'].map((t,i)=>btn(icon(['workout','plan','book','trends'][i])+t,'tab:'+i,'tab '+(tab===i?'current':''))).join('')+'</nav>'+
 btn(icon('pin')+'Cloverdale Rec'+icon('down'),'gym','location');
}
let zoom=0,large=false;
const artwork=id=>product(id).repeat(({T1:4,E1:3,Y1:3,D1:2,D2:2})[id]||1);
function floor(){
 const drawings=[];
 const equipment=s.slots.slice(level*12,level*12+12).map((id,i)=>{
  if(!id)return '';
  const orders=s.items.flatMap((it,k)=>it.id===id?[k+1]:[]);
  const pin=orders.length?`<span class="badge"><b>${orders.length>2?(orders.includes(focus+1)?focus+1:orders[0])+'+':orders.join('·')}</b></span>`:'';
  const selected=orders.includes(focus+1);
  const art=artwork(id);
  drawings.push(`<div aria-hidden="true" class="drawing pos${level*12+i} unit-${id}">${art}</div>`);
  return btn(pin+'<span class="tag">'+stations[id][0]+'</span>','station:'+id,'station pos'+(level*12+i)+' unit-'+id+(selected?' focus':''),id+' '+stations[id][0]+(orders.length?', exercise '+orders.join(', '):''));
 }).join('');
 return `<section class="map ${large?'expanded':''}" aria-label="Gym map">
 <div class="line maphead"><h2>Floor map</h2>
 <div class="group">${[0,1].map(i=>btn('Level '+(i+1),'floor:'+i,i===level?'chosen':'')).join('')}</div>
 ${btn(icon(large?'close':'expand'),'expand','expand',large?'Close full map':'Expand map')}</div>
 <div class="viewport" id="viewport"><div class="area level${level} zoom${zoom}">${drawings.join('')}${equipment}</div></div>
 <div class="line foot">${btn(icon('info')+'Concept layout','gym','hint')}
 ${btn(icon('book')+'Equipment','gym','browse','Find equipment')}
 <div class="zoom">${btn(icon('minus'),'zoom:-1','','Zoom out')}${btn(icon('plus'),'zoom:1','','Zoom in')}</div></div></section>`;
}
function positionMap(previous){
 const el=$('viewport');
 if(!el)return;
 const controls=el.closest('.map');
 controls.querySelector('[data-act="zoom:-1"]').disabled=zoom===0;
 controls.querySelector('[data-act="zoom:1"]').disabled=zoom===3;
 controls.querySelectorAll('.group button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===level)));
 const active=el.querySelector('.focus');
 if(previous&&previous.node===active?.dataset.act&&previous.level===level&&previous.large===large){
  el.scrollLeft=previous.x*el.scrollWidth-el.clientWidth/2;
  el.scrollTop=previous.y*el.scrollHeight-el.clientHeight/2;
 }else{
  el.scrollLeft=(active?.offsetLeft??el.scrollWidth/2)-el.clientWidth/2;
  el.scrollTop=(active?.offsetTop??el.scrollHeight/2)-el.clientHeight/2;
 }
}
function centerPoint(){
 const el=$('viewport');
 if(!el)return;
 return {x:(el.scrollLeft+el.clientWidth/2)/el.scrollWidth,y:(el.scrollTop+el.clientHeight/2)/el.scrollHeight,
 node:el.querySelector('.focus')?.dataset.act,level,large};
}
function exerciseRow(it,i){
 const {id,sets,reps}=it,active=focus===i,done=count(i)===sets;
 const plan=s.plans[s.selected].items[i];
 const changed=plan&&(plan.id!==id||plan.ex!==it.ex);
 const title=`<span class="grow"><span class="name">${itemName(it)}</span>
 <span class="details">${s.started?count(i)+' / ':''}${sets} sets × ${reps}${side.has(it.ex)?' per side':' reps'}</span>
 ${active?`<span class="stationName">${stations[id][0]} · L${levelOf(id)+1}${changed?' · Today only':''}</span>`:''}</span>`;
 return `<article class="item ${active?'active':''} ${done?'done':''}">${btn('<span class="ordinal">'+(done?icon('tick'):i+1)+'</span>'+thumb(id)+title+icon(active?'up':'down'),'focus:'+i,'action')}
 ${active?`${s.started&&!done?btn('Log set '+(count(i)+1)+' of '+sets,'log:'+i,'primary full'):''}
 <div class="links">${btn('Form','station:'+id+':'+it.ex)}${!done?btn(icon('swap')+'Swap','alts:'+i,'swap'):''}${!done&&s.items.some((v,k)=>k!==i&&count(k)<v.sets)?btn('Do later','later:'+i):''}${count(i)?btn('Sets','review:'+i):''}</div>`:''}</article>`;
}

function workout(){
 const n=s.items.length,complete=s.logs.length===total();
 return `<div class="summary"><div class="grow"><h1>${esc(s.plans[s.selected].name)}</h1>
 <div class="details">${n} exercise${n===1?'':'s'} &nbsp;/&nbsp; ${s.started?s.logs.length+' of ':''}${total()} sets ${!s.started?btn(icon('edit'),'edit:'+s.selected,'','Edit routine'):''}</div></div>
 ${s.started?btn(s.logs.length?'Finish':'End workout','end','primary start'):btn(icon('play')+'Start workout','start','primary start')}</div>
 <div class="board">${floor()}<section class="panel order">
 <h2>${complete?'All sets logged':'Exercise order'}</h2>
 ${s.started?`<progress value="${s.logs.length}" max="${total()}" aria-label="Sets completed"></progress>`:''}
 ${workoutCoach()}
 <div class="timer" id="timer" hidden></div>
 ${s.items.map(exerciseRow).join('')}${!s.started&&JSON.stringify(s.items)!==JSON.stringify(s.plans[s.selected].items)?btn('Restore saved plan','restore','full tiny'):''}</section></div>`;
}

function gym(){
 dialog('Cloverdale Recreation Centre',`<p>6188 176 Street · Surrey, BC<br>${link(city,'City facility information')}</p>
 <div class="soft"><strong>Concept layout</strong><p>Floor assignments and machine positions are examples. Numbers show your exercise order. Tap equipment to see its guide and your setup notes.</p></div>
 <label>Find equipment<input type="search" id="directory" placeholder="Search by name or station code"></label>
 <div id="results"></div>`);
 function results(){
  const q=$('directory').value.trim().toLowerCase();
  $('results').innerHTML=s.slots.flatMap((id,i)=>{
   if(!id||![id,stations[id][0],...stations[id][2].map(ex=>exercises[ex][0])].some(v=>v.toLowerCase().includes(q)))return [];
   return [btn(thumb(id)+`<span class="grow">${stations[id][0]}<small>${id} · Level ${1+Math.floor(i/12)}</small></span>`+icon('right'),'station:'+id,'action directory')];
  }).join('')||'<p>No matching equipment.</p>';
 }
 $('directory').oninput=results;results();
}

function station(id,ex=stations[id][2][0]){
 const [name,,moves,listed]=stations[id],info=exercises[ex];
 dialog(name,`<div class="line equipmentHero">${thumb(id)}<div class="grow"><strong>${id} · Level ${levelOf(id)+1} draft</strong><p class="tiny">${listed?'Type listed by Surrey':'Example equipment · verify on site'}</p></div></div>
 ${moves.length>1?`<label>Movement<select id="movement">${moves.map(m=>`<option value="${m}" ${ex===m?'selected':''}>${exercises[m][0]}</option>`).join('')}</select></label>`:''}
 ${info?`<hr><h3>${info[0]}</h3><div class="cues">${['Set up','Do','Avoid'].map((label,i)=>`<div><strong>${label}</strong><p>${info[2+i]}</p></div>`).join('')}</div>
<small>Follow the machine placard. Ask staff if unsure. Stop if you feel pain.</small>
 ${coaching(id,ex)}
 ${s.items.some(it=>it.id===id&&it.ex===ex)?btn('Show in workout','go:'+s.items.findIndex(it=>it.id===id&&it.ex===ex),'primary'):!s.started?btn('Add to today’s workout','add:'+id+':'+ex,'primary'):''}`:'<p>Inventory only. Exercise guidance for this equipment is pending a site check.</p>'}
 ${info?relatedGuide(ex):''}
 <label>My setup notes<textarea id="notes" rows="2" maxlength="400" placeholder="Seat height, grip or setup cues">${esc(s.notes[id])}</textarea></label>
 ${btn('Save my notes','notes:'+id,'primary')}`);
 if($('movement'))$('movement').onchange=e=>{
  const draft=$('notes').value;station(id,e.target.value);$('notes').value=draft;
 };
}
function choices(i){
 const it=s.items[i],options=alternatives(s,i);
 dialog('Swap exercise',`<div class="line">${thumb(it.id)}<div class="grow"><h3>${itemName(it)}</h3><p>${stations[it.id][0]} · ${it.sets-count(i)} sets left</p></div></div>
 <p>For this workout only. Your plan and logged sets stay intact. Check the load on the new equipment.</p>
 ${options.map(a=>`<section class="alternative"><div class="line">${thumb(a.id)}<div class="grow">
 <small>${a.same?'Same exercise':exercises[a.ex][1]+' variation'}</small>
 <h3>${itemName(a)}</h3><p>${stations[a.id][0]} · L${levelOf(a.id)+1}</p></div></div>
 ${btn('Use '+stations[a.id][0],'swap:'+i+':'+a.id+':'+a.ex,'outline full')}</section>`).join('')||'<p>No matching variation in this plan’s exercise library.</p>'}
 ${s.items.some((v,k)=>k!==i&&count(k)<v.sets)?btn('Do another exercise first','later:'+i,'primary'):''}`);
}

function logSet(i){
 const it=s.items[i],previous=last(it.id,it.ex),prior=previous.at(-1);
 const options={index:i,sets:it.sets,id:it.id,ex:it.ex,name:itemName(it),number:count(i)+1,target:it.reps,unit:s.unit,unloaded:unloaded.has(it.ex),previous:logged([...s.logs].reverse().find(l=>l.index===i&&l.id===it.id&&l.ex===it.ex)||prior),perHand:hand.has(it.ex),perSide:side.has(it.ex)};
 if(native){native.postMessage({kind:'log',...options});return;}
 dialog(itemName(it),`<div class="line">${thumb(it.id)}<div class="grow"><strong>${stations[it.id][0]}</strong><p>Set ${options.number} of ${it.sets} · Target ${it.reps} reps</p></div></div><p class="soft">Last set here · ${options.previous}</p>
 <form id="setForm" class="stack"><div class="fields"><label>${options.unloaded?'Added weight':options.perHand?'Load per hand':'Total load'}<input type="number" inputmode="decimal" required min="0" max="3000" step="any" name="load" ${options.unloaded?'value="0"':''}></label><label>Units<select name="unit"><option>${s.unit}</option><option>${s.unit==='kg'?'lb':'kg'}</option></select></label></div>
 <label>Reps ${side.has(it.ex)?'per side':''}<input type="number" inputmode="numeric" name="reps" value="${it.reps}" min="1" max="999" required></label><button class="primary">Save set</button></form>`);
 $('setForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);commitSet(options,+f.get('load'),+f.get('reps'),f.get('unit'));};
}
function revealExercise(force=false){
 if((!s.started&&!force)||tab!==0||large)return;
 const target=document.querySelector('.item.active');
 if(!target)return;
 const bounds=target.getBoundingClientRect();
 if(bounds.bottom>window.innerHeight-85||bounds.top<0)target.scrollIntoView({block:'center'});
}
function commitSet(o,weight,reps,unit){
 if(s.items[o.index]?.id!==o.id||s.items[o.index].ex!==o.ex||o.number!==count(o.index)+1||!record(s,o.index,weight,reps,unit)){
  sheet.close();render();notice('Set not saved. Check the set number and values.');return false;
 }
 if(count(o.index)===s.items[o.index].sets)next(o.index);
 if(s.logs.length===total())s.rest=0;
 sheet.close();render();revealExercise();notice('Set saved · '+logged(s.logs.at(-1)));return true;
}
function timer(){
 const t=$('timer');if(!t)return;
 const left=Math.ceil((s.rest-Date.now())/1000);
 t.hidden=left<=0||s.logs.length===total();
 if(!t.hidden){if(!t.firstChild)t.innerHTML='<strong id="clock"></strong>'+btn('+30s','more')+btn('Skip','skip');$('clock').textContent='Rest '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');}
}
function review(i){
 dialog('Logged sets',s.logs.map((l,k)=>l.index===i?`<div class="line"><div>${itemName(l)} · ${l.id}<p>${logged(l)}</p></div>${btn('Undo','undo:'+k,'outline')}</div>`:'').join(''));
}
function routines(){
 return `<div class="summary"><div><h1>Plans</h1><div class="details">${s.plans.length} saved on this device</div></div>${btn(icon('plus')+'New plan','edit:-1','primary')}</div>
 ${s.started?'<p class="sessionNote">Finish your workout before changing the active plan.</p>':''}
 ${focusedCards()}${programCards()}<h2 class="saved">Saved plans</h2>
 <div class="list">${s.plans.map((p,i)=>`<section class="panel routine"><h2>${esc(p.name)}</h2>
 <p class="sub">${p.items.length} ${p.items.length===1?'exercise':'exercises'} · ${p.items.reduce((n,it)=>n+it.sets,0)} sets${i===s.selected?' · Selected':''}</p>
 ${p.items.map(it=>btn(thumb(it.id)+`<span class="grow">${itemName(it)}<small>${stations[it.id][0]}</small></span><span class="targetCount">${it.sets} × ${it.reps}${side.has(it.ex)?'<small>per side</small>':''}</span>`,'station:'+it.id+':'+it.ex,'action planrow','Guide for '+itemName(it))).join('')}
 <div class="line planButtons">${s.started&&i===s.selected?btn('Resume workout','tab:0','primary full'):btn('Edit','edit:'+i,'outline full')}${s.started?'':btn('Use plan','select:'+i,'primary full')}</div></section>`).join('')}</div>`;
}

function edit(){
 const movements=defaults.flatMap(id=>stations[id][2].map(ex=>({id,ex})));
 dialog(editor.index<0?'New plan':'Edit plan',`<label>Plan name<input id="planName" maxlength="42" value="${esc(editor.name)}"></label>
 ${editor.items.map((it,i)=>`<div class="soft stack"><div class="line editLine">${thumb(it.id)}<strong class="grow">Exercise ${i+1}</strong><div>${i?btn(icon('up'),'raise:'+i,'','Move up'):''}${btn('Remove','remove:'+i,'tiny')}</div></div>
 <label>Station and movement<select data-key="station" data-i="${i}">${movements.map(a=>`<option value="${a.id}:${a.ex}" ${a.ex===it.ex&&a.id===it.id?'selected':''}>${itemName(a)} · ${stations[a.id][0]}</option>`).join('')}</select></label>
 <div class="fields">${['sets','reps'].map(k=>`<label>${k==='sets'?'Sets':'Reps'}<input type="number" min="1" max="${k==='sets'?20:999}" required data-key="${k}" data-i="${i}" value="${it[k]}"></label>`).join('')}</div></div>`).join('')}
 ${btn(icon('plus')+'Add exercise','append','outline')}<small>Sample targets are editable. Saving a plan replaces its unsaved session changes.</small><p id="error" role="alert"></p>${btn('Save plan','saveplan','primary')}`);
}
sheet.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='planName')editor.name=el.value;
 const {key,i}=el.dataset;
 if(key==='station'){[editor.items[i].id,editor.items[i].ex]=el.value.split(':');el.closest('.soft').querySelector('.thumb').innerHTML=product(editor.items[i].id);}
 else if(key)editor.items[i][key]=Number(el.value);
});
function progress(){
 const all=s.history.flatMap(h=>h.logs);
 const title=`<div class="summary"><div><h1>Progress</h1><p class="details">${amount(s.history.length,'workout')} · ${amount(all.length,'set')}</p></div></div>`;
 if(!all.length)return title+recoveryHistory()+`<section class="panel emptyHistory"><div class="artwork">${thumb(s.items[0].id)}</div>
 <div><h2>Your first workout</h2><p>Save a workout to see your lifts, best loads and completed sets here.</p>
 ${btn(s.started?'Resume workout':'Go to workout','tab:0','primary')}</div></section>`;
 const key=l=>l.id+':'+l.ex,keys=[...new Set(all.map(key))];
 if(!keys.includes(chartKey))chartKey=keys[0];
 const [stationID,exercise]=chartKey.split(':');
 const values=s.history.map(h=>({t:h.end,loads:h.logs.filter(l=>key(l)===chartKey).map(l=>unloaded.has(l.ex)?l.reps:l.load*(l.unit===s.unit?1:s.unit==='lb'?2.20462262:1/2.20462262))})).filter(v=>v.loads.length).map(v=>({t:v.t,max:Math.max(...v.loads)}));
 const best=Math.max(...values.map(v=>v.max)),fmt=v=>Number(v.toFixed(1));
 return title+`<div class="list"><section class="panel stack"><h2>${unloaded.has(exercise)?'Best reps per workout':'Best load per workout'}</h2>
 <div class="line chartSelect">${thumb(stationID)}<label class="grow">${stations[stationID][0]}<select id="chart" aria-label="Exercise history">${keys.map(k=>`<option value="${k}" ${chartKey===k?'selected':''}>${exercises[k.split(':')[1]][0]} · ${k.split(':')[0]}</option>`).join('')}</select></label></div>
 <div class="stats">${[['Latest',values[0].max],['Personal best',best]].map(([label,num])=>`<div><small>${label}</small><strong>${fmt(num)} <span>${unloaded.has(exercise)?'reps':s.unit}</span></strong></div>`).join('')}</div>
 <div class="chart">${values.slice(0,6).reverse().map((v,i,a)=>`<div class="bar">${fmt(v.max)}<svg height="${Math.max(2,Math.round(93*v.max/(best||1)))}"><rect width="100%" height="100%" rx="3" fill="${i===a.length-1?'#205de8':'#ccd6e9'}"/></svg>${date(v.t)}</div>`).join('')}</div>
 <small>Up to six recent workouts at this station.${hand.has(exercise)?' Load is per hand.':''}</small></section>
 <section class="panel stack"><h2>History</h2>${s.history.map((h,i)=>btn(`<span class="grow">${esc(h.name)}<small>${date(h.end)} · ${Math.max(1,Math.round((h.end-h.started)/60000))} min · ${amount(h.logs.length,'set')}</small></span>`+icon('right'),'history:'+i,'action item history')).join('')}</section></div>`+recoveryHistory();
}

function render(previous){
 save();header();app.innerHTML=(volatile?'<p>Storage unavailable. Changes may be lost when you close the app.</p>':'')+[workout,routines,muscleGuide,progress][tab]();
 positionMap(previous);atlasCard();
 if($('findMuscle'))$('findMuscle').oninput=e=>{$('library').innerHTML=muscleResults(e.target.value);};
 if($('chart'))$('chart').onchange=e=>{chartKey=e.target.value;render();};
 timer();
}
function handle(act){
 const [action,a,b,c]=act.split(':'),i=Number(a);
 switch(action){
 case 'close':sheet.close();return;
 case 'goal':{
  if(!['strength','growth'].includes(a))return;
  s.goal=a;save();
  document.querySelectorAll('.goal button').forEach(el=>{
   const selected=el.dataset.act.split(':')[1]===a;
   el.classList.toggle('chosen',selected);
   el.setAttribute('aria-pressed',String(selected));
  });
  if(b)libraryDetail(+b);
  return;
 }
 case 'principles':principles();return;
 case 'anatomy':showAtlas(i,null);return;
 case 'bodyMap':showAtlas(0,i);return;
 case 'muscle':libraryDetail(i);return;
 case 'collection':queryText='';filterKey='all';collectionView(i);return;
 case 'returnCollection':collectionView(i);return;
 case 'filter':filterKey=b;collectionView(i);return;
 case 'track':trackView(i);return;
 case 'saveTrack':saveProgram(s,tracks[i]);render();trackView(i);return;
 case 'path':pathView(i);return;
 case 'response':if(checkPractice(s,i,b))render();pathView(i);return;
 case 'reviewed':if(paused(s,i)){lastPractice(s,i).reviewed=true;render();}pathView(i);return;
 case 'recovery':recoveryView(i);return;
 case 'recoverPlan':recoveryPreview(i);return;
 case 'recoverStep':recoveryStep(i,+b);return;
 case 'recoverStop':
  dialog('Session stopped',`<p>No recovery session was logged.</p><p>${precautions}</p><p class="safety">${urgent}</p>${btn('Done','close','primary')}`);return;
 case 'recoverFinish':
  if(!completeRecovery(s,i))return;
  save();render();
  dialog('Recovery complete',`<p>${recoveryPlans[i].name} · ${volatile?'Saved for this visit only':'Saved in Progress'}</p>
  <p>Return to Progress tomorrow morning to record how you feel. Pause and seek advice if symptoms worsen. Keep following any limits set by your clinician.</p>
  ${btn('View progress','tab:3','primary')}${btn('Done','close','outline')}`);return;
 case 'program':programView(i);return;
 case 'session':sessionView(i,+b);return;
 case 'saveProgram':{
  const count=saveProgram(s,programs[i]);
  if(!count)return;
  render();programView(i);return;
 }
 case 'useSession':
  if(!saveSession(s,catalog[i].sessions[+b]))return;
  tab=0;large=false;zoom=0;focusItem(0);window.scrollTo(0,0);break;
 case 'gym':gym();return;
 case 'tab':large=false;zoom=0;tab=i;window.scrollTo(0,0);break;
 case 'floor':level=i;zoom=0;break;
 case 'expand':large=!large;zoom=0;break;
 case 'zoom':{
  const before=centerPoint();
  zoom=Math.min(3,Math.max(0,zoom+i));
  render(before);
  $('viewport').closest('section').querySelector('[data-act="'+act+'"]').focus({preventScroll:true});return;
 }
 case 'focus':if(focus===i)focus=-1;else focusItem(i);break;
 case 'go':large=false;tab=0;focusItem(i);break;
 case 'station':station(a,b||s.items.find((v,k)=>v.id===a&&k===focus)?.ex);return;
 case 'notes':s.notes[a]=$('notes').value;notice(volatile?'Updated for this session':'Setup saved on this device');break;
 case 'alts':choices(i);return;
 case 'swap':if(swap(s,i,b,c)){focusItem(i);notice('Swapped for today · '+stations[b][0]);}else notice('Select a matching exercise with sets remaining.');break;
 case 'later':if(next(i)===i)notice('No other unfinished exercise.');break;
 case 'restore':s.items=structuredClone(s.plans[s.selected].items);focusItem(0);break;
 case 'start':s.started=Date.now();focusItem(0);render();revealExercise();return;
 case 'log':logSet(i);return;
 case 'review':review(i);return;
 case 'undo':focusItem(s.logs[i].index);s.logs.splice(i,1);s.rest=0;break;
 case 'more':s.rest+=30000;save();timer();return;
 case 'skip':s.rest=0;save();timer();return;
 case 'end':dialog('End workout?',`<p>${s.logs.length} of ${total()} sets logged. ${s.logs.length?'Only completed sets will be saved.':'No sets will be saved.'}</p>${btn(s.logs.length?'Save workout':'End without saving','finish','primary')}${btn('Keep training','close','outline')}`);return;
 case 'finish':if(s.logs.length){finish(s);tab=3;chartKey='';}else{s.started=0;s.rest=0;s.items=structuredClone(s.plans[s.selected].items);}focusItem(0);window.scrollTo(0,0);break;
 case 'history':{const h=s.history[i];dialog(h.name,`<p>${new Date(h.started).toLocaleString()} · ${Math.max(1,Math.round((h.end-h.started)/60000))} min</p>`+h.logs.map(l=>`<div class="line"><strong>${itemName(l)} · ${l.id}</strong><div>${logged(l)}</div></div>`).join(''));return;}
 case 'edit':if(s.started&&i===s.selected)return;editor=i<0?{name:'',items:[],index:-1}:{...structuredClone(s.plans[i]),index:i};edit();return;
 case 'append':editor.items.push({id:'R1',ex:'squat',sets:3,reps:8});edit();sheet.scrollTop=sheet.scrollHeight;return;
 case 'remove':editor.items.splice(i,1);edit();return;
 case 'raise':editor.items.splice(i-1,0,...editor.items.splice(i,1));edit();return;
 case 'saveplan':{
  if(s.started&&s.selected===editor.index)return;
  if(!editor.name.trim()||!editor.items.length||sheet.querySelector(':invalid')){$('error').textContent='Enter a name, at least one exercise, 1–20 sets and 1–999 reps.';return;}
  const k=editor.index<0?s.plans.length:editor.index;
  s.plans[k]={name:editor.name.trim(),items:editor.items};
  if(!s.started){s.selected=k;s.items=structuredClone(editor.items);tab=0;focusItem(0);window.scrollTo(0,0);}break;
 }
 case 'select':if(s.started)return;s.selected=i;matchGoal(s,s.plans[i]);s.items=structuredClone(s.plans[i].items);focusItem(0);tab=0;window.scrollTo(0,0);break;
 case 'add':if(s.started)return;large=false;s.items.push({id:a,ex:b,...startingTarget(b,s.goal)});focusItem(s.items.length-1);tab=0;notice('Added for today');break;
 }
 sheet.close();render();
 if(['later','swap','undo','add','go'].includes(action))revealExercise(true);
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&large&&!sheet.open)handle('expand');
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');
 if(b)handle(b.dataset.act);
});
if(s.started) {
 const first=s.items.findIndex((item,k)=>count(k)<item.sets);
 focusItem(first<0?0:first);
} else { focusItem(0); }
let atlasCleanup;
function atlasBanner(){
 return btn('<canvas width="250" height="220" aria-hidden="true" id="atlasBanner"></canvas><span>Anatomy in motion<small>Explore in 3D · 6 movements</small></span>'+icon('right'),'anatomy:0','oa-link');
}
function atlasCard(){
 const canvas=$('atlasBanner');
 if(!canvas||!globalThis.optiMeshes)return;
 const a=optiyouAtlas.engine??=makeAtlas(globalThis.optiMeshes);
 const frame=a.frame(canvas.width,canvas.height);
 frame.render(a.studies[0],{zoom:1.22});
 canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(frame.rgba.buffer),canvas.width,canvas.height),0,0);
}
function endAtlas(){
 if(atlasCleanup){atlasCleanup();atlasCleanup=null;}
 sheet.classList.remove('oa');
 sheet.setAttribute('aria-labelledby','title');
 sheet.removeAttribute('aria-label');
}
function showAtlas(initial,group){
 endAtlas();
 sheet.classList.add('oa');sheet.removeAttribute('aria-labelledby');sheet.setAttribute('aria-label','Anatomy in motion');
 sheet.innerHTML='<div id="oa-root"></div>';
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
 atlasCleanup=optiyouAtlas($('oa-root'),{initial,group,close:()=>sheet.close(),go:action=>{endAtlas();handle(action)}});
 $('oa-close').focus({preventScroll:true});
}
sheet.addEventListener('close',endAtlas);

setInterval(timer,1000);
render();
