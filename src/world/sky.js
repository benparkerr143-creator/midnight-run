import * as T from 'three';
import {V,$,ren,scene,cam,tex,noise,M} from '../core/engine.js';
export const sky=new T.Mesh(new T.SphereGeometry(900,32,16),new T.ShaderMaterial({side:T.BackSide,fog:false,depthWrite:false,
vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 p;void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(vec3(.72,.66,.58),vec3(.53,.6,.64),smoothstep(0.,.2,h));c=mix(c,vec3(.25,.34,.46),smoothstep(.15,.7,h));float s=max(dot(d,normalize(vec3(.3,.09,-1.))),0.);c+=vec3(1.,.55,.2)*(pow(s,900.)*3.+pow(s,12.)*.45);gl_FragColor=vec4(c,1.);}'}));
const envScene=new T.Scene();envScene.add(sky.clone());
scene.environment=new T.PMREMGenerator(ren).fromScene(envScene,0,.1,1000).texture;
scene.add(sky,new T.HemisphereLight(0xc4d4e0,0x49382f,.25));
export const sun=new T.DirectionalLight(0xffe2bd,1.8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:200});scene.add(sun,sun.target);
