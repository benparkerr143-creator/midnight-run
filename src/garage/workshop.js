import * as T from 'three';
import {$} from '../core/engine.js';
import {CARS,models} from '../vehicles/fleet.js';
import {sel,pick} from '../race/race.js';

const KEY='midnight-run-builds';
let saved={};
try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const COLORS=['#14307a','#b80f1c','#d9641c','#e8c11a','#1d6b3a','#17a7a0','#3b1452','#111214','#dfe3e8','#ff4fa3'];
const FINISH={Gloss:[.75,.25],Matte:[.2,.8],Metallic:[.9,.4],Chrome:[1,.05]};
const LEVELS=[['Stock',0],['Stage 1',1],['Stage 2',2],['Stage 3',3]],ONOFF=[['Off',false],['On',true]];
const MENU=[
  ['paint','Paint',COLORS.map(c=>[c,c])],
  ['finish','Finish',Object.keys(FINISH).map(k=>[k,k])],
  ['rims','Rims',[['Black','#0a1018'],['Silver','#d8dde4'],['Gold','#c9a13b'],['Red','#b80f1c']]],
  ['spoiler','Spoiler',[['None',0],['Sport',1],['GT wing',2]]],
  ['neon','Neon',[['Off',''],['Blue','#39d5ff'],['Pink','#ff4fa3'],['Green','#3dff9a'],['Red','#ff3b30']]],
  ['tint','Windows',[['Dark','#0a1018'],['Blue','#16406a'],['Smoke','#4a4f55']]],
  ['splitter','Splitter',ONOFF],['skirts','Side skirts',ONOFF],['scoop','Hood scoop',ONOFF],['diffuser','Diffuser',ONOFF],
  ['engine','Engine (speed)',LEVELS],['turbo','Turbo (pickup)',LEVELS],['brakes','Brakes',LEVELS]
];
const stock=i=>{const hero=i===0;return{paint:'#'+CARS[i][1].toString(16).padStart(6,'0'),finish:'Gloss',rims:'#0a1018',spoiler:CARS[i][3],neon:'',tint:'#0a1018',splitter:hero,skirts:hero,scoop:hero,diffuser:hero,engine:0,turbo:0,brakes:0}};
const build=i=>({...stock(i),...saved[i]});

const spoilerMat=new T.MeshStandardMaterial({color:0x0c0c0e,roughness:.6});
function makeSpoiler(car){
  car.parts.spoiler=[1,2].map(level=>{const g=new T.Group();
    const add=(w,h,d,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),spoilerMat);m.position.set(x,y,z);g.add(m)};
    add(1.9,.08,.4,0,1.18+level*.14,-2.05);for(const x of[-.6,.6])add(.08,.2+level*.15,.15,x,1.05+level*.05,-2.05);
    car.add(g);return g});
}
function apply(i){
  const car=models[i],b=build(i),[metal,rough]=FINISH[b.finish];
  car.mats.paint.color.set(b.paint);car.mats.paint.metalness=metal;car.mats.paint.roughness=rough;car.mats.paint.clearcoat=b.finish==='Matte'?0:1;
  car.mats.rim.color.set(b.rims);car.mats.glass.color.set(b.tint);
  car.parts.spoiler.forEach((g,n)=>g.visible=b.spoiler===n+1);
  for(const k of['splitter','skirts','scoop','diffuser'])car.parts[k].visible=b[k];
  const neon=car.parts.neon;neon.visible=!!b.neon;
  if(b.neon)neon.children.forEach(m=>m.material=new T.MeshBasicMaterial({color:b.neon}));
  car.up={engine:b.engine,turbo:b.turbo,brakes:b.brakes};
}
export function setOption(key,value){
  saved[sel]={...saved[sel],[key]:value};
  try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}
  apply(sel);pick(sel);render();
}
function render(){
  const panel=$('glist'),b=build(sel);panel.textContent='';
  for(const [key,label,options] of MENU){
    const h=document.createElement('h3');h.textContent=label;panel.appendChild(h);
    const row=document.createElement('div');panel.appendChild(row);
    for(const [name,value] of options){
      const btn=document.createElement('button');btn.className=b[key]===value?'on':'';
      if(key==='paint'){btn.style.background=value;btn.title=name}else btn.textContent=name;
      btn.onclick=()=>setOption(key,value);row.appendChild(btn);
    }
  }
}
export function initWorkshop(){
  models.forEach((car,i)=>{makeSpoiler(car);apply(i)});
  pick(sel);
  $('open').onclick=()=>{pick(sel);render();document.body.classList.add('garage')};
  $('close').onclick=()=>document.body.classList.remove('garage');
  $('stock').onclick=()=>{delete saved[sel];try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}apply(sel);pick(sel);render()};
}
