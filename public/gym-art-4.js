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
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
Object.assign(icons,{
 expand:'M14 4h6v6M20 4l-6 6M10 20H4v-6m0 6 6-6',
 minus:'M5 12h14',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
});
const arc="M2 85 14 69C6 33 50 3 81 19L63 31C44 28 28 44 30 63Z";
const mark='<svg aria-hidden="true" viewBox="0 9 100 82"><path d="'+arc+'"/><path transform="rotate(180 50 50)" d="'+arc+'"/></svg>';
const product=id=>'<span aria-hidden="true" class="art model-'+id+'"></span>';
