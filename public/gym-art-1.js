'use strict';
const icons={
 workout:'M2 10v4M5 7v10M8 5v14M8 12h8M16 5v14M19 7v10M22 10v4',
 plan:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
 trends:'M3 21v-7h4v7M10 21V9h4v12M17 21V3h4v18',
 pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',up:'m6 15 6-6 6 6',
 edit:'m3 21 5-1L21 7l-4-4L4 16zM14 6l4 4',swap:'M3 8h17l-4-4M21 16H4l4 4',
 close:'M6 6l12 12M18 6 6 18',plus:'M4 12h16M12 4v16',tick:'m4 12 5 5L20 6',
 info:'M12 11v6m0-10v.4M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 alert:'M12 3 1 21h22zM12 10v4m0 3v.3',play:'M6 3v18l15-9z'
};
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const rect=(x,y,w,h,fill='#858981',r=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const circle=(x,y,r,fill='#5d615c')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line=(d,w=1.3,c='#252b25')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pad=(x,y,w,h)=>rect(x,y,w,h,'#444942',3)+line('M'+(x+2)+' '+(y+h-3)+'v-'+(h-6)+'q0-1 2-1h'+(w-6),1,'#949792');
const mirrored=part=>part+'<g transform="translate(80 0) scale(-1 1)">'+part+'</g>';
const bar=rect(3,40,74,3,'#c4c8c1')+mirrored(rect(9,32,4,19,'#555a52')+rect(14,29,4,25,'#373b35')+rect(18,37,3,9));
const feet=rect(26,67,28,4)+rect(38,12,4,55);
const bell=(x,y)=>`<g transform="translate(${x} ${y})">`+rect(-8,-1,16,2)+rect(-7,-5,4,10,'#3d403c')+rect(3,-5,4,10,'#3d403c')+'</g>';
const tower=rect(22,5,36,4)+rect(22,65,36,4)+mirrored(rect(24,4,4,68,'#b5bab0')+circle(26,8,3)+rect(20,65,9,5))+rect(31,9,18,55,'#d4d8cf')+line('M40 8v52M34 8v53M46 8v53')+times(8,i=>rect(32,42+i*2.6,16,2.5,'#535650',0));
const rack=rect(19,8,42,4)+rect(19,61,42,4)+mirrored(rect(18,5,5,65,'#959c90')+times(11,i=>circle(20.5,10+i*5,.65))+rect(16,66,9,4)+rect(16,4,9,4));
const bench=feet+pad(31,7,18,41)+pad(31,50,18,13);
const art={
 rack:rack+bar, cable:tower+mirrored(circle(33,10,4)+line('M33 14 18 49')+rect(15,48,5,8)),
 bells:rect(10,15,60,45)+times(3,j=>times(3,i=>bell(20+20*i,22+j*15))),
 bench:bench+times(3,i=>bell(15,20+i*14)),
 press:bench+mirrored(line('M33 10H18v32h7',4)+rect(14,29,7,20,'#333931')+circle(18,11,3)),
 row:feet+rect(25,7,30,10)+rect(32,9,16,31)+mirrored(rect(15,29,22,4)+pad(10,26,14,9))+pad(29,45,22,15)+rect(21,61,38,3),
 leg:feet+rect(21,5,38,16,'#545851')+mirrored(rect(25,24,4,40)+rect(19,53,8,4))+pad(29,38,22,22)+pad(25,59,30,8),
 mat:rect(16,6,48,62,'#98afa6',4)+rect(20,10,40,54,'#cad7cb',3),
 rig:rack+mirrored(rect(7,10,9,53)+circle(12,13,6)+circle(12,60,6)+line('M24 12l11 30-5 4h10l-5-4',2)),
 lat:feet+pad(28,46,24,17)+rect(28,7,24,12)+rect(36,7,8,25)+line('M10 24l9-6h42l9 6',4)+mirrored(pad(21,36,17,7)),
 tread:rect(18,6,44,66)+pad(23,11,34,56)+rect(17,9,46,10)+pad(32,8,16,10)+mirrored(rect(17,17,4,23)),
 bike:feet+rect(35,13,10,40)+pad(29,44,22,16)+line('M22 21V9h36v12M26 35h28',4)+mirrored(rect(21,29,8,13)),
 elliptical:feet+mirrored(pad(18,24,14,39)+line('M25 24V7h4',4))+pad(34,6,12,15),
 arm:feet+pad(27,48,26,15)+circle(40,21,15)+line('M12 26h56',4)+mirrored(pad(12,20,8,15)),
 steps:rect(18,7,44,61)+times(6,i=>rect(23,12+i*9,34,7,'#43483f'))+pad(31,6,18,11),
 straps:line('M18 8h44M40 8 20 60h12l-8-10M40 8l20 52H48l8-10',4),
 balls:times(3,i=>circle(26+i*14,19+i%2*22,11)+circle(23+i*14,16+i%2*22,3,'#979c91')),
 bands:times(3,i=>rect(16+i*13,11,11,55,'none',6))
};
function machine(k){return `<svg class="machine" viewBox="0 0 80 76" stroke="#20261f" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true">${art[k]}</svg>`;}
function walls(){
 const plant=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#415327">${circle(0,4,12,'#eeeae0')}${times(9,i=>`<ellipse rx="4.5" ry="${11+i%3*2}" cy="-6" transform="rotate(${40*i})" fill="${i%2?'#90bc2b':'#67981e'}"/>`)}</g>`;
 return `<svg class="walls" viewBox="0 0 760 540" aria-hidden="true">
 <defs><pattern width="20" height="20" id="tile" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#a6b29b" opacity=".19"/></pattern></defs>
 <path fill="#dce3cf" d="M8 22H750V522H8z"/><path fill="url(#tile)" d="M8 22H750V522H8z"/>
 <path fill="#f4f6e9" opacity=".72" d="M352 18h56v506h-56zM32 194h704v9H32zM32 341h704v9H32z"/>
 <path d="M352 17v510m56-510v510M36 198H730M36 345H730" stroke="white" stroke-width="2" stroke-dasharray="6 4"/>
 <g stroke="#222b24" stroke-width="1.5">
 <path d="M345 20H44V31H10V510H44V522H350M415 20H740V82H751V459H740V522H410" stroke="#2e3732" stroke-width="10" fill="none"/>
 <path d="M14 40 42 66V475L14 502Z" fill="#e3f2ec"/>${times(6,i=>line('M14 '+(44+i*91)+'L42 '+(69+i*81),3))}
 <path d="M348 20v31q32 0 32-31q0 31 32 31V20M350 522v-30q30 0 30 30q0-30 30-30v30" fill="#f7f8ed"/>
 ${times(2,j=>`<g transform="translate(${120+385*j} 40)">${rect(-12,0,125,14)}${times(6,i=>bell(i*20,7))}</g>`)}
 ${plant(64,64)+plant(63,199)+plant(63,345)+plant(65,486)+plant(723,481)}
 ${times(2,j=>`<g transform="translate(${120+390*j} 493)">${rect(-16,0,131,6)}${times(6,i=>circle(i*20,-6,8)+circle(i*20,-6,2,'#c8cec4'))}</g>`)}
 </g></svg>`;
}
