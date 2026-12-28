import * as T from 'three';
import {scene} from './engine.js';
import {high} from './quality.js';

// Builds tangent-space normal and roughness pixels from a colour image's brightness.
export function surfacePixels(src,w,h,strength){
  const normal=new Uint8ClampedArray(src.length),rough=new Uint8ClampedArray(src.length);
  const lum=(x,y)=>{const i=(((y+h)%h)*w+((x+w)%w))*4;return(src[i]+src[i+1]+src[i+2])/765};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4,dx=(lum(x-1,y)-lum(x+1,y))*strength,dy=(lum(x,y+1)-lum(x,y-1))*strength,len=Math.hypot(dx,dy,1);
    normal[i]=(dx/len*.5+.5)*255;normal[i+1]=(dy/len*.5+.5)*255;normal[i+2]=(1/len*.5+.5)*255;normal[i+3]=255;
    rough[i]=rough[i+1]=rough[i+2]=190+lum(x,y)*65;rough[i+3]=255;
  }
  return{normal,rough};
}
function texture(data,w,h,like){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d'),img=g.createImageData(w,h);img.data.set(data);g.putImageData(img,0,0);
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.copy(like.repeat);t.anisotropy=8;return t;
}
export function applyPBR(){
  if(!high)return;
  const done=new Set();
  scene.traverse(o=>{
    const m=o.material;
    if(!m||done.has(m)||!m.isMeshStandardMaterial||!m.map||!m.map.image)return;
    done.add(m);
    const{width:w,height:h}=m.map.image,{normal,rough}=surfacePixels(m.map.image.getContext('2d').getImageData(0,0,w,h).data,w,h,3);
    m.normalMap=texture(normal,w,h,m.map);m.roughnessMap=texture(rough,w,h,m.map);m.needsUpdate=true;
  });
}
