import * as T from 'three';
import {applyShadows} from './core/shadows.js';
import {models,traffic} from './vehicles/fleet.js';
import {applyHDRI} from './core/hdri.js';
import {applyReflection} from './world/reflection.js';
import {updateExtras} from './race/effects.js';
import {applyFog} from './world/fog.js';
import {initGrade} from './ui/grade.js';
import {applyPBR} from './core/pbr.js';
import {high,toggleQuality} from './core/quality.js';
import {$,V,ren,scene,cam} from './core/engine.js';
import {sky,sun} from './world/sky.js';
import './world/city.js';
import {me,state,head,vel,shake,drift,step,decayShake} from './race/race.js';
import {muteEngine} from './audio/sound.js';
import {initWorkshop} from './garage/workshop.js';
import {initInput} from './ui/input.js';
let hood=false;
addEventListener('contextmenu',e=>e.preventDefault());
initInput(()=>{hood=!hood});
initWorkshop();
applyHDRI();
applyPBR();
initGrade(ren.domElement);
applyFog();
applyReflection();
applyShadows([...models,...traffic.map(o=>o.c)]);
ren.setPixelRatio(Math.min(devicePixelRatio,high?1.25:1));
$('gfx').textContent='GRAPHICS: '+(high?'HIGH':'LOW');$('gfx').onclick=toggleQuality;
let last=0,cp=V(0,5,12);
function loop(t){const dt=Math.min((t-last)/1000,.05)||0;last=t;const tall=matchMedia('(orientation:portrait) and (pointer:coarse)').matches;if(tall)muteEngine();if(state==='race'&&!tall)step(dt);
const look=head+(hood?0:drift*.5),f=V(Math.sin(look),0,Math.cos(look)),p=me.c.position;
if(hood){cam.position.copy(p).addScaledVector(f,.5).setY(1.75);cp.copy(cam.position)}
else{const want=p.clone().addScaledVector(f,-5.4).setY(2.25);cp.lerp(want,1-Math.exp(-9*dt));if(!last||state==='menu')cp.copy(want);cam.position.copy(cp);if(shake>.01){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake;decayShake(dt)}}
cam.lookAt(p.x+f.x*8,1.3,p.z+f.z*8);if(state==='menu'){const a=head+2.3+t/6000;cam.position.set(p.x+Math.sin(a)*7,2.3,p.z+Math.cos(a)*7);cam.lookAt(p.x,.9,p.z)}
const fov=68+Math.max(0,vel-40)*.6;if(Math.abs(cam.fov-fov)>.1){cam.fov=fov;cam.updateProjectionMatrix()}
sky.position.copy(cam.position);sun.position.set(p.x+25,30,p.z-40);sun.target.position.copy(p);
if(document.body.classList.contains('garage'))cam.setViewOffset(innerWidth,innerHeight,innerWidth*.23,0,innerWidth,innerHeight);else cam.clearViewOffset();
updateExtras(dt);
ren.render(scene,cam);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
