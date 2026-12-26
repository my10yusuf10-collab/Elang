import * as THREE from 'three';

function featherGeometry(length=0.48,width=0.11) {
  const shape = new THREE.Shape();
  shape.moveTo(0,0);
  shape.quadraticCurveTo(-width*0.55,length*0.28,0,length);
  shape.quadraticCurveTo(width*0.55,length*0.28,0,0);
  const geo = new THREE.ShapeGeometry(shape,8);
  geo.rotateX(-Math.PI/2);
  return geo;
}
function makeFeather(mat,len,w) {
  const mesh = new THREE.Mesh(featherGeometry(len,w),mat);
  mesh.castShadow=true; mesh.receiveShadow=true;
  return mesh;
}
function ellipsoid(parent,mat,pos,scale,seg=32) {
  const m=new THREE.Mesh(new THREE.SphereGeometry(1,seg,Math.max(16,seg/2)),mat);
  m.position.set(...pos); m.scale.set(...scale); m.castShadow=true; m.receiveShadow=true; parent.add(m); return m;
}
function taperedFeather(parent,mat,pos,rot,len,w) {
  const f=makeFeather(mat,len,w); f.position.set(...pos); f.rotation.set(...rot); parent.add(f); return f;
}
export function createEagle(THREE, textures) {
  const root=new THREE.Group(); root.name='Hybrid Eagle Cinematic';
  const darkTex=new THREE.CanvasTexture(makeFeatherCanvas());
  darkTex.colorSpace=THREE.SRGBColorSpace; darkTex.wrapS=darkTex.wrapT=THREE.RepeatWrapping;
  const bodyMat=new THREE.MeshStandardMaterial({color:0x493326,map:textures.body||darkTex,roughness:.86,metalness:0});
  const darkMat=new THREE.MeshStandardMaterial({color:0x38291f,map:textures.feather||darkTex,roughness:.88});
  const midMat=new THREE.MeshStandardMaterial({color:0x684a31,map:textures.feather||darkTex,roughness:.83});
  const edgeMat=new THREE.MeshStandardMaterial({color:0x806044,roughness:.88});
  const whiteMat=new THREE.MeshStandardMaterial({color:0xe7e5d8,map:textures.head||null,roughness:.72});
  const ivoryMat=new THREE.MeshStandardMaterial({color:0xf4eee0,roughness:.7});
  const yellowMat=new THREE.MeshStandardMaterial({color:0xe2a91f,roughness:.42,metalness:.05});
  const blackMat=new THREE.MeshStandardMaterial({color:0x100f0d,roughness:.25});
  const eyeMat=new THREE.MeshStandardMaterial({color:0xffc52e,roughness:.25,metalness:.05});
  // Core body and breast
  ellipsoid(root,bodyMat,[0,0,0],[.34,.38,.82],48);
  ellipsoid(root,midMat,[0,-.14,-.1],[.31,.29,.56],40);
  // Back mantle feather layers
  for(let row=0;row<4;row++) for(let i=0;i<9;i++){
    const x=(i-4)*.066, z=.43-row*.22;
    taperedFeather(root,row%2?darkMat:midMat,[x,.23,z],[.16,0,(i-4)*-.035],.34,.09);
  }
  // White head, neck ruff and tail
  ellipsoid(root,whiteMat,[0,.22,-.66],[.27,.28,.34],40);
  for(let i=0;i<11;i++){
    const a=(i-5)*.105;
    taperedFeather(root,ivoryMat,[a,.10,-.49],[.05,0,a*.4],.31,.075);
  }
  ellipsoid(root,whiteMat,[0,.05, .82],[.24,.18,.42],32);
  for(let i=0;i<9;i++){
    const x=(i-4)*.052;
    taperedFeather(root,ivoryMat,[x,.07,1.02],[.1,0,0],.52,.09);
  }
  // Hooked beak and cere
  ellipsoid(root,yellowMat,[0,.20,-.94],[.115,.12,.16],24);
  const beak=new THREE.Mesh(new THREE.ConeGeometry(.105,.27,24),yellowMat);
  beak.rotation.x=-Math.PI/2; beak.position.set(0,.13,-1.10); beak.castShadow=true; root.add(beak);
  const hook=new THREE.Mesh(new THREE.ConeGeometry(.045,.13,16),yellowMat);
  hook.rotation.x=Math.PI/2; hook.position.set(0,.045,-1.18); root.add(hook);
  // Eyes, brows and nostrils
  for(const s of [-1,1]){
    ellipsoid(root,eyeMat,[s*.205,.29,-.77],[.055,.052,.06],20);
    ellipsoid(root,blackMat,[s*.235,.30,-.795],[.027,.032,.032],16);
    const brow=ellipsoid(root,midMat,[s*.205,.355,-.78],[.09,.035,.07],20);
    brow.rotation.z=s*-.18;
    ellipsoid(root,blackMat,[s*.095,.24,-1.01],[.018,.012,.024],12);
  }
  // Wing assemblies: articulated shoulder + elbow + layered primaries
  const wings=[];
  for(const side of [-1,1]){
    const shoulder=new THREE.Group(); shoulder.position.set(side*.25,.12,-.05); root.add(shoulder);
    const upper=ellipsoid(shoulder,darkMat,[side*.39,0,.03],[.52,.105,.25],32);
    upper.rotation.y=side*-.08;
    const elbow=new THREE.Group(); elbow.position.set(side*.73,0,.02); shoulder.add(elbow);
    ellipsoid(elbow,midMat,[side*.32,0,.02],[.48,.075,.19],28);
    // layered coverts on top surface
    for(let row=0;row<3;row++) for(let i=0;i<9;i++){
      const u=.08+i*.085;
      const f=makeFeather(row===0?darkMat:midMat,.35-row*.035,.075);
      f.position.set(side*u,.07,-.11+row*.095);
      f.rotation.z=side*-.06; elbow.add(f);
    }
    // long primary flight feathers along trailing edge / wingtip
    for(let i=0;i<11;i++){
      const u=.10+i*.073;
      const len=.40+(i/10)*.34;
      const f=makeFeather(i>7?darkMat:midMat,len,.085-(i/10)*.018);
      f.position.set(side*u,-.005,.11+i*.012);
      f.rotation.z=side*(.04+i*.018); elbow.add(f);
    }
    // leading edge contour
    const leading=ellipsoid(elbow,darkMat,[side*.27,.025,-.11],[.45,.08,.12],24);
    leading.rotation.y=side*.12;
    wings.push({side,shoulder,elbow});
  }
  // Legs and curved talons
  const legs=[];
  for(const s of [-1,1]){
    const leg=new THREE.Group(); leg.position.set(s*.16,-.28,.23); root.add(leg);
    const tarsus=ellipsoid(leg,yellowMat,[0,-.22,0],[.055,.23,.06],18);
    for(let c=0;c<3;c++){
      const toe=new THREE.Mesh(new THREE.CapsuleGeometry(.025,.16,4,8),yellowMat);
      toe.position.set((c-1)*.065,-.38,-.04); toe.rotation.x=-.55; leg.add(toe);
      const claw=new THREE.Mesh(new THREE.ConeGeometry(.025,.12,12),blackMat);
      claw.position.set((c-1)*.065,-.47,-.12); claw.rotation.x=-Math.PI/2; leg.add(claw);
    }
    legs.push(leg);
  }
  // Feather silhouette tail fan
  for(let i=0;i<7;i++){
    const x=(i-3)*.075;
    taperedFeather(root,i%2?whiteMat:ivoryMat,[x,.04,.94],[.08,0,(i-3)*.035],.58,.095);
  }
  root.userData.wings=wings; root.userData.legs=legs;
  root.userData.animate=(t,flap=1,bank=0,dive=0)=>{
    const phase=t*5.4;
    wings.forEach(({side,shoulder,elbow})=>{
      const pulse=Math.sin(phase+(side===1?0:0.12));
      shoulder.rotation.z=side*(.06+pulse*.48*flap-dive*.16);
      shoulder.rotation.x=.08+dive*.12;
      elbow.rotation.z=side*(.05+pulse*.18*flap);
      elbow.rotation.x=.04+Math.max(0,pulse)*.12;
    });
    root.rotation.z=bank*.28;
    root.rotation.x=-dive*.22;
    legs.forEach(l=>{l.rotation.x=dive*.4});
  };
  root.scale.setScalar(1.0);
  return root;
}
function makeFeatherCanvas(){
  const c=document.createElement('canvas'); c.width=256;c.height=256;
  const x=c.getContext('2d'); x.fillStyle='#59402e';x.fillRect(0,0,256,256);
  for(let r=0;r<9;r++) for(let i=0;i<7;i++){
    const px=i*38+(r%2)*18,py=r*30;
    const g=x.createLinearGradient(px,py,px+25,py+30);
    g.addColorStop(0,'#8a6948');g.addColorStop(.5,'#493326');g.addColorStop(1,'#241c18');
    x.fillStyle=g;x.beginPath();x.moveTo(px+12,py);x.quadraticCurveTo(px-5,py+20,px+12,py+29);x.quadraticCurveTo(px+29,py+20,px+12,py);x.fill();
    x.strokeStyle='#a2825b';x.lineWidth=.7;x.beginPath();x.moveTo(px+12,py+2);x.lineTo(px+12,py+26);x.stroke();
  }
  return c;
}
