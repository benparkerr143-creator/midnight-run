import * as T from 'three';
import {ren,scene} from './engine.js';
import {sun} from '../world/sky.js';
import {high} from './quality.js';

function contactShadow(){
  const c=document.createElement('canvas');c.width=c.height=64;
  const g=c.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,32);
  r.addColorStop(0,'rgba(0,0,0,.65)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
  return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false});
}
export function applyShadows(cars){
  // High: real soft shadows from the sun. Both levels: a cheap soft patch under each car.
  if(high){
    ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
    Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:160});
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
    scene.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial){o.receiveShadow=true;if(o.geometry.type!=='PlaneGeometry'&&o.geometry.type!=='BufferGeometry')o.castShadow=true}});
  }
  const mat=contactShadow(),geo=new T.PlaneGeometry(3.2,6);
  for(const car of cars){const p=new T.Mesh(geo,mat);p.rotation.x=-Math.PI/2;p.position.y=.07;car.add(p)}
}
