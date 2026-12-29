'use strict';
const $=id=>document.getElementById(id);
const sheet=$('sheet'), app=$('app'), storeKey='optiyou.training.v1';
const native=window.webkit?.messageHandlers?.gym;
let s=fresh(),tab=0,level=0,focus=0,editor,chartKey='',noticeTimer,volatile=false;
try {s=restoreTraining(JSON.parse(localStorage.getItem(storeKey)));}catch{volatile=true;}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(s));}catch{volatile=true;}}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const city='https://www.surrey.ca/parks-recreation/recreation-facilities/cloverdale-recreation-centre';
const guideURL=ex=>exercises[ex][5].startsWith('https:')?exercises[ex][5]:'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/'+exercises[ex][5];
const btn=(text,action,cls='',label='')=>`<button type="button" class="${cls}" data-act="${action}" ${label?'aria-label="'+esc(label)+'"':''}>${text}</button>`;
const link=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const count=i=>s.logs.filter(l=>l.index===i).length;
const total=()=>s.items.reduce((a,b)=>a+b.sets,0);
const levelOf=id=>Math.floor(s.slots.indexOf(id)/12);
const thumb=id=>`<span class="thumb">${product(id)}</span>`;
const itemName=a=>exercises[a.ex][0];
const date=t=>new Date(t).toLocaleDateString('en-CA',{month:'short',day:'numeric'});
const logged=l=>l?l.load+' '+l.unit+' × '+l.reps:'No previous set';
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
 '<nav aria-label="Training">'+['Workout','Plans','Progress'].map((t,i)=>btn(icon(['workout','plan','trends'][i])+t,'tab:'+i,'tab '+(tab===i?'current':''))).join('')+'</nav>'+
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
 ${btn(icon('scan')+'Surveys','walk:list','survey','Floor surveys and City inventory')}
 <div class="zoom">${btn(icon('minus'),'zoom:-1','','Zoom out')}${btn(icon('plus'),'zoom:1','','Zoom in')}</div></div></section>`;
}
// Placement edits use normalised image coordinates. They never change a survey or count as verification.
function applyCoordinates(container,points){
 for(const id of defaults){
  const point=points?.[id];
  if(!point)continue;
  for(const node of container.querySelectorAll('.unit-'+id)){
   node.style.left=point[0]+'%';node.style.top=point[1]+'%';
  }
 }
}
function placeStation(id,notes){
 const floorIndex=levelOf(id);
 const contents=s.slots.slice(floorIndex*12,floorIndex*12+12).map((unit,i)=>unit?
  `<div class="drawing unit-${unit} pos${floorIndex*12+i} ${id===unit?'target':''}">${artwork(unit)}</div>`:'').join('');
 dialog('Move '+stations[id][0],`<p>Level ${floorIndex+1} · Tap the floor to reposition the highlighted equipment or use the arrow keys.</p>
 <div id="placement" class="area level${floorIndex}" tabindex="0" aria-label="Adjust equipment position with arrow keys">${contents}</div>
 <small>Edits apply to this device’s concept layout. Survey measurements stay separate.</small>
 <div class="line">${btn('Reset position','resetpin','outline')}${btn('Save position','savepin','primary')}</div>`);
 const surface=$('placement'),target=surface.querySelector('.target');
 let point=s.coordinates?.[id];
 applyCoordinates(surface,s.coordinates);
 function put(x,y){
  const bound=(t,a,b)=>+Math.min(b,Math.max(a,t)).toFixed(2);
  const wide=['T1','Y1','E1','D1','D2'].includes(id);
  point=[bound(x,wide?21:13,wide?79:87),bound(y,21,77)];
  if(floorIndex===1&&point[1]>28&&point[0]>22&&point[0]<56)point[1]=27;
  applyCoordinates(surface,{[id]:point});
 }
 surface.onclick=e=>{
  const r=surface.getBoundingClientRect();
  put((e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height);
 };
 surface.onkeydown=e=>{
  const diff={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
  if(!diff)return;
  e.preventDefault();put(target.offsetLeft*100/surface.clientWidth+diff[0],target.offsetTop*100/surface.clientHeight+diff[1]);
 };
 sheet.querySelector('[data-act="resetpin"]').onclick=e=>{
  e.stopPropagation();point=undefined;target.style.removeProperty('left');target.style.removeProperty('top');
 };
 sheet.querySelector('[data-act="savepin"]').onclick=e=>{
  e.stopPropagation();s.coordinates??={};
  if(point)s.coordinates[id]=point;else delete s.coordinates[id];
  s.notes[id]=notes;level=floorIndex;tab=0;sheet.close();render();notice(volatile?'Position changed for this session':'Position saved on this device');
 };
}

function positionMap(previous){
 const el=$('viewport');
 if(!el)return;
 applyCoordinates(el,s.coordinates);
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
 <span class="details">${s.started?count(i)+' / ':''}${sets} sets × ${reps}${it.ex==='dbr'?' per side':' reps'}</span>
 ${active?`<span class="stationName">${stations[id][0]} · L${levelOf(id)+1}${changed?' · Today only':''}</span>`:''}</span>`;
 return `<article class="item ${active?'active':''} ${done?'done':''}">${btn('<span class="ordinal">'+(done?icon('tick'):i+1)+'</span>'+thumb(id)+title+icon(active?'up':'down'),'focus:'+i,'action')}
 ${active?`${s.started&&!done?btn('Log set '+(count(i)+1)+' of '+sets,'log:'+i,'primary full'):''}
 <div class="links">${btn('Guide','station:'+id+':'+it.ex)}${!done?btn(icon('swap')+'Swap','alts:'+i,'swap'):''}${!done&&s.items.some((v,k)=>k!==i&&count(k)<v.sets)?btn('Do later','later:'+i):''}${count(i)?btn('Sets','review:'+i):''}</div>`:''}</article>`;
}

function workout(){
 const n=s.items.length,complete=s.logs.length===total();
 return `<div class="summary"><div class="grow"><h1>${esc(s.plans[s.selected].name)}</h1>
 <div class="details">${n} exercise${n===1?'':'s'} &nbsp;/&nbsp; ${s.started?s.logs.length+' of ':''}${total()} sets ${!s.started?btn(icon('edit'),'edit:'+s.selected,'','Edit routine'):''}</div></div>
 ${s.started?btn(s.logs.length?'Finish':'End workout','end','primary start'):btn(icon('play')+'Start workout','start','primary start')}</div>
 <div class="board">${floor()}<section class="panel order">
 <h2>${complete?'All sets logged':'Exercise order'}</h2>
 ${s.started?`<progress value="${s.logs.length}" max="${total()}" aria-label="Sets completed"></progress>`:''}
 <div class="timer" id="timer" hidden></div>
 ${s.items.map(exerciseRow).join('')}${!s.started&&JSON.stringify(s.items)!==JSON.stringify(s.plans[s.selected].items)?btn('Restore saved plan','restore','full tiny'):''}</section></div>`;
}

function gym(){
 dialog('Cloverdale Recreation Centre',`<p>6188 176 Street · Surrey, BC<br>${link(city,'City facility information')}</p>
 <div class="soft"><strong>Concept layout</strong><p>Floor assignments and machine positions are examples. Numbers show your exercise order. Tap equipment to see its guide or adjust its position.</p></div>
 ${btn(icon('scan')+'Floor surveys and City inventory','walk:list','primary')}
 ${btn('Export layout and station notes (CSV)','csv','outline')}
 <small>Workouts stay on this device and are excluded from the survey.</small>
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
 const [name,,moves,listed]=stations[id],info=exercises[ex],pos=s.slots.indexOf(id);
 dialog(name,`<div class="line equipmentHero">${thumb(id)}<div class="grow"><strong>${id} · Level ${levelOf(id)+1} draft</strong><p class="tiny">${listed?'Type listed by Surrey':'Example equipment · verify on site'}</p></div></div>
 ${scanSummary(id)}
 ${moves.length>1?'<div class="flex">'+moves.map(m=>btn(exercises[m][0],'station:'+id+':'+m,ex===m?'primary':'outline')).join('')+'</div>':''}
 ${info?`<hr><h3>${info[0]}</h3><div class="cues">${['Set up','Do','Avoid'].map((label,i)=>`<div><strong>${label}</strong><p>${info[2+i]}</p></div>`).join('')}</div>
 ${link(guideURL(ex),'View exercise guide')}<small>Follow the machine placard. Ask staff if unsure. Stop if you feel pain.</small>
 <div class="soft">Last session here<p>${last(id,ex).map(logged).join(' · ')||'No sets recorded'}</p></div>
 ${s.items.some(it=>it.id===id&&it.ex===ex)?btn('Show in workout','go:'+s.items.findIndex(it=>it.id===id&&it.ex===ex),'primary'):!s.started?btn('Add to today’s workout','add:'+id+':'+ex,'primary'):''}`:'<p>Inventory only. Exercise guidance for this equipment is pending a site check.</p>'}
 ${btn('Adjust on map','place:'+id,'outline')}
 <label>Station notes<textarea id="notes" rows="2" maxlength="400" placeholder="Machine model, seat setting or corrections">${esc(s.notes[id])}</textarea></label>
 <label>Map spot · choosing another machine trades positions<select id="pos">${s.slots.map((other,i)=>`<option value="${i}" ${pos===i?'selected':''}>Level ${Math.floor(i/12)+1} · Spot ${1+i%12} · ${other||'Empty'}</option>`).join('')}</select></label>
 ${btn('Save notes and position','move:'+id,'primary')}`);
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
 const options={index:i,sets:it.sets,id:it.id,ex:it.ex,name:itemName(it),number:count(i)+1,target:it.reps,unit:s.unit,previous:logged([...s.logs].reverse().find(l=>l.index===i&&l.id===it.id&&l.ex===it.ex)||prior),perHand:['dbs','dbc','press','dbr'].includes(it.ex)};
 if(native){native.postMessage({kind:'log',...options});return;}
 dialog(itemName(it),`<div class="line">${thumb(it.id)}<div class="grow"><strong>${stations[it.id][0]}</strong><p>Set ${options.number} of ${it.sets} · Target ${it.reps} reps</p></div></div><p class="soft">Last set here · ${options.previous}</p>
 <form id="setForm" class="stack"><div class="fields"><label>Load ${options.perHand?'per hand':'total'}<input type="number" inputmode="decimal" required min="0" max="3000" step="any" name="load"></label><label>Units<select name="unit"><option>${s.unit}</option><option>${s.unit==='kg'?'lb':'kg'}</option></select></label></div>
 <label>Reps ${it.ex==='dbr'?'per side':''}<input type="number" inputmode="numeric" name="reps" value="${it.reps}" min="1" max="999" required></label><button class="primary">Save set</button></form>`);
 $('setForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);commitSet(options,+f.get('load'),+f.get('reps'),f.get('unit'));};
}
function revealExercise(){
 if(!s.started||tab!==0||large)return;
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
 sheet.close();render();revealExercise();notice('Set saved · '+weight+' '+unit+' × '+reps);return true;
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
 <div class="list">${s.plans.map((p,i)=>`<section class="panel routine"><h2>${esc(p.name)}</h2>
 <p class="sub">${p.items.length} ${p.items.length===1?'exercise':'exercises'} · ${p.items.reduce((n,it)=>n+it.sets,0)} sets${i===s.selected?' · Selected':''}</p>
 ${p.items.map(it=>btn(thumb(it.id)+`<span class="grow">${itemName(it)}<small>${stations[it.id][0]}</small></span><span class="targetCount">${it.sets} × ${it.reps}</span>`,'station:'+it.id+':'+it.ex,'action planrow','Guide for '+itemName(it))).join('')}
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
 const title=`<div class="summary"><div><h1>Progress</h1><p class="details">${s.history.length} workout${s.history.length===1?'':'s'} · ${all.length} set${all.length===1?'':'s'}</p></div></div>`;
 if(!all.length)return title+`<section class="panel emptyHistory"><div class="artwork">${thumb(s.items[0].id)}</div>
 <div><h2>Your first workout</h2><p>Save a workout to see your lifts, best loads and completed sets here.</p>
 ${btn(s.started?'Resume workout':'Go to workout','tab:0','primary')}</div></section>`;
 const key=l=>l.id+':'+l.ex,keys=[...new Set(all.map(key))];
 if(!keys.includes(chartKey))chartKey=keys[0];
 const [stationID,exercise]=chartKey.split(':');
 const values=s.history.map(h=>({t:h.end,loads:h.logs.filter(l=>key(l)===chartKey).map(l=>l.load*(l.unit===s.unit?1:s.unit==='lb'?2.20462262:1/2.20462262))})).filter(v=>v.loads.length).map(v=>({t:v.t,max:Math.max(...v.loads)}));
 const best=Math.max(...values.map(v=>v.max)),fmt=v=>Number(v.toFixed(1));
 return title+`<div class="list"><section class="panel stack"><h2>Best load per workout</h2>
 <div class="line chartSelect">${thumb(stationID)}<label class="grow">${stations[stationID][0]}<select id="chart" aria-label="Exercise history">${keys.map(k=>`<option value="${k}" ${chartKey===k?'selected':''}>${exercises[k.split(':')[1]][0]} · ${k.split(':')[0]}</option>`).join('')}</select></label></div>
 <div class="stats">${[['Latest',values[0].max],['Personal best',best]].map(([label,num])=>`<div><small>${label}</small><strong>${fmt(num)} <span>${s.unit}</span></strong></div>`).join('')}</div>
 <div class="chart">${values.slice(0,6).reverse().map((v,i,a)=>`<div class="bar">${fmt(v.max)}<svg height="${Math.max(2,Math.round(93*v.max/(best||1)))}"><rect width="100%" height="100%" rx="3" fill="${i===a.length-1?'#205de8':'#ccd6e9'}"/></svg>${date(v.t)}</div>`).join('')}</div>
 <small>Up to six recent workouts at this station.${['dbs','dbc','press','dbr'].includes(exercise)?' Load is per hand.':''}</small></section>
 <section class="panel stack"><h2>History</h2>${s.history.map((h,i)=>btn(`<span class="grow">${esc(h.name)}<small>${date(h.end)} · ${Math.max(1,Math.round((h.end-h.started)/60000))} min · ${h.logs.length} sets</small></span>`+icon('right'),'history:'+i,'action item history')).join('')}</section></div>`;
}

function survey(){
 const quote=v=>'"'+String(v??'').replace(/^[\s]*[=+@-]/,x=>"'"+x).replaceAll('"','""')+'"';
 const csv=[['Draft ID','Equipment','City lists type','Provisional level','Spot','Adjusted X (%)','Adjusted Y (%)','Setup notes','Position verified on site','Model','Load range','Accessories','Accessible features','Checked date'],
 ...s.slots.flatMap((id,i)=>id?[[id,stations[id][0],stations[id][3]?'yes':'unverified',1+Math.floor(i/12),1+i%12,...(s.coordinates?.[id]||['','']),s.notes[id],'','','','','','']]:[])].map(row=>row.map(quote).join(',')).join('\r\n');
 if(native){native.postMessage({kind:'survey',csv});return;}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='Cloverdale-survey.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function render(previous){
 save();header();app.innerHTML=(volatile?'<p>Storage unavailable. Changes may be lost when you close the app.</p>':'')+[workout,routines,progress][tab]();
 positionMap(previous);
 if($('chart'))$('chart').onchange=e=>{chartKey=e.target.value;render();};
 timer();
}
function handle(act){
 const [action,a,b,c]=act.split(':'),i=Number(a);
 switch(action){
 case 'close':sheet.close();return;
 case 'gym':gym();return;
 case 'walk':walkAction(a,b,c);return;
 case 'csv':survey();return;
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
 case 'station':station(a,b);return;
 case 'place':placeStation(a,$('notes').value);return;
 case 'move':s.notes[a]=$('notes').value;
  if(s.coordinates&&s.slots.indexOf(a)!==+$('pos').value){
   delete s.coordinates[a];delete s.coordinates[s.slots[+$('pos').value]];
  }
  move(s,a,+$('pos').value);level=levelOf(a);tab=0;notice('Local map updated');break;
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
 case 'finish':if(s.logs.length){finish(s);tab=2;chartKey='';}else{s.started=0;s.rest=0;s.items=structuredClone(s.plans[s.selected].items);}focusItem(0);window.scrollTo(0,0);break;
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
 case 'select':if(s.started)return;s.selected=i;s.items=structuredClone(s.plans[i].items);focusItem(0);tab=0;window.scrollTo(0,0);break;
 case 'add':large=false;s.items.push({id:a,ex:b,sets:3,reps:8});focusItem(s.items.length-1);tab=0;notice('Added for today');break;
 }
 sheet.close();render();
 if(['later','swap','undo'].includes(action))revealExercise();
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
setInterval(timer,1000);
render();
// Draft surveys are local and independent of the schematic workout template.
const surveyKey = 'optiyou.walks.v1';
let walks=[];
let storageReady=true;
try { walks=JSON.parse(localStorage.getItem(surveyKey))||[]; } catch {storageReady=false;}
function persistWalks(next){
 if(!storageReady)return false;
 try{localStorage.setItem(surveyKey,JSON.stringify(next));walks=next;return true;}catch{return false;}
}
function receiveWalk(raw){
 const run=GymScan.build(raw);
 if(!persistWalks([run,...walks.filter(x=>x.id!==run.id)]))return false;
 showWalk(0);
 return true;
}
function scanSummary(id){
 const pin=walks.flatMap(r=>r.pins).find(p=>p.verified&&p.station===id);
 return pin?'<div class="soft"><strong>Checked on this device</strong><p>'+esc([pin.make,pin.model,pin.type].filter(Boolean).join(' · '))+'</p></div>':'';
}
function walkLibrary(){
 dialog('Floor surveys',`
 <div class="soft"><h3>Walk the floor</h3><p>Sketch each zone by hand. Add equipment labels and positions without using a camera. Leave people and their activity out of your notes.</p></div>
 ${btn(icon('plus')+'New camera-free sketch','walk:new','primary')}
 ${native?btn(icon('scan')+'Scan an empty zone','walk:start','outline'):''}
 ${walks.length?'<h3>Saved on this device</h3>':''}
 ${walks.map((run,i)=>btn('<span class="grow">'+esc(run.zone)+'<small>Level '+run.level+' · '+run.pins.length+(run.pins.length===1?' entry · ':' entries · ')+date(run.date)+'</small></span>'+icon('right'),'walk:show:'+i,'action history item')).join('')}
 <details><summary>Import or try a sample</summary>
 ${btn('Open sample walkthrough','walk:example','outline full')}
 <label>Import survey JSON<input id="walkFile" type="file" accept="application/json,.json"></label><p id="fileError" role="alert"></p>
 <small>Imported entries need to be checked again. Camera scans require the iPhone build.</small></details>
 <details><summary>City reference documents</summary>
 <p>The 2025 maintenance list includes 114 items across 38 categories. Some belong to a shared machine.</p>
 ${btn('See maintenance checklist','walk:catalog','outline full')}
 ${link('https://www.surrey.ca/sites/default/files/media/tender_docs/ADD%202021-031%20-%20Addendum%20No.%202.pdf#page=90','2010 floor plans · pages 90–92')}
 <p>Confirm equipment positions on site.</p></details>`);
 $('walkFile').onchange=async e=>{
   const file=e.target.files[0];if(!file)return;
   try{
    if(file.size>2000000)throw Error();
    const item=GymScan.validate(JSON.parse(await file.text()));
    if(!persistWalks([item,...walks]))throw Error();
    showWalk(0);
   }catch{if($('fileError'))$('fileError').textContent='Could not open this file. Choose an Optiyou JSON survey under 2 MB and check device storage.';}
 };
}

function newSketch(){
 dialog('New sketch',`<form id="newSketch" class="stack">
 <label>Level<select name="level"><option value="1" ${level===0?'selected':''}>Level 1</option><option value="2" ${level===1?'selected':''}>Level 2</option></select></label>
 <label>Zone name<input name="zone" required maxlength="80" placeholder="e.g. Racks facing windows"></label>
 <p>Choose a landmark to face, such as the windows. Keep it at the top of your sketch. Start a new sketch when you switch zones.</p>
 <button class="primary">Create sketch</button></form>${btn('All surveys','walk:list','outline')}`);
 $('newSketch').onsubmit=e=>{
  e.preventDefault();const form=new FormData(e.target),zone=form.get('zone').trim();
  if(!zone){e.target.elements.zone.focus();return;}
  if(persistWalks([GymScan.sketch(zone,+form.get('level')),...walks]))showWalk(0);
  else dialog('Unable to save','Check device storage.');
 };
}

function mapGraphic(run){
 const {project}=GymScan.geometry(run);
 const path=points=>points.map(p=>project(p).join(',')).join(' ');
 return `<svg id="walkMap" viewBox="0 0 360 270" role="img" aria-label="${run.sketch?'Relative equipment positions':'Survey path, surfaces and equipment'}" width="100%">
 <defs><pattern id="dots" x="0" y="0" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="7.5" cy="7.5" r=".95" fill="#cbd0d9"/></pattern></defs>
 <rect width="360" height="270" rx="12" fill="#f4f6f8"/><rect width="360" height="270" rx="12" fill="url(#dots)"/>
 ${run.planes.map(pair=>`<polyline points="${path(pair)}" stroke="#565a61" stroke-width="4" stroke-linecap="round"/>`).join('')}
 ${run.path.length?`<polyline points="${path(run.path)}" fill="none" stroke="#245fe5" stroke-width="2" stroke-dasharray="4 3"/>`:''}
 ${run.pins.map((p,i)=>{if(!p.point)return '';const [x,y]=project(p.point);return `<g transform="translate(${x} ${y})" data-act="walk:edit:${walks.indexOf(run)}:${i}"><circle r="12" fill="${p.verified?'#205de8':'#22252b'}" stroke="white"/><text text-anchor="middle" y="4" font-size="11" font-weight="600" fill="white">${i+1}</text></g>`;}).join('')}</svg>`;
}

function showWalk(i,place=-1){
 const r=walks[i],placed=r.pins.filter(p=>p.point).length;
 dialog(r.zone,`<div><p>Level ${r.level} · ${date(r.date)} · ${placed} of ${r.pins.length} placed</p>
 ${place>=0?'<strong>Tap the location of entry '+(place+1)+'</strong>':r.sketch?'<p>Tap an empty spot to add a machine.</p>':''}</div>
 ${mapGraphic(r)}
 <small>${r.sketch?'Relative positions only.':'Dashed line shows the walk. Grey lines show detected surfaces.'} Blue pins are checked. Dark pins need review.</small>
 ${place>=0?btn('Cancel placement','walk:show:'+i,'outline'):`
 ${btn(icon('plus')+'Add equipment','walk:add:'+i,'primary')}
 ${r.pins.map((p,j)=>btn('<span class="ordinal">'+(j+1)+'</span><span class="grow">'+esc([p.type,p.make,p.model].filter(Boolean).join(' · ')||'Unidentified machine')+'<small>'+(p.point?'Placed':'Needs position')+' · '+(p.verified?'Checked':esc(p.basis))+'</small></span>'+icon('right'),'walk:edit:'+i+':'+j,'action history item')).join('')}
 ${btn('Export survey JSON','walk:export:'+i,'outline')}<small>Saved in this browser or app. Export a copy of each zone before clearing local storage.</small>
 ${btn('All surveys','walk:list','outline')}${btn('Delete draft','walk:remove:'+i,'tiny')}`}`);
 if(place>=0||r.sketch)$('walkMap').onclick=e=>{
  if(place<0&&e.target.closest('[data-act]'))return;
  e.stopPropagation();
  const svg=$('walkMap'),matrix=svg.getScreenCTM();if(!matrix)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  const {project,k}=GymScan.geometry(r),origin=project([0,0]);
  const point=r.sketch?[Math.min(346,Math.max(14,Math.round(p.x))),Math.min(256,Math.max(14,Math.round(p.y)))]:[(p.x-origin[0])/k,(p.y-origin[1])/k];
  if(place<0){editWalkPin(i,r.pins.length,point);return;}
  const next=structuredClone(walks),pin=next[i].pins[place];
  pin.point=point;pin.verified=false;
  if(persistWalks(next))editWalkPin(i,place);else dialog('Unable to save','Check device storage.');
 };
}

function editWalkPin(i,j,point=null){
 const run=walks[i],p=run.pins[j]||{type:'',make:'',model:'',basis:'Manual',point,seconds:0,verified:false,station:'',sightings:0};
 dialog('Equipment '+(j+1),`
  <small>${p.basis==='Manual'?(p.point?'Position marked':'Position can be added later'):esc(p.basis)+' · '+p.sightings+' sightings · '+Math.floor(p.seconds)+'s'} · Leave unknown fields blank.</small>
  <datalist id="types">${GymScan.inventory.map(([type])=>`<option value="${esc(type)}"></option>`).join('')}</datalist>
  ${['type','make','model'].map((key,k)=>`<label>${['Equipment type','Manufacturer','Model'][k]}<input ${k===0?'list="types"':''} id="pin-${key}" maxlength="85" value="${esc(p[key])}"></label>`).join('')}
  <label>Link to a workout station<select id="pin-station" ${run.example?'disabled':''}><option value="">Unlinked</option>
  ${defaults.map(id=>`<option value="${id}" ${id===p.station?'selected':''}>${id} · ${stations[id][0]}</option>`).join('')}</select></label>
  <small>${run.example?'Sample entries cannot be linked to workout stations.':'A checked link adds details to the station guide. Leave the link blank for machines outside the concept layout.'}</small>
  <label class="flex"><input type="checkbox" id="pin-check" ${p.verified?'checked':''}> I checked the label on site</label>
  <p role="alert" id="walkError"></p>
  ${btn('Save entry','walk:save:'+i+':'+j,'primary')}${btn(p.point?'Save and reposition':'Save and place on map','walk:place:'+i+':'+j,'outline')}
  ${btn('Back to map','walk:show:'+i)}${run.pins[j]?btn('Remove entry','walk:drop:'+i+':'+j,'tiny'):''}`);
 sheet.querySelectorAll('input:not([type=checkbox]),select').forEach(el=>el.oninput=()=>{$('pin-check').checked=false;});
 if(!run.pins[j])sheet.querySelectorAll('button[data-act^="walk:save:"],button[data-act^="walk:place:"]').forEach(b=>{
  b.onclick=e=>{e.stopPropagation();walkAction(b.dataset.act.split(':')[1],i,j,p);};
 });
}

function walkAction(name,x,y,pending){
 if(name==='new'){newSketch();return;}
 const i=Number(x),j=Number(y),r=walks[i];
 if(name==='start'){if(native){sheet.close();native.postMessage({kind:'walk'});}return;}
 if(name==='list'){walkLibrary();return;}
 if(name==='example'){
  const fake={id:'example',level:1,zone:'Sample · invented positions',path:[[0,0],[0,2],[1,3],[3,3],[4,3],[6,3],[7,2],[7,0]],
   planes:[[[-1,0],[-1,5]],[[-1,5],[8,5]],[[8,5],[8,0]],[[1,0],[6,0]]],
   observations:[['Keiser','M3'],['Keiser','M3'],['Octane','PRO4700'],['Life Fitness','Chest Press'],['Leg press'],[]].map((lines,k)=>({
    lines,point:[[0.4,4],[1.7,4],[3.5,4],[5.1,4],[6.7,4],null][k],seconds:k*5+2,manual:!lines.length}))};
  const run=GymScan.build(fake);run.example=true;
  const found=walks.findIndex(x=>x.example);
  if(found>=0){showWalk(found);return;}
  if(persistWalks([run,...walks]))showWalk(0);else dialog('Unable to save','Check device storage.');
  return;
 }
 if(name==='catalog'){
  dialog('2025 City inventory','<p>Maintenance counts · verify current stock on site.</p>'+
   GymScan.inventory.map(([t,n])=>'<div class="line"><span>'+esc(t)+'</span><strong>'+n+'</strong></div>').join('')+
   link('https://www.surrey.ca/sites/default/files/media/tender_docs/RFQ-2025-038-Fitness-Equipment-Maintenance-and-Repairs.pdf#page=32','Surrey maintenance list')+
   btn('Surveys','walk:list','outline'));return;
 }
 if(!r)return;
 if(name==='show'){showWalk(i);return;}
 if(name==='add'){editWalkPin(i,r.pins.length);return;}
 if(name==='edit'){editWalkPin(i,j);return;}
 if(name==='export'){
  const json=JSON.stringify({format:'optiyou-walk-1',run:r});
  if(native){native.postMessage({kind:'walkExport',json});return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download='Optiyou-L'+r.level+'-'+r.zone.replace(/[^a-z0-9]+/gi,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return;
 }
 if(name==='remove'||name==='drop'){
  dialog(name==='remove'?'Delete this draft?':'Remove this entry?',btn('Confirm deletion','walk:'+(name==='remove'?'delete':'erase')+':'+i+':'+j,'primary')+btn('Cancel','walk:show:'+i,'outline'));return;
 }
 const next=structuredClone(walks),draft=next[i];
 if(name==='delete')next.splice(i,1);
 if(name==='erase')draft.pins.splice(j,1);
 if(name==='save'||name==='place'){
  if(pending&&j===draft.pins.length)draft.pins.push({...pending});
  const p=draft.pins[j];
  if(!p)return;
  for(const key of ['type','make','model'])p[key]=$('pin-'+key).value.trim();
  p.verified=$('pin-check').checked;p.station=r.example?'':$('pin-station').value;
  if((p.verified||pending)&&!p.type){$('walkError').textContent='Enter an equipment type first.';return;}
  if(p.verified&&p.station&&next.some(run=>run.pins.some(a=>a!==p&&a.verified&&a.station===p.station))){
   $('walkError').textContent='That station already has a checked entry. Unlink it first.';return;
  }
 }
 if(!persistWalks(next)){dialog('Unable to save','Check device storage.');return;}
 if(name==='delete')walkLibrary();
 else showWalk(i,name==='place'?j:-1);
}
