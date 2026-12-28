import * as T from 'three';
export const V=(x,y,z)=>new T.Vector3(x,y,z),$=id=>document.getElementById(id);
export const ren=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
ren.setPixelRatio(Math.min(devicePixelRatio,1));
ren.toneMapping=T.ACESFilmicToneMapping;ren.outputEncoding=T.sRGBEncoding;
ren.shadowMap.enabled=false;document.body.prepend(ren.domElement);
export const scene=new T.Scene();scene.fog=new T.Fog(0x9aa6ab,110,600);
export const cam=new T.PerspectiveCamera(68,1,.5,2000);
export function size(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();

export function tex(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t}
export const noise=(g,n,base,a)=>{g.fillStyle=base;g.fillRect(0,0,n,n);for(let i=0;i<n*n/5;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${a})`;g.fillRect(Math.random()*n,Math.random()*n,2,2)}};
export const M=o=>new T.MeshStandardMaterial(o);
