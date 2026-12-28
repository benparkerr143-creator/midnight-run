import * as T from 'three';
import {V,$,ren,scene,cam,tex,noise,M} from '../core/engine.js';
import {curve,N,W,P,D,S} from '../world/track.js';
import {K,control} from '../core/controls.js';
import {CARS,models,me,traffic} from '../vehicles/fleet.js';
import {sparks,smoke,carEffects,crashDebris,celebrate} from './effects.js';
import {crashSound,engineSound} from '../audio/sound.js';
export {me,state,head,vel,shake,sel,drift};
let drift=0,score=0;
let pos,head,vel,idx,nos,time,state='menu',count,vx,vz,st,dmg,shake,gear,auto=true,cool=0,flash=0,sel=0,rivals=[];
function place(o,i){o.c.position.copy(P[i]).addScaledVector(S[i],o.lat);o.c.rotation.y=Math.atan2(D[i].x,D[i].z)}
function reset(){score=drift=cool=flash=0;[me,...rivals].forEach((o,n)=>{const i=n?n*4+1:2;o.d=i;o.v=0;place(o,i)});traffic.forEach(o=>{o.d=o.s;o.v=o.top;place(o,o.s)});idx=2;pos=me.c.position.clone();head=me.c.rotation.y;vel=0;nos=1;time=0;count=3.5;vx=vz=st=dmg=shake=gear=0;[...rivals,...traffic].forEach(o=>{o.off=V(0,0,0);o.k=V(0,0,0);o.yaw=o.spin=0})}
export function pick(n){sel=(n+10)%10;const a=CARS[sel];me.c=models[sel];const up=me.c.up||{};me.top=a[5]+(up.engine||0)*2;me.acc=a[6]+(up.turbo||0)*1.5;
rivals=[1,2].map(k=>({c:models[(sel+k)%10],lat:k>1?-2.5:2.5,top:a[5]-12+k*3}));
models.forEach(c=>c.visible=c===me.c||rivals.some(r=>r.c===c));state='menu';reset();
$('name').textContent=a[0];$('ts').style.width=a[5]/.66+'%';$('ac').style.width=a[6]/.24+'%'}
pick(0);

function crash(power,p){if(power<3||cool>0)return;cool=.25;flash=.8;dmg=Math.min(100,dmg+power*.6);shake=Math.min(.9,power/25);sparks.emit(p,Math.min(40,power*2|0),12);smoke.emit(p,6,4);crashDebris(p,power);
try{navigator.vibrate(Math.min(200,power*8))}catch(e){}
crashSound(power)}
const GR=[.2,.36,.52,.68,.84,1],PULL=[1.6,1.4,1.2,1,.85,.72];
export function shift(n){gear=Math.max(0,Math.min(5,gear+n))}
export function step(dt){
const go=count<=0;count-=dt;if(go)time+=dt;cool-=dt;flash-=dt;
$('msg').textContent=flash>0?'CRASH!':count>.5?Math.ceil(count-.5):count>-.5?'GO!':'';
const boost=go&&K.N&&nos>0;nos=Math.max(0,Math.min(1,nos+dt*(boost?-.35:.06)));
let fx=Math.sin(head),fz=Math.cos(head),vf=vx*fx+vz*fz,vs=vx*fz-vz*fx,rpm=0;
if(go){const top=(me.top+(boost?18:0))*(1-dmg*.0015),rev=vf<.5&&K.B;
rpm=Math.max(0,vf)/(GR[gear]*top);
if(auto){if(rpm>.93&&gear<5)gear++;else if(rpm<.55&&gear>0)gear--}
if((K.G||boost)&&rpm<1)vf+=(me.acc+(boost?13:0))*PULL[gear]*(rpm<.35&&gear>1?.35:1)*dt*(1-Math.max(0,vf)/(top*1.08));
if(rev)vf=Math.max(-10,vf-9*dt);else if(K.B)vf=Math.max(0,vf-(36+(me.c.up?.brakes||0)*6)*dt);
vf-=(vf*.07+vf*Math.abs(vf)*.0006+(rpm>1.02?14:0))*dt;
vs*=Math.exp(-(K.H?1.1:Math.abs(vs)>4?3.2:8)*dt);if(K.H)vf*=1-.25*dt;
if(!K.H&&Math.abs(vs)>2&&vf>8)head+=Math.atan2(vs,vf)*1.2*dt;
const target=Math.max(-1,Math.min(1,(K.L?1:0)-(K.R?1:0)-control.wheel));st+=(target-st)*Math.min(1,9*dt);
head+=st*dt*Math.max(-1,Math.min(1,vf/11))*(2-Math.min(Math.abs(vf),75)/55)*(K.H?1.5:1)}
vx=fx*vf+fz*vs;vz=fz*vf-fx*vs;pos.x+=vx*dt;pos.z+=vz*dt;
let best=idx,bd=1e9;for(let k=-12;k<=12;k++){const j=(idx+k+N)%N,d=P[j].distanceToSquared(pos);if(d<bd){bd=d;best=j}}
let delta=best-idx;if(delta>N/2)delta-=N;if(delta<-N/2)delta+=N;me.d+=delta;idx=best;
const off=pos.clone().sub(P[idx]).dot(S[idx]),lim=W+.8;
if(Math.abs(off)>lim){const side=Math.sign(off),n=S[idx],vn=(vx*n.x+vz*n.z)*side;pos.addScaledVector(n,side*lim-off);if(vn>0){vx-=n.x*side*vn*1.3;vz-=n.z*side*vn*1.3;vx*=.9;vz*=.9;crash(vn,pos)}}
const len=curve.getLength()/N;
for(const r of[...rivals,...traffic]){if(go){r.v+=(r.top-r.v)*dt*.45;r.d+=r.v*dt/len}const i=Math.floor(r.d)%N;place(r,i);r.c.position.addScaledVector(D[i],len*(r.d%1)).add(r.off);
r.off.addScaledVector(r.k,dt);r.k.multiplyScalar(Math.exp(-2*dt));r.off.multiplyScalar(Math.exp(-.4*dt)).clampLength(0,7);r.yaw=(r.yaw+r.spin*dt)*Math.exp(-.7*dt);r.spin*=Math.exp(-2*dt);r.c.rotation.y+=r.yaw;
r.c.wheels.forEach(w=>w.rotation.x+=r.v*dt/.44);
const gap=pos.clone().sub(r.c.position);gap.y=0;const g=gap.length();if(g<3&&g>0){const n=gap.normalize();pos.addScaledVector(n,3-g);
const rv=(vx-D[i].x*r.v-r.k.x)*n.x+(vz-D[i].z*r.v-r.k.z)*n.z;if(rv<0){vx-=n.x*rv*.7;vz-=n.z*rv*.7;r.k.addScaledVector(n,rv*.9);r.spin+=(Math.random()-.5)*-rv*.5;r.v*=.7;crash(-rv,r.c.position)}}}
vel=vx*Math.sin(head)+vz*Math.cos(head);
drift=vf>8?Math.atan2(vs,vf):0;if(go&&vf>10&&Math.abs(vs)>4)score+=Math.abs(vs)*vf*dt*.1;
if(me.c.parts)me.c.parts.flame.visible=!!boost&&Math.random()>.2;
const slip=go&&Math.abs(vel)>8&&(Math.abs(vs)>3||K.H);if(slip)smoke.emit(pos,1,2);
if(dmg>50&&Math.random()<.3)smoke.emit(pos,1,1);
sparks.up(dt);smoke.up(dt);carEffects(pos,head,!!boost,!!K.G,Math.abs(vel));
me.c.position.copy(pos);me.c.rotation.y=head;me.c.front.forEach(w=>w.rotation.y=st*.45);me.c.wheels.forEach(w=>w.rotation.x+=vel*dt/.44);
$('wheel').style.transform=`rotate(${-st*110}deg)`;
const place_=1+rivals.filter(r=>r.d>me.d).length,lap=Math.max(1,Math.floor(me.d/N)+1);
$('info').textContent=`Lap ${Math.min(lap,3)}/3\nPosition ${place_}/3\nTime ${time.toFixed(1)}s\nDamage ${Math.round(dmg)}%\nDrift ${Math.round(score)}`;
const m=$('map').getContext('2d'),mx=p=>[p.x*.27+8,p.z*.2+72];m.clearRect(0,0,110,110);m.strokeStyle='#E6DFCC';m.lineWidth=3;m.beginPath();P.forEach(p=>m.lineTo(...mx(p)));m.closePath();m.stroke();
[...rivals,me].forEach(o=>{m.fillStyle=o===me?'#ff3b30':'#4B8585';m.beginPath();m.arc(...mx(o.c.position),4,0,7);m.fill()});
$('v').textContent=Math.round(Math.abs(vel)*3.6);$('gear').textContent=vel<-.5?'R':gear+1;$('nos').style.width=nos*100+'%';
if(me.d>=N*3){state='done';celebrate(pos);$('start').style.display='flex';$('start').querySelector('p').textContent=`Aap ${place_} number par aaye. Time: ${time.toFixed(1)}s`;$('go').textContent='Dobara race karein'}
engineSound(slip,rpm,K.G,state==='race');
}
export function start(){reset();state='race';$('start').style.display='none'}
export function toggleAuto(){auto=!auto;return auto}
export function decayShake(dt){shake*=Math.exp(-6*dt)}
