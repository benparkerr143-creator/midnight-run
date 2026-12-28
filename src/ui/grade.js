import {$} from '../core/engine.js';

// Screen-wide colour grade done with CSS, so it costs little and can't break the 3D shaders.
const LOOKS={
  CINEMATIC:{filter:'contrast(1.12) saturate(1.08) brightness(.98)',tint:'linear-gradient(#d49a52,#4b8585)',opacity:.35},
  VINTAGE:{filter:'sepia(.25) contrast(1.05) saturate(.9)',tint:'linear-gradient(#d5b77e,#873f32)',opacity:.3},
  NOIR:{filter:'grayscale(1) contrast(1.3) brightness(.95)',tint:'none',opacity:0},
  NATURAL:{filter:'none',tint:'none',opacity:0}
};
const KEY='midnight-run-look',names=Object.keys(LOOKS);
let current='CINEMATIC';
try{const s=localStorage.getItem(KEY);if(LOOKS[s])current=s}catch(e){}
function apply(canvas){
  const look=LOOKS[current];
  canvas.style.filter=look.filter;
  $('tint').style.background=look.tint;$('tint').style.opacity=look.opacity;
  $('grade').style.display=current==='NATURAL'?'none':'block';
  $('look').textContent='LOOK: '+current;
}
export function initGrade(canvas){
  apply(canvas);
  $('look').onclick=()=>{current=names[(names.indexOf(current)+1)%names.length];try{localStorage.setItem(KEY,current)}catch(e){}apply(canvas)};
}
