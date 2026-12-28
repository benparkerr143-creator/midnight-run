import * as T from 'three';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import {scene} from '../core/engine.js';
import {road} from './city.js';
import {high} from '../core/quality.js';

const wet={
  uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},
  vertexShader:`uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;
    void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 vUv;varying vec3 vW;
    void main(){
      vec4 uv=vUv;uv.x+=sin(vW.x*5.+vW.z*3.)*.004*uv.w;uv.y+=sin(vW.z*9.)*.003*uv.w;
      vec3 view=normalize(cameraPosition-vW);
      float fresnel=pow(1.-clamp(view.y,0.,1.),4.);
      float fade=1.-smoothstep(60.,180.,distance(cameraPosition,vW));
      gl_FragColor=vec4(texture2DProj(tDiffuse,uv).rgb*color,(.08+.42*fresnel)*fade);
    }`
};
// Planar reflection shaped like the road. It redraws the scene, so only HIGH graphics uses it.
export function applyReflection(){
  if(!high)return;
  const geo=road.geometry.clone();geo.rotateX(Math.PI/2);
  const mirror=new Reflector(geo,{shader:wet,color:0xbbbbbb,textureWidth:512,textureHeight:256,clipBias:.003});
  mirror.rotation.x=-Math.PI/2;mirror.position.y=.03; // above the road, so the road itself is not in the mirror
  Object.assign(mirror.material,{transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  scene.add(mirror);
}
