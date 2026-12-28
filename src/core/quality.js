// First run on a touch phone starts on LOW for smooth play.
const first=globalThis.matchMedia?.('(pointer:coarse)').matches?'low':'high';
let level=first;
try{level=localStorage.getItem('midnight-run-quality')||first}catch(e){}
export const high=level==='high';
export function toggleQuality(){
  try{localStorage.setItem('midnight-run-quality',high?'low':'high')}catch(e){}
  location.reload();
}
