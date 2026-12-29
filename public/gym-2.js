'use strict';
const $=id=>document.getElementById(id);
const sheet=$('sheet'), app=$('app'), storeKey='optiyou.training.v1';
const native=window.webkit?.messageHandlers?.gym;
let s=fresh(),tab=0,level=0,focus=0,editor,chartKey='',noticeTimer,volatile=false;
try {s=JSON.parse(localStorage.getItem(storeKey))||s;}catch{volatile=true;}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(s));}catch{volatile=true;}}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={busy:'In use',open:'Available',unknown:'Check on arrival',out:'Out of service'};
const city='https://www.surrey.ca/parks-recreation/recreation-facilities/cloverdale-recreation-centre';
const guideURL=ex=>exercises[ex][5].startsWith('https:')?exercises[ex][5]:'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/'+exercises[ex][5];
const btn=(text,action,cls='',label='')=>`<button type="button" class="${cls}" data-act="${action}" ${label?'aria-label="'+esc(label)+'"':''}>${text}</button>`;
const link=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
const count=i=>s.logs.filter(l=>l.index===i).length;
const total=()=>s.items.reduce((a,b)=>a+b.sets,0);
const levelOf=id=>Math.floor(s.slots.indexOf(id)/12);
const blocked=id=>['busy','out'].includes(status(s,id));
const pill=id=>`<span class="pill ${status(s,id)}">${'<i></i>'}${labels[status(s,id)]}</span>`;
const thumb=id=>`<span class="thumb">${product(id)}</span>`;
const itemName=a=>exercises[a.ex][0];
const date=t=>new Date(t).toLocaleDateString('en-CA',{month:'short',day:'numeric'});
const logged=l=>l?l.load+' '+l.unit+' × '+l.reps:'No sets here yet';
const last=(id,ex)=>s.history.find(h=>h.logs.some(l=>l.id===id&&l.ex===ex))?.logs.filter(l=>l.id===id&&l.ex===ex)||[];
function notice(t){
 clearTimeout(noticeTimer);$('notice').textContent=t;$('notice').hidden=false;
 noticeTimer=setTimeout(()=>$('notice').hidden=true,3200);
}
function dialog(title,body){
 sheet.innerHTML=`<div class="line"><h2 id="title">${esc(title)}</h2>${btn(icon('close'),'close','','Close')}</div><div class="stack">${body}</div>`;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
}
function focusItem(i){focus=i;level=levelOf(s.items[i].id);}
function next(i){
 const ids=s.items.map((_,k)=>(i+1+k)%s.items.length).filter(k=>count(k)<s.items[k].sets);
 const j=ids.find(k=>!blocked(s.items[k].id))??ids[0];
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
  const pin=orders.length?`<span class="badge"><b>${orders.length>2?orders[0]+'+':orders.join('·')}</b></span>`:'';
  const selected=orders.includes(focus+1);
  const art=artwork(id);
  drawings.push(`<div aria-hidden="true" class="drawing pos${level*12+i} unit-${id}">${art}</div>`);
  return btn(pin+'<span class="tag">'+stations[id][0]+'</span>','station:'+id,'station pos'+(level*12+i)+' unit-'+id+(selected?' focus':''),id+' '+stations[id][0]+', '+labels[status(s,id)]+(orders.length?', exercise '+orders.join(', '):''));
 }).join('');
 return `<section class="map ${large?'expanded':''}" aria-label="Gym map">
 <div class="line maphead"><h2>Floor map</h2>
 <div class="group">${[0,1].map(i=>btn('Level '+(i+1),'floor:'+i,i===level?'chosen':'')).join('')}</div>
 ${btn(icon(large?'close':'expand'),'expand','expand',large?'Close full map':'Expand map')}</div>
 <div class="viewport" id="viewport"><div class="area level${level} zoom${zoom}">${drawings.join('')}${equipment}</div></div>
 <div class="line foot">${btn(icon('info')+'Concept layout'+(s.demo?' · Demo status':''),'gym','hint')}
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
 const alt=alternatives(s,i)[0],busy=blocked(id);
 const title=`<span class="grow"><span class="name">${itemName(it)}</span><span class="details">${s.started?count(i)+' / ':''}${sets} × ${reps} reps${it.ex==='dbr'?' each side':''}${done?' ✓':''}</span>${!done&&(active||busy)?pill(id):''}</span>`;
 const offer=busy&&!done&&alt?`<div class="pair">${btn(icon('swap')+(alt.same?stations[alt.id][0]:itemName(alt)),'alts:'+i,'suggest')}${btn('Swap','swap:'+i+':'+alt.id+':'+alt.ex,'outline')}</div>`:'';
 return `<article class="item ${active?'active':''}">${btn('<span class="ordinal">'+(i+1)+'</span>'+thumb(id)+title+icon(active?'up':'down'),'focus:'+i,'action')}
 ${active?`${offer}${!done&&busy&&!alt?'<p class="soft">No matching station right now. Try another exercise and come back.</p>':''}
 ${s.started&&!done&&!busy?btn('Log set '+(count(i)+1)+' of '+sets,'log:'+i,'primary full'):''}
 <div class="links">${btn('Guide','station:'+id+':'+it.ex)}${!done?btn('Alternatives','alts:'+i):''}${btn(done?'Review sets':busy?'Do later':'In use',done?'review:'+i:busy?'later:'+i:'busy:'+id+':'+i)}</div>
 ${s.started&&count(i)&&!done?btn('Review sets','review:'+i,'tiny full'):''}`:''}</article>`;
}
function workout(){
 const n=s.items.length;
 return `<div class="summary"><div class="grow"><h1>${esc(s.plans[s.selected].name)}</h1>
 <div class="details">${n} exercise${n===1?'':'s'} &nbsp;/&nbsp; ${s.started?s.logs.length+'/':''}${total()} sets ${!s.started?btn(icon('edit'),'edit:'+s.selected,'','Edit routine'):''}</div></div>
 ${s.started?btn(s.logs.length?'Finish':'End workout','end','primary start'):btn(icon('play')+'Start workout','start','primary start')}</div>
 <div class="board">${floor()}<section class="panel order"><h2>Exercise order</h2><div class="timer" id="timer" hidden></div>
 ${s.items.map(exerciseRow).join('')}${!s.started&&JSON.stringify(s.items)!==JSON.stringify(s.plans[s.selected].items)?btn('Restore saved order','restore','full tiny'):''}</section></div>`;
}
function gym(){
 dialog('Cloverdale Recreation Centre',`<p>6188 176 Street · Surrey, BC<br>${link(city,'City facility information')}</p>
 <div class="soft"><strong>Concept layout</strong><p>Surrey lists two levels, two squat racks and dumbbells up to 70 lb. The positions, codes, floor assignments and some machines are examples. Confirm on site before using this for directions.</p></div>
 <p>Numbers show workout order. Tap a machine for form cues or choose Adjust on map to correct its position.</p>
 <p>${s.demo?'Sample statuses demonstrate a crowded gym.':'Only your reports appear.'} No live feed. Local availability reports expire after five minutes. Out of service remains until cleared.</p>
 ${native?btn('Scan gym with iPhone','walk:start','primary'):''}
 ${btn('Floor surveys and City inventory','walk:list','outline')}
 ${btn(s.demo?'Turn off sample statuses':'Show sample statuses','demo','outline')}
 ${btn('Export floor survey (CSV)','csv','primary')}
 <small>Workout history and notes stay on this device. Export includes station notes, not workout logs.</small>
 <h3>Station directory</h3>${s.slots.map((id,i)=>id?btn(id+' · '+stations[id][0]+' · L'+(1+Math.floor(i/12)),'station:'+id,'outline'):'').join('')}`);
}
function station(id,ex=stations[id][2][0]){
 const [name,,moves,listed]=stations[id],info=exercises[ex],pos=s.slots.indexOf(id);
 dialog(name,`<div class="line">${thumb(id)}<div class="grow"><strong>${id} · Level ${levelOf(id)+1} draft</strong><p class="tiny">${listed?'Type listed by Surrey':'Example equipment · verify on site'}</p>${pill(id)}</div></div>
 <div class="flex">${Object.entries(labels).map(([k,t])=>btn(k==='unknown'?'Clear':t,'report:'+id+':'+k+':'+(ex||''),'outline tiny')).join('')}</div>
 <small>${s.reports[id]?'Local report · '+new Date(s.reports[id].time).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):s.demo?'Sample status':'No report'} · No live data</small>
 ${scanSummary(id)}
 ${moves.length>1?'<div class="flex">'+moves.map(m=>btn(exercises[m][0],'station:'+id+':'+m,ex===m?'primary':'outline')).join('')+'</div>':''}
 ${info?`<hr><h3>${info[0]}</h3><p><b>Set up</b> · ${info[2]}</p><p><b>Do</b> · ${info[3]}</p><p><b>Avoid</b> · ${info[4]}</p>
 ${link(guideURL(ex),'View exercise guide')}<small>Follow the machine placard. Ask staff if unsure. Stop if you feel pain.</small>
 <div class="soft">Last session here<p>${last(id,ex).map(logged).join(' · ')||'No sets recorded'}</p></div>
 ${s.items.some(it=>it.id===id&&it.ex===ex)?btn('Show in workout','go:'+s.items.findIndex(it=>it.id===id&&it.ex===ex),'primary'):!s.started?btn('Add to today’s workout','add:'+id+':'+ex,'primary'):''}`:'<p>Inventory only. Exercise guidance for this equipment is pending a site check.</p>'}
 ${btn('Adjust on map','place:'+id,'outline')}
 <label>Station notes<textarea id="notes" rows="2" maxlength="400" placeholder="Machine model, seat setting or corrections">${esc(s.notes[id])}</textarea></label>
 <label>Map position · occupied spots trade places<select id="pos">${s.slots.map((other,i)=>`<option value="${i}" ${pos===i?'selected':''}>Level ${Math.floor(i/12)+1} · Spot ${1+i%12} · ${other||'Empty'}</option>`).join('')}</select></label>
 ${btn('Save notes and position','move:'+id,'primary')}`);
}
function choices(i){
 const it=s.items[i];
 dialog('Alternatives',`<p>${itemName(it)} · ${it.id} · ${it.sets-count(i)} sets left</p>
 <p>Changes apply today only. Review the load on each station. Your completed sets stay where you logged them.</p>
 ${alternatives(s,i).map(a=>`<div class="soft"><div class="line">${thumb(a.id)}<h3 class="grow">${itemName(a)}</h3></div><p>${stations[a.id][0]} · ${a.id} · Level ${levelOf(a.id)+1}</p>
 <p>${a.same?'Same exercise':exercises[a.ex][1]+' variation'} · ${stations[a.id][3]?'City-listed type':'Verify equipment'}</p>
 <div class="line">${pill(a.id)}${btn('Swap','swap:'+i+':'+a.id+':'+a.ex,'primary')}</div></div>`).join('')||'<p>No eligible station for this movement. Check back later.</p>'}
 ${btn('Do another exercise first','later:'+i,'outline')}`);
}
function logSet(i){
 const it=s.items[i],previous=last(it.id,it.ex),prior=previous[count(i)]||previous.at(-1);
 const options={index:i,id:it.id,ex:it.ex,name:itemName(it),number:count(i)+1,target:it.reps,unit:s.unit,previous:logged(prior),perHand:['dbs','dbc','press','dbr'].includes(it.ex)};
 if(native){native.postMessage({kind:'log',...options});return;}
 dialog(itemName(it),`<p>${it.id} · Set ${options.number} of ${it.sets} · Target ${it.reps} reps</p><p class="soft">Previous here · ${options.previous}</p>
 <form id="setForm" class="stack"><div class="fields"><label>Load ${options.perHand?'per hand':'total'}<input type="number" inputmode="decimal" required min="0" max="3000" step="any" name="load"></label><label>Units<select name="unit"><option>${s.unit}</option><option>${s.unit==='kg'?'lb':'kg'}</option></select></label></div>
 <label>Reps ${it.ex==='dbr'?'per side':''}<input type="number" inputmode="numeric" name="reps" value="${it.reps}" min="1" max="999" required></label><button class="primary">Save set</button></form>`);
 $('setForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);commitSet(options,+f.get('load'),+f.get('reps'),f.get('unit'));};
}
function commitSet(o,weight,reps,unit){
 if(s.items[o.index]?.id!==o.id||s.items[o.index].ex!==o.ex||o.number!==count(o.index)+1||!record(s,o.index,weight,reps,unit)){
  sheet.close();render();notice('Set not saved. Check station status and values.');return false;
 }
 if(count(o.index)===s.items[o.index].sets)next(o.index);
 sheet.close();render();notice('Set saved · '+weight+' '+unit+' × '+reps);return true;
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
 return `<div class="summary"><h1>Plans</h1>${btn(icon('plus')+'New plan','edit:-1','primary')}</div>
 ${s.started?'<p>Finish your current session before switching plans.</p>':''}
 <div class="list">${s.plans.map((p,i)=>`<section class="panel stack"><h2>${esc(p.name)}</h2>${p.items.map(it=>`<div class="line planrow">${thumb(it.id)}<div class="grow">${itemName(it)} · ${it.id}<p>${it.sets} × ${it.reps} reps</p></div>${btn(icon('info'),'station:'+it.id+':'+it.ex,'','Guide for '+itemName(it))}</div>`).join('')}
 <div class="line">${s.started&&i===s.selected?btn('Resume','tab:0','primary'):btn('Edit','edit:'+i,'outline')}${s.started?'':btn('Use plan','select:'+i,'primary')}</div></section>`).join('')}</div>`;
}
function edit(){
 const available=defaults.flatMap(id=>stations[id][2].map(ex=>({id,ex})));
 dialog(editor.index<0?'New plan':'Edit plan',`<label>Plan name<input id="planName" maxlength="42" value="${esc(editor.name)}"></label>
 ${editor.items.map((it,i)=>`<div class="soft stack"><div class="line"><strong>Exercise ${i+1}</strong><div>${i?btn(icon('up'),'raise:'+i,'','Move up'):''}${btn('Remove','remove:'+i,'tiny')}</div></div>
 <label>Station and movement<select data-key="station" data-i="${i}">${available.map(a=>`<option value="${a.id}:${a.ex}" ${a.ex===it.ex&&a.id===it.id?'selected':''}>${a.id} · ${itemName(a)}</option>`).join('')}</select></label>
 <div class="fields">${['sets','reps'].map(k=>`<label>${k==='sets'?'Sets':'Reps'}<input type="number" min="1" max="${k==='sets'?20:999}" required data-key="${k}" data-i="${i}" value="${it[k]}"></label>`).join('')}</div></div>`).join('')}
 ${btn(icon('plus')+'Add exercise','append','outline')}<small>Sample targets are editable. Saving a plan replaces its unsaved session changes.</small><p id="error" role="alert"></p>${btn('Save plan','saveplan','primary')}`);
}
sheet.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='planName')editor.name=el.value;
 const {key,i}=el.dataset;
 if(key==='station')[editor.items[i].id,editor.items[i].ex]=el.value.split(':');
 else if(key)editor.items[i][key]=Number(el.value);
});
function progress(){
 const all=s.history.flatMap(h=>h.logs);
 if(!all.length)return `<div class="summary"><h1>Progress</h1></div><section class="panel stack"><h2>Start your lifting history</h2><p>Finish a workout to compare sets and best loads at each station.</p>${btn('Go to workout','tab:0','primary')}</section>`;
 const key=l=>l.id+':'+l.ex,keys=[...new Set(all.map(key))];
 if(!keys.includes(chartKey))chartKey=keys[0];
 const values=s.history.map(h=>({t:h.end,loads:h.logs.filter(l=>key(l)===chartKey).map(l=>l.load*(l.unit===s.unit?1:s.unit==='lb'?2.20462262:1/2.20462262))})).filter(v=>v.loads.length).map(v=>({t:v.t,max:Math.max(...v.loads)}));
 const best=Math.max(...values.map(v=>v.max)),fmt=v=>Number(v.toFixed(1));
 return `<div class="summary"><div><h1>Progress</h1><p class="details">${s.history.length} workout${s.history.length===1?'':'s'} · ${all.length} set${all.length===1?'':'s'}</p></div></div>
 <div class="list"><section class="panel stack"><h2>Best load per workout</h2><select id="chart" aria-label="Exercise history">${keys.map(k=>`<option value="${k}" ${chartKey===k?'selected':''}>${exercises[k.split(':')[1]][0]} · ${k.split(':')[0]}</option>`).join('')}</select>
 <div class="chart">${values.slice(0,6).reverse().map(v=>`<div class="bar">${fmt(v.max)}<svg height="${Math.max(2,Math.round(93*v.max/(best||1)))}"><rect width="100%" height="100%" rx="3" fill="#295fe8"/></svg>${date(v.t)}</div>`).join('')}</div>
 <p>Personal best · ${fmt(best)} ${s.unit} · Latest ${fmt(values[0].max)} ${s.unit}</p>
 <small>Last six sessions here. Dumbbell loads are per hand. Each station has separate records.</small></section>
 <section class="panel stack"><h2>History</h2>${s.history.map((h,i)=>btn(`<span class="grow">${esc(h.name)}<br><small>${date(h.end)} · ${h.logs.length} sets</small></span>`+icon('right'),'history:'+i,'action item')).join('')}</section></div>`;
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
 case 'demo':s.demo=!s.demo;render();gym();return;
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
 case 'report':s.notes[a]=$('notes').value;s.reports[a]={state:b,time:Date.now()};render();station(a,c||undefined);return;
 case 'place':placeStation(a,$('notes').value);return;
 case 'move':s.notes[a]=$('notes').value;
  if(s.coordinates&&s.slots.indexOf(a)!==+$('pos').value){
   delete s.coordinates[a];delete s.coordinates[s.slots[+$('pos').value]];
  }
  move(s,a,+$('pos').value);level=levelOf(a);tab=0;notice('Local map updated');break;
 case 'busy':s.reports[a]={state:'busy',time:Date.now()};render();choices(+b);return;
 case 'alts':choices(i);return;
 case 'swap':if(swap(s,i,b,c)){focusItem(i);notice('Swapped for today · '+b);}else notice('Availability changed. Try another station.');break;
 case 'later':if(next(i)===i||focus===i)notice('No other unfinished exercise.');break;
 case 'restore':s.items=structuredClone(s.plans[s.selected].items);focusItem(0);break;
 case 'start':s.started=Date.now();focusItem(0);if(blocked(s.items[0].id))choices(0);render();return;
 case 'log':logSet(i);return;
 case 'review':review(i);return;
 case 'undo':focusItem(s.logs[i].index);s.logs.splice(i,1);s.rest=0;break;
 case 'more':s.rest+=30000;save();timer();return;
 case 'skip':s.rest=0;save();timer();return;
 case 'end':dialog('End workout?',`<p>${s.logs.length} of ${total()} sets logged. ${s.logs.length?'Only completed sets will be saved.':'No sets will be saved.'}</p>${btn(s.logs.length?'Save workout':'End without saving','finish','primary')}${btn('Keep training','close','outline')}`);return;
 case 'finish':if(s.logs.length){finish(s);tab=2;chartKey='';}else{s.started=0;s.rest=0;s.items=structuredClone(s.plans[s.selected].items);}focusItem(0);window.scrollTo(0,0);break;
 case 'history':{const h=s.history[i];dialog(h.name,`<p>${new Date(h.started).toLocaleString()} · ${Math.max(1,Math.round((h.end-h.started)/60000))} min</p>`+h.logs.map(l=>`<div class="line"><strong>${itemName(l)} · ${l.id}</strong><div>${logged(l)}</div></div>`).join(''));return;}
 case 'edit':editor=i<0?{name:'',items:[],index:-1}:{...structuredClone(s.plans[i]),index:i};edit();return;
 case 'append':editor.items.push({id:'R1',ex:'squat',sets:3,reps:8});edit();sheet.scrollTop=sheet.scrollHeight;return;
 case 'remove':editor.items.splice(i,1);edit();return;
 case 'raise':editor.items.splice(i-1,0,...editor.items.splice(i,1));edit();return;
 case 'saveplan':{
  if(!editor.name.trim()||!editor.items.length||sheet.querySelector(':invalid')){$('error').textContent='Enter a name, at least one exercise, 1–20 sets and 1–999 reps.';return;}
  const k=editor.index<0?s.plans.length:editor.index;
  s.plans[k]={name:editor.name.trim(),items:editor.items};
  if(!s.started){s.selected=k;s.items=structuredClone(editor.items);tab=0;focusItem(0);}break;
 }
 case 'select':s.selected=i;s.items=structuredClone(s.plans[i].items);focusItem(0);tab=0;window.scrollTo(0,0);break;
 case 'add':large=false;s.items.push({id:a,ex:b,sets:3,reps:8});focusItem(s.items.length-1);tab=0;notice('Added for today');break;
 }
 sheet.close();render();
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
let stateKey='';
setInterval(()=>{
 timer();
 const key=defaults.map(id=>status(s,id)).join();
 if(sheet.open)return;
 if(stateKey&&stateKey!==key&&tab===0)render(centerPoint());
 stateKey=key;
},1000);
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
  ${native?btn('Start iPhone walkthrough','walk:start','primary'):'<p>Use the Optiyou iPhone build to capture a walkthrough. This browser can open an exported survey.</p>'}
  ${btn('Try a sample walkthrough','walk:example','outline')}
  <label>Open an Optiyou survey<input id="walkFile" type="file" accept="application/json,.json"></label><p id="fileError" role="alert"></p>
  ${walks.map((run,i)=>btn(esc(run.zone)+' · L'+run.level+' · '+run.pins.length+' entries','walk:show:'+i,'outline')).join('')}
  <div class="soft"><strong>Cloverdale · City reference</strong><p>Surrey’s 2025 maintenance list totals 114 items across 38 categories. Some entries are parts of a shared machine. Check each one on site.</p></div>
  ${btn('See maintenance checklist','walk:catalog','outline')}
  ${link('https://www.surrey.ca/sites/default/files/media/tender_docs/ADD%202021-031%20-%20Addendum%20No.%202.pdf#page=90','2010 floor plans · pages 90–92')}
  <small>For context only. Equipment positions need a current walkthrough.</small>`);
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
function mapGraphic(run){
 const {project}=GymScan.geometry(run);
 const path=points=>points.map(p=>project(p).join(',')).join(' ');
 return `<svg id="walkMap" viewBox="0 0 360 270" role="img" aria-label="Draft showing path, detected surfaces and numbered equipment" width="100%">
 <rect width="360" height="270" rx="12" fill="#f0f1f3"/>
 ${run.planes.map(pair=>`<polyline points="${path(pair)}" stroke="#565a61" stroke-width="4" stroke-linecap="round"/>`).join('')}
 <polyline points="${path(run.path)}" fill="none" stroke="#245fe5" stroke-width="2" stroke-dasharray="4 3"/>
 ${run.pins.map((p,i)=>{if(!p.point)return '';const [x,y]=project(p.point);return `<g transform="translate(${x} ${y})" data-act="walk:edit:${walks.indexOf(run)}:${i}"><circle r="11" fill="${p.verified?'#9dccff':'#ffd180'}" stroke="#1c2537"/><text text-anchor="middle" y="4" font-size="11" font-weight="bold">${i+1}</text></g>`;}).join('')}</svg>`;
}
function showWalk(i,place=-1){
 const r=walks[i];
 dialog(r.zone,`<p>Level ${r.level} · ${date(r.date)} · ${r.pins.filter(p=>p.verified).length} of ${r.pins.length} checked</p>
 ${place>=0?'<b>Tap a position on the map for entry '+(place+1)+'</b>':''}
 ${mapGraphic(r)}
 <small>Dashed line = walk. Grey lines = vertical surfaces, including possible mirrors. Amber = review. Blue = checked. This is a local sketch of one pass.</small>
 ${place>=0?btn('Cancel placement','walk:show:'+i,'outline'):`
 ${r.pins.map((p,j)=>btn('<span class="grow">'+(j+1)+'. '+esc([p.type,p.make,p.model].filter(Boolean).join(' · ')||'Unidentified machine')+'<br><small>'+Math.floor(p.seconds)+'s · '+(p.point?'On map':'Position unknown')+' · '+(p.verified?'Checked':esc(p.basis))+'</small></span>'+icon('right'),'walk:edit:'+i+':'+j,'action item')).join('')||'<p>No labels recognised. Add equipment manually or scan the plates more closely.</p>'}
 ${btn('Add missing machine','walk:add:'+i,'outline')}
 ${btn('Export survey JSON','walk:export:'+i,'primary')}
 ${btn('All surveys','walk:list','outline')}${btn('Delete draft','walk:remove:'+i,'tiny')}`}`);
 if(place>=0)$('walkMap').onclick=e=>{
  e.stopPropagation();
  const svg=$('walkMap'),matrix=svg.getScreenCTM(); if(!matrix)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  const {project,k}=GymScan.geometry(r),origin=project([0,0]);
  const next=structuredClone(walks),pin=next[i].pins[place];
  pin.point=[(p.x-origin[0])/k,(p.y-origin[1])/k];pin.verified=false;
  if(persistWalks(next))editWalkPin(i,place);else dialog('Unable to save','Check device storage.');
 };
}
function editWalkPin(i,j){
 const p=walks[i].pins[j];
 dialog('Equipment '+(j+1),`
  <p>${esc(p.basis)} · ${p.sightings} sightings · ${Math.floor(p.seconds)}s</p>
  <small>Read the actual plate before confirming. A series name, QR sticker or similar shape alone cannot verify an exact model. Leave unknown fields empty.</small>
  ${['type','make','model'].map((key,k)=>`<label>${['Equipment type','Manufacturer','Model'][k]}<input id="pin-${key}" maxlength="85" value="${esc(p[key])}"></label>`).join('')}
  <label>Link to a workout station<select id="pin-station" ${walks[i].example?'disabled':''}><option value="">Unlinked</option>
  ${defaults.map(id=>`<option value="${id}" ${id===p.station?'selected':''}>${id} · ${stations[id][0]}</option>`).join('')}</select></label>
  <small>${walks[i].example?'Sample entries cannot be linked to workout stations.':'A checked link adds this equipment’s details to its station guide. It leaves the workout layout unchanged.'}</small>
  <label class="flex"><input type="checkbox" id="pin-check" ${p.verified?'checked':''}> I checked this entry on site</label>
  <p role="alert" id="walkError"></p>
  ${btn('Save entry','walk:save:'+i+':'+j,'primary')}${btn('Save and place on map','walk:place:'+i+':'+j,'outline')}
  ${btn('Back to map','walk:show:'+i)}${btn('Remove duplicate','walk:drop:'+i+':'+j,'tiny')}`);
}
function walkAction(name,x,y){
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
 if(name==='edit'){editWalkPin(i,j);return;}
 if(name==='export'){
  const json=JSON.stringify({format:'optiyou-walk-1',run:r});
  if(native){native.postMessage({kind:'walkExport',json});return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download='Optiyou-walk.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return;
 }
 if(name==='remove'||name==='drop'){
  dialog(name==='remove'?'Delete this draft?':'Remove this entry?',btn('Confirm deletion','walk:'+(name==='remove'?'delete':'erase')+':'+i+':'+j,'primary')+btn('Cancel','walk:show:'+i,'outline'));return;
 }
 const next=structuredClone(walks),draft=next[i];
 if(name==='add')draft.pins.push({type:'',make:'',model:'',basis:'Manual',point:null,seconds:0,verified:false,station:'',sightings:0});
 if(name==='delete')next.splice(i,1);
 if(name==='erase')draft.pins.splice(j,1);
 if(name==='save'||name==='place'){
  const p=draft.pins[j];
  for(const key of ['type','make','model'])p[key]=$('pin-'+key).value.trim();
  p.verified=$('pin-check').checked;p.station=r.example?'':$('pin-station').value;
  if(p.verified&&!p.type){$('walkError').textContent='Enter an equipment type first.';return;}
  if(p.verified&&p.station&&next.some(run=>run.pins.some(a=>a!==p&&a.verified&&a.station===p.station))){
   $('walkError').textContent='That station already has a checked entry. Unlink it first.';return;
  }
 }
 if(!persistWalks(next)){dialog('Unable to save','Check device storage.');return;}
 if(name==='delete')walkLibrary();
 else if(name==='add')editWalkPin(i,draft.pins.length-1);
 else showWalk(i,name==='place'?j:-1);
}
