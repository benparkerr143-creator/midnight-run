import * as T from 'three';
// Each part is a named group, so the workshop can hide or replace it.
export function addHeroParts(car){
  const dark=new T.MeshStandardMaterial({color:0x0c0c0e,metalness:.4,roughness:.4}),glow=new T.MeshBasicMaterial({color:0x39d5ff}),fire=new T.MeshBasicMaterial({color:0x66bbff,transparent:true,opacity:.85});
  car.parts={};
  const part=(name,mat,boxes)=>{const g=new T.Group();g.name=name;for(const [w,h,d,x,y,z] of boxes){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);g.add(m)}car.add(g);car.parts[name]=g;return g};
  part('splitter',dark,[[2,.06,.5,0,.24,2.3]]);
  part('skirts',dark,[[.1,.16,2.1,1.02,.3,0],[.1,.16,2.1,-1.02,.3,0]]);
  part('scoop',dark,[[.7,.14,.6,0,1,1.25]]);
  part('diffuser',dark,[[1.6,.14,.3,0,.3,-2.35],[.05,.22,.35,-.4,.28,-2.38],[.05,.22,.35,.4,.28,-2.38]]);
  part('neon',glow,[[.05,.03,2.2,.9,.22,0],[.05,.03,2.2,-.9,.22,0]]);
  part('flame',fire,[[.14,.14,.7,.48,.45,-2.8],[.14,.14,.7,-.48,.45,-2.8]]).visible=false;
}
