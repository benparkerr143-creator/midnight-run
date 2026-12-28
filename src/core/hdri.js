import * as T from 'three';
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {ren,scene} from './engine.js';

const SUN=[25,30,-40].map(v=>v/Math.hypot(25,30,40));
// Equirectangular sky with values above 1.0, so the sun and windows light like real HDR.
export function skyPixels(w,h){
  const d=new Float32Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const lat=((y+.5)/h-.5)*Math.PI,lon=((x+.5)/w-.5)*Math.PI*2;
    const dir=[Math.cos(lat)*Math.cos(lon),Math.sin(lat),Math.cos(lat)*Math.sin(lon)];
    const up=Math.max(0,dir[1]);
    let c=[.75-.5*up,.68-.34*up,.62-.16*up];
    if(lat<0)c=[.09,.085,.08];
    else if(lat<.35){const block=Math.floor((lon+Math.PI)*5);if(lat<.08+(block*7%5)*.055)c=(block%2?[.24,.1,.07]:[.34,.28,.2]);if(block%3===0&&lat>.05&&lat<.09)c=[3,2.2,1.1]}
    const s=Math.max(0,dir[0]*SUN[0]+dir[1]*SUN[1]+dir[2]*SUN[2]),glow=Math.pow(s,600)*40+Math.pow(s,20)*.6;
    const i=(y*w+x)*4;d[i]=c[0]+glow;d[i+1]=c[1]+glow*.82;d[i+2]=c[2]+glow*.6;d[i+3]=1;
  }
  return d;
}
function light(texture){
  const pm=new T.PMREMGenerator(ren);
  scene.environment=pm.fromEquirectangular(texture).texture;
  texture.dispose();pm.dispose();
}
export function applyHDRI(){
  const t=new T.DataTexture(skyPixels(256,128),256,128,T.RGBAFormat,T.FloatType);
  t.needsUpdate=true;light(t);
  ren.toneMappingExposure=.95;
  // Optional: put a real HDRI at public/assets/sky.hdr and it replaces the generated one.
  new RGBELoader().load('./assets/sky.hdr',light,undefined,()=>{});
}
