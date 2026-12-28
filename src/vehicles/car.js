import * as T from 'three';
import {high} from '../core/quality.js';
import {V,$,ren,scene,cam,tex,noise,M} from '../core/engine.js';
export function car(color,type=0,wing=0,lt=0){const c=new T.Group();
const paint=new (high?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({color,metalness:.75,roughness:.3,...(high?{clearcoat:1,clearcoatRoughness:.06}:{})});
const rimMat=M({color:0x0a1018,metalness:1,roughness:.2});
const glass=M({color:0x0a1018,metalness:1,roughness:.05}),black=M({color:0x0c0c0e,roughness:.7}),chrome=M({color:0xdddddd,metalness:1,roughness:.2});
function side(pts,w,mat){const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelSize:.09,bevelThickness:.12,bevelSegments:3});g.translate(0,0,-w/2);g.rotateY(-Math.PI/2);const m=new T.Mesh(g,mat);m.castShadow=true;c.add(m)}
side([[[-2.2,.35],[2.2,.35],[2.3,.65],[1.9,.85],[.8,.95],[-1.6,1.05],[-2.25,1]],[[-2.2,.35],[2.15,.35],[2.3,.55],[1.6,.82],[.7,.95],[-1.5,1.05],[-2.15,.95]],[[-2.4,.38],[2.4,.38],[2.45,.9],[.8,1],[-2.4,1]],[[-2.3,.32],[2.35,.32],[2.4,.45],[1,.85],[.2,.98],[-1.4,1.1],[-2.3,.9]],[[-2.3,.38],[2.25,.38],[2.35,.8],[1.3,.98],[-1.5,1.05],[-2.3,.92]]][type],1.75,paint);
side([[[-1.45,1],[-.85,1.45],[.2,1.45],[.95,.95]],[[-1.6,1],[-.7,1.4],[0,1.42],[1,.92]],[[-1.7,.98],[-.9,1.38],[.25,1.38],[.8,.98]],[[-1.3,1],[-.4,1.32],[.4,1.3],[1.35,.82]],[[-1.55,1],[-.95,1.46],[.35,1.46],[1.15,.96]]][type],1.4,glass);
side([[-.7,1.3],[-.4,1.38],[.1,1.38],[.35,1.28]],type==3?1:1.38,paint);
function box(w,h,d,x,y,z,m){const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);c.add(b)}
const tl=new T.MeshBasicMaterial({color:0xff1a10});if(lt==1)box(1.5,.07,.05,0,.82,-2.45,tl);for(const x of[-.6,.6]){if(lt!=1)box(lt?.18:.55,lt?.26:.11,.05,x,.8,-2.45,tl);box(.42,.12,.05,x,.68,2.4,new T.MeshBasicMaterial({color:0xfff6dd}));box(.22,.22,.2,x*.8,.45,-2.33,chrome)}
c.mats={paint,glass,rim:rimMat};c.wheels=[];c.front=[];const rim=new T.CylinderGeometry(.3,.3,.36,20),ty=new T.CylinderGeometry(.44,.44,.34,24),arch=new T.TorusGeometry(.49,.08,6,16,Math.PI);
for(const x of[-.95,.95]){for(const z of[-1.45,1.45]){const piv=new T.Group(),w=new T.Group();for(const[g,m]of[[ty,black],[rim,rimMat]]){const o=new T.Mesh(g,m);o.rotation.z=Math.PI/2;w.add(o)}
for(let k=0;k<5;k++){const sp=new T.Mesh(new T.BoxGeometry(.39,.29,.06),chrome),a=k*Math.PI*.4;sp.position.set(0,Math.cos(a)*.14,Math.sin(a)*.14);sp.rotation.x=a;w.add(sp)}
piv.add(w);piv.position.set(x,.44,z);c.add(piv);c.wheels.push(w);if(z>0)c.front.push(piv);const f=new T.Mesh(arch,paint);f.rotation.y=Math.PI/2;f.position.set(x*1.02,.44,z);c.add(f)}
box(.28,.16,.2,x*1.08,1.08,.75,paint);box(.08,.12,2,x*.98,.4,0,black)}
box(1,.2,.06,0,.5,2.38,black);box(1.7,.07,.3,0,.3,2.25,black);box(.5,.16,.03,0,.6,-2.47,chrome);
scene.add(c);return c}
