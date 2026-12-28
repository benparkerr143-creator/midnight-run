import * as T from 'three';
import {V,$,ren,scene,cam,tex,noise,M} from '../core/engine.js';
import {curve,N,W,P,D,S} from '../world/track.js';
function ribbon(a,b,y,mat,uvLen){const pos=[],uv=[],ix=[];for(let i=0;i<=N;i++){const k=i%N;for(const o of[a,b]){const p=P[k].clone().addScaledVector(S[k],o);pos.push(p.x,y,p.z);uv.push(o===a?0:1,i/uvLen)}if(i<N){const j=i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();mat.side=T.DoubleSide;const m=new T.Mesh(g,mat);m.receiveShadow=true;scene.add(m);return m}
export const road=ribbon(-W,W,.02,M({map:tex(256,256,g=>{noise(g,256,'#292B2D',.09);g.fillStyle='#E6DFCC';g.fillRect(6,0,5,256);g.fillRect(245,0,5,256);g.fillStyle='#E6DFCC';g.fillRect(126,0,4,130)},1,1),roughness:.55,metalness:.15}),6);
for(const s of[-1,1]){ribbon(s*W,s*(W+.5),.04,M({color:0x17191b}),4);ribbon(s*(W+.5),s*(W+6),.06,M({map:tex(64,64,g=>{noise(g,64,'#77736C',.08);g.strokeStyle='#49382F';g.strokeRect(0,0,64,64)},4,1),roughness:.9}),2)}
const ground=new T.Mesh(new T.PlaneGeometry(2000,2000),M({color:0x45423d,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const unit=new T.BoxGeometry(1,1,1),bins=new Map(),O=new T.Object3D();
const mat=c=>M({color:c,roughness:.8}),facade=c=>M({roughness:.85,map:tex(128,256,g=>{noise(g,256,c,.07);for(let y=12;y<200;y+=38)for(let x=10;x<120;x+=30){g.fillStyle='#B6A18A';g.fillRect(x-2,y-4,22,30);g.fillStyle=Math.random()<.2?'#D5B77E':'#27333d';g.fillRect(x,y,18,24);g.fillStyle='#E6DFCC';g.fillRect(x,y+11,18,2)}g.fillStyle='#17191B';g.fillRect(0,215,128,41);g.fillStyle='#D5B77E';for(let x=6;x<120;x+=42)g.fillRect(x,222,32,30)},1,1)});
const brick=facade('#873F32'),stone=facade('#B6A18A'),dark=facade('#49382F'),iron=mat(0x17191b),red=mat(0x701f2d),teal=mat(0x4b8585),trim=mat(0xb6a18a),trunk=mat(0x49382f),leaf=mat(0x3f5138);
let base,ang;
function put(m,x,y,z,w,h,d){O.position.set(x,y,z).applyAxisAngle(V(0,1,0),ang).add(base);O.rotation.set(0,ang,0);O.scale.set(w,h,d);O.updateMatrix();if(!bins.has(m))bins.set(m,[]);bins.get(m).push(O.matrix.clone())}
const clear=p=>P.every(q=>q.distanceTo(p)>17)&&![-80,-220].some(z=>Math.abs(p.z-z)<16&&Math.abs(p.x)<55);
const diner=new T.MeshBasicMaterial({map:tex(256,64,g=>{g.fillStyle='#701F2D';g.fillRect(0,0,256,64);g.fillStyle='#E6DFCC';g.font='bold 42px serif';g.textAlign='center';g.fillText('DINER',128,47)},1,1)});
for(let i=0,n=0;i<N;i+=7)for(const s of[-1,1]){base=P[i].clone().addScaledVector(S[i],s*22);if(!clear(base))continue;n++;
ang=Math.atan2(-s*S[i].x,-s*S[i].z);const h=[18,24,32][n%3],m=[brick,stone,brick,dark][n%4];
put(m,0,h/2,0,14,h,12);put(trim,0,h,0,14.8,.8,12.8);put(n%2?red:teal,0,4,6.6,11,.25,1.4);
if(m===brick)for(let y=8;y<h-3;y+=5){put(iron,0,y,6.6,7,.15,1.3);put(iron,0,y+1,7.2,7,.08,.08);for(let x=-3.5;x<=3.5;x+=1.75)put(iron,x,y+.5,7.2,.06,1,.06)}
if(n%9===0)put(diner,0,5.2,6.2,8,1.8,.3)}
ang=0;for(let i=4;i<N;i+=11){const s=i%2?1:-1;base=P[i].clone().addScaledVector(S[i],s*(W+4));put(trunk,0,1.5,0,.3,3,.3);put(leaf,0,3.8,0,2.4,2,2.4);put(leaf,0,4.8,0,1.5,1.2,1.5)}
const green=new T.MeshBasicMaterial({color:0x35c070}),zebra=mat(0xe6dfcc);
for(const z of[-220,-80]){base=V(0,0,z);for(const s of[-1,1]){put(mat(0x292b2d),s*32,.04,0,46,.04,16);for(let x=-7;x<=7;x+=2)put(zebra,x,.04,s*10,1,.02,3);put(iron,s*11,3,s*10,.25,6,.25);put(iron,s*11,6,s*10,.7,1.6,.7);put(green,s*11,5.6,s*10,.75,.35,.75)}}
base=P[2];ang=Math.atan2(D[2].x,D[2].z);for(let x=-8;x<=8;x+=1)put(x%2?iron:zebra,x,.04,0,1,.02,1.5);
for(const[m,a]of bins){const g=new T.InstancedMesh(unit,m,a.length);a.forEach((x,i)=>g.setMatrixAt(i,x));g.frustumCulled=false;g.receiveShadow=true;scene.add(g)}
const pole=M({color:0x17191b}),lamp=new T.MeshBasicMaterial({color:0xd49a52});
for(let i=0;i<N;i+=22){const s=i%44?1:-1,p=P[i].clone().addScaledVector(S[i],s*(W+1.5));const a=new T.Mesh(new T.CylinderGeometry(.1,.16,6,6),pole);a.position.copy(p).setY(3);const b=new T.Mesh(new T.SphereGeometry(.35,8,8),lamp);b.position.copy(p).setY(6.2);scene.add(a,b)}
const gate=new T.Mesh(new T.BoxGeometry(W*2+5,1.4,.6),M({map:tex(128,16,g=>{for(let x=0;x<16;x++)for(let y=0;y<2;y++){g.fillStyle=(x+y)%2?'#E6DFCC':'#17191B';g.fillRect(x*8,y*8,8,8)}},1,1)}));gate.position.set(P[2].x,7,P[2].z);gate.rotation.y=ang;scene.add(gate);
