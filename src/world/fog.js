import * as T from 'three';
import {scene} from '../core/engine.js';
import {P,S,N,W} from './track.js';
import {high} from '../core/quality.js';

// Lightweight volumetric look: height fog with sun scattering, lamp light beams and ground mist.
// True ray-marched volumetrics would be too heavy for a phone.
function heightFog(){
  const C=T.ShaderChunk;
  C.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFogWorld;\n#endif';
  C.fog_vertex='#ifdef USE_FOG\nvFogWorld=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz+cameraPosition;\n#endif';
  C.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogNear;uniform float fogFar;varying vec3 vFogWorld;\n#endif';
  C.fog_fragment=`#ifdef USE_FOG
    vec3 fogRay=vFogWorld-cameraPosition;float fogDist=length(fogRay);
    float low=exp(-max(vFogWorld.y,0.)*.07);
    float amount=clamp(smoothstep(fogNear,fogFar,fogDist)+(1.-exp(-fogDist*.005))*low*.5,0.,1.);
    float sunAmount=pow(max(dot(fogRay/max(fogDist,.001),normalize(vec3(.447,.537,-.716))),0.),6.);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,vec3(1.,.8,.55),sunAmount),amount);
  #endif`;
}
function beams(){
  const geo=new T.CylinderGeometry(.2,2.6,6,12,1,true);
  const mat=new T.MeshBasicMaterial({color:0xd49a52,transparent:true,opacity:.09,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
  const mesh=new T.InstancedMesh(geo,mat,Math.ceil(N/22)),o=new T.Object3D();
  for(let i=0,n=0;i<N;i+=22,n++){o.position.copy(P[i]).addScaledVector(S[i],(i%44?1:-1)*(W+1.5));o.position.y=3.1;o.updateMatrix();mesh.setMatrixAt(n,o.matrix)}
  mesh.frustumCulled=false;scene.add(mesh);
}
function mist(){
  const c=document.createElement('canvas');c.width=c.height=64;
  const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
  const mat=new T.SpriteMaterial({map:new T.CanvasTexture(c),color:0xb8c0c4,transparent:true,opacity:.1,depthWrite:false});
  for(let i=15;i<N;i+=28){const puff=new T.Sprite(mat);puff.position.copy(P[i]).addScaledVector(S[i],(i%3-1)*W);puff.position.y=1.2;puff.scale.set(26,4,1);scene.add(puff)}
}
export function applyFog(){
  heightFog();
  if(high){beams();mist()}
}
