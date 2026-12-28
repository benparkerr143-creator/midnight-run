import {high} from '../core/quality.js';
import * as T from 'three';
import {V,$,ren,scene,cam,tex,noise,M} from '../core/engine.js';
export function pool(color,size,op,grav){const n=90,a=new Float32Array(n*3).fill(-99),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const m=new T.Points(g,new T.PointsMaterial({color,size,transparent:true,opacity:op,depthWrite:false,map:tex(32,32,x=>{const r=x.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(0,0,32,32)},1,1)}));m.frustumCulled=false;scene.add(m);const v=[],life=[];let h=0;
return{emit(p,c,sp){while(c--){const i=h++%n;a.set([p.x,p.y+.5,p.z],i*3);v[i]=[(Math.random()-.5)*sp,Math.random()*sp*.6,(Math.random()-.5)*sp];life[i]=.7}},up(dt){for(let i=0;i<n;i++)if(life[i]>0){life[i]-=dt;v[i][1]-=grav*dt;for(let k=0;k<3;k++)a[i*3+k]+=v[i][k]*dt;if(life[i]<=0)a[i*3+1]=-99}g.attributes.position.needsUpdate=true}}}
export const sparks=pool(0xffa62b,.3,1,20),smoke=pool(0xcccccc,1.8,.3,-1);

// Extra particle systems. LOW graphics emits fewer particles.
const nitro=pool(0x55bbff,.55,.8,0),exhaust=pool(0x9a9a9a,.7,.22,-1.5),debris=pool(0x222226,.28,1,22),
  confetti=[0xffc233,0xff4fa3,0x39d5ff].map(c=>pool(c,.35,1,4));
export function carEffects(pos,head,boost,gas,speed){
  const back=pos.clone();back.x-=Math.sin(head)*2.6;back.z-=Math.cos(head)*2.6;back.y=-.05;
  if(boost)nitro.emit(back,high?3:1,1.6);
  else if(gas&&speed<25&&Math.random()<(high?.5:.2))exhaust.emit(back,1,1);
}
export function crashDebris(p,power){debris.emit(p,Math.min(high?30:10,power*1.5|0),10)}
export function celebrate(p){for(const c of confetti)c.emit(p,high?30:10,11)}
export function updateExtras(dt){for(const x of[nitro,exhaust,debris,...confetti])x.up(dt)}
