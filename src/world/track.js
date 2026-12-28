import * as T from 'three';
import {V} from '../core/engine.js';
const C=[[0,-320],[180,-320],[180,-160],[320,-160],[320,140],[0,140]].map(a=>V(a[0],0,a[1])),curve=new T.CurvePath(),R=30;
const near=(a,b)=>a.clone().add(b.clone().sub(a).setLength(R));let from=V(0,0,80);
C.forEach((c,i)=>{const a=near(c,i?C[i-1]:C[5]),b=near(c,C[(i+1)%6]);curve.add(new T.LineCurve3(from,a));curve.add(new T.QuadraticBezierCurve3(a,c,b));from=b});
curve.add(new T.LineCurve3(from,V(0,0,80)));
export {curve,N,W,P,D,S};
const N=700,W=9,P=[],D=[],S=[];
for(let i=0;i<N;i++){const p=curve.getPointAt(i/N),d=curve.getTangentAt(i/N);P.push(p);D.push(d);S.push(V(-d.z,0,d.x))}
