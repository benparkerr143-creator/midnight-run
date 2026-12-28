import {$,size} from '../core/engine.js';
import {K,control} from '../core/controls.js';
import {state,sel,pick,shift,start,toggleAuto} from '../race/race.js';
import {initAudio} from '../audio/sound.js';
export function initInput(toggleHood){
const map={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'G',ArrowDown:'B',' ':'N'};
addEventListener('keydown',e=>{if(map[e.key]){K[map[e.key]]=1;e.preventDefault()}if(e.key==='c')toggleHood()});
addEventListener('keyup',e=>{if(map[e.key])K[map[e.key]]=0});
const touch=e=>{if(state!=='race'||['cam','mode'].includes(e.target.id))return;e.preventDefault();if(e.type==='touchstart')for(const t of e.changedTouches){if(t.target.id==='U')shift(1);if(t.target.id==='Dn')shift(-1)}
const w=$('wheel').getBoundingClientRect(),cx=w.left+w.width/2,cy=w.top+w.height/2,hit=[...e.touches].find(t=>Math.hypot(t.clientX-cx,t.clientY-cy)<130&&!t.target.id.match(/^(U|Dn|H)$/));control.wheel=hit?Math.max(-1,Math.min(1,(hit.clientX-cx)/60)):0;
for(const id of 'GBNH'){const r=$(id).getBoundingClientRect(),on=[...e.touches].some(t=>t.clientX>r.left-12&&t.clientX<r.right+12&&t.clientY>r.top-12&&t.clientY<r.bottom+12);K[id]=on;$(id).classList.toggle('on',on)}};
for(const n of['touchstart','touchmove','touchend','touchcancel'])document.addEventListener(n,touch,{passive:false});
addEventListener('orientationchange',()=>setTimeout(size,400));
$('prev').onclick=()=>pick(sel-1);$('next').onclick=()=>pick(sel+1);
addEventListener('keydown',e=>{if(e.key==='e')shift(1);if(e.key==='q')shift(-1);if(e.key==='Shift')K.H=1});addEventListener('keyup',e=>{if(e.key==='Shift')K.H=0});
$('mode').onclick=()=>{$('mode').textContent=toggleAuto()?'AUTO':'MANUAL'};
$('cam').onclick=toggleHood;
const release=()=>{for(const k in K)K[k]=0;control.wheel=0;document.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'))};
addEventListener('blur',release);
for(const id of 'GBNH'){const b=$(id),set=v=>e=>{if(e.pointerType==='mouse'){K[id]=v;b.classList.toggle('on',!!v)}};b.onpointerdown=set(1);b.onpointerup=b.onpointerleave=set(0)}
$('go').onclick=()=>{release();initAudio();setTimeout(size,100);start()};

}
