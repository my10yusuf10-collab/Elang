
import * as THREE from 'three';
import { createEagle } from './eagle.js';

const $=id=>document.getElementById(id);
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9db9c5);
scene.fog=new THREE.FogExp2(0xa8c1ca,.0018);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,5000);
camera.position.set(0,3,9);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15;
document.body.prepend(renderer.domElement);
const hemi=new THREE.HemisphereLight(0xdceeff,0x4b4034,2.0);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe2ba,3.4);sun.position.set(-150,240,-100);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-250;sun.shadow.camera.right=250;sun.shadow.camera.top=250;sun.shadow.camera.bottom=-250;scene.add(sun);
const fill=new THREE.DirectionalLight(0x8cb8d9,1.1);fill.position.set(120,60,100);scene.add(fill);

const loader=new THREE.TextureLoader();
const rockTex=loader.load('./assets/textures/alpine_rock_basecolor.jpg');rockTex.colorSpace=THREE.SRGBColorSpace;rockTex.wrapS=rockTex.wrapT=THREE.RepeatWrapping;rockTex.repeat.set(5,5);
const snowTex=loader.load('./assets/textures/alpine_snow_basecolor.jpg');snowTex.colorSpace=THREE.SRGBColorSpace;
const rockMat=new THREE.MeshStandardMaterial({map:rockTex,roughness:.95});
const snowMat=new THREE.MeshStandardMaterial({map:snowTex,roughness:.9});
const groundMat=new THREE.MeshStandardMaterial({color:0x526e55,roughness:1});
const pineMat=new THREE.MeshStandardMaterial({color:0x183b35,roughness:.92});
const trunkMat=new THREE.MeshStandardMaterial({color:0x4a3327,roughness:1});
const gateMat=new THREE.MeshStandardMaterial({color:0xffd58a,metalness:.65,roughness:.25,emissive:0x654019,emissiveIntensity:.45});
const eagleTex=loader.load('./assets/textures/feather_atlas.png');eagleTex.colorSpace=THREE.SRGBColorSpace;eagleTex.wrapS=eagleTex.wrapT=THREE.RepeatWrapping;eagleTex.repeat.set(1,1);
const eagleBodyTex=loader.load('./assets/textures/eagle_body_basecolor.jpg');eagleBodyTex.colorSpace=THREE.SRGBColorSpace;
const eagleHeadTex=loader.load('./assets/textures/eagle_head_basecolor.jpg');eagleHeadTex.colorSpace=THREE.SRGBColorSpace;
const eagleTextures={feather:eagleTex,body:eagleBodyTex,head:eagleHeadTex};
const world=new THREE.Group();scene.add(world);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(2500,2500),groundMat);floor.rotation.x=-Math.PI/2;floor.position.y=-75;floor.position.z=-800;floor.receiveShadow=true;world.add(floor);

// Alpine mountain ranges with snowy crowns
function mountain(x,z,h,r){
 const g=new THREE.ConeGeometry(r,h,7,5);g.translate(0,h/2,0);
 const pos=g.attributes.position;
 for(let i=0;i<pos.count;i++){const y=pos.getY(i);if(y<h*.72)pos.setY(i,y+Math.sin(i*12.31)*h*.012)}
 g.computeVertexNormals();
 const m=new THREE.Mesh(g,rockMat);m.position.set(x,-72,z);m.castShadow=true;m.receiveShadow=true;world.add(m);
 const cap=new THREE.Mesh(new THREE.ConeGeometry(r*.36,h*.31,7,2),snowMat);cap.position.set(x,-72+h*.79,z);cap.castShadow=true;world.add(cap);
}
for(let i=0;i<38;i++){const z=-i*105-90;mountain(Math.sin(i*2.13)*290,z,120+((i*37)%190),70+((i*19)%75));mountain(Math.cos(i*1.7)*390-150,z-55,150+((i*53)%180),95+((i*23)%80))}
function pine(x,z,s=1){
 const group=new THREE.Group();group.position.set(x,-72,z);group.scale.setScalar(s);
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.35,.6,7,7),trunkMat);trunk.position.y=3.5;trunk.castShadow=true;group.add(trunk);
 for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(3.5-i*.55,7-i*.7,7),pineMat);c.position.y=5+i*2.7;c.castShadow=true;group.add(c)}
 world.add(group);
}

for(let i=0;i<180;i++){const z=-i*16-30;pine(-170-Math.sin(i*2)*55,z,.65+(i%4)*.14);pine(170+Math.cos(i*1.3)*55,z,.65+(i%5)*.13)}

// Cloud banks
const cloudMat=new THREE.MeshStandardMaterial({color:0xf1f6f6,transparent:true,opacity:.38,roughness:1});
for(let i=0;i<45;i++){
 const g=new THREE.Group();g.position.set(Math.sin(i*3.2)*270,35+Math.sin(i)*45,-i*78-80);
 for(let j=0;j<5;j++){const b=new THREE.Mesh(new THREE.SphereGeometry(12+j%3*5,12,8),cloudMat);b.position.set((j-2)*14,Math.sin(j*2)*4,Math.cos(j)*7);g.add(b)}
 world.add(g);
}

// Player and rivals
const player=createEagle(THREE,eagleTextures);player.position.set(0,24,0);player.scale.setScalar(1.18);scene.add(player);
const rivalColors=[0x7b5134,0x5a5147,0x806342,0x453b34,0x9b7952];
const rivals=[];
for(let i=0;i<5;i++){const e=createEagle(THREE,eagleTextures);e.scale.setScalar(.83);e.position.set((i-2)*12,22+Math.random()*8,-20-i*7);scene.add(e);rivals.push({mesh:e,progress:Math.random()*.1,offset:i})}

// Race gates
const gates=[];
for(let i=0;i<22;i++){
 const group=new THREE.Group();group.position.set(Math.sin(i*1.55)*55,22+Math.cos(i*1.17)*16,-130-i*145);
 const torus=new THREE.Mesh(new THREE.TorusGeometry(13,1.1,12,64),gateMat);torus.castShadow=true;group.add(torus);
 const glow=new THREE.PointLight(0xffc879,1.4,50);group.add(glow);
 scene.add(group);gates.push({mesh:group,passed:false});
}
const skyDome=new THREE.Mesh(new THREE.SphereGeometry(3000,24,16),new THREE.MeshBasicMaterial({color:0x9ab9c9,side:THREE.BackSide}));scene.add(skyDome);

let state='menu',elapsed=0,progress=0,distance=0,speed=38,energy=100,steer=0,lift=0,dive=0,glide=false,brake=false,flap=false,quality='cinematic',camMode='chase',raceDuration=70;
let keys={},stick={x:0,y:0},stickActive=false,last=0;
const setText=(id,v)=>$(id).textContent=v;
function start(){
 quality=$('quality').value;camMode=$('camera').value;raceDuration=$('length').value==='long'?110:70;
 elapsed=0;progress=0;distance=0;speed=38;energy=100;
 gates.forEach(g=>{g.passed=false;g.mesh.visible=true});
 rivals.forEach((r,i)=>{r.progress=0;r.mesh.position.set((i-2)*13,22+i*2,-25-i*7)});
 state='countdown';$('menu').style.display='none';$('centerMsg').style.opacity=1;let n=3;setText('centerMsg','3');let timer=setInterval(()=>{n--;setText('centerMsg',n>0?String(n):'FLY!');if(n<=0){clearInterval(timer);state='race';setTimeout(()=>$('centerMsg').style.opacity=0,500)}},700);
}
function pause(){if(state==='race'){state='pause';$('menu').style.display='flex';$('startCard').style.display='none';$('pauseCard').style.display='block'}else if(state==='pause'){state='race';$('menu').style.display='none'}}
function menu(){state='menu';$('menu').style.display='flex';$('startCard').style.display='block';$('pauseCard').style.display='none';$('finish').style.display='none'}
function finish(){state='finish';const place=1+rivals.filter(r=>r.progress>progress).length;$('menu').style.display='flex';$('startCard').style.display='none';$('pauseCard').style.display='none';$('finish').style.display='block';setText('resultText',`Posisi akhir ${place}/6 · kecepatan puncak ${Math.round(speed*3.6)} km/jam.`)}
$('start').onclick=start;$('resume').onclick=pause;$('pauseBtn').onclick=pause;$('restart').onclick=start;$('backMenu').onclick=menu;$('again').onclick=start;$('finishMenu').onclick=menu;
$('camBtn').onclick=()=>{camMode=camMode==='chase'?'first':'chase';setText('camBtn','CAM: '+(camMode==='chase'?'CHASE':'EAGLE POV'))};
[['flap','flap'],['dive','dive'],['glide','glide'],['brake','brake']].forEach(([id,k])=>{const el=$(id);el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);window[k]=true;el.classList.add('active')});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>el.addEventListener(ev,()=>{window[k]=false;el.classList.remove('active')}))});
const stickEl=$('stick'),knob=$('knob');
stickEl.addEventListener('pointerdown',e=>{stickActive=true;stickEl.setPointerCapture(e.pointerId);moveStick(e)});
stickEl.addEventListener('pointermove',e=>{if(stickActive)moveStick(e)});
function moveStick(e){const r=stickEl.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/48,y=(e.clientY-r.top-r.height/2)/48;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}stick.x=x;stick.y=y;knob.style.transform=`translate(${x*38}px,${y*38}px)`}
function endStick(){stickActive=false;stick.x=stick.y=0;knob.style.transform=''}
stickEl.addEventListener('pointerup',endStick);stickEl.addEventListener('pointercancel',endStick);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' ')e.preventDefault();if(e.key.toLowerCase()==='c')$('camBtn').click();if(e.key.toLowerCase()==='p')pause()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function update(dt,t){
 if(state!=='race')return;
 elapsed+=dt;
 const sx=stick.x+(keys.a||keys.arrowleft?-1:0)+(keys.d||keys.arrowright?1:0);
 const sy=stick.y+(keys.w||keys.arrowup?-1:0)+(keys.s||keys.arrowdown?1:0);
 flap=window.flap||keys[' '];dive=window.dive||keys.shift?1:0;glide=window.glide||keys.g;brake=window.brake||keys.b;
 speed+=flap?13*dt:-2.3*dt;if(dive)speed+=19*dt;if(brake)speed-=14*dt;speed=THREE.MathUtils.clamp(speed,18,78);
 energy=THREE.MathUtils.clamp(energy+(flap?-11:glide?6:2)*dt,0,100);
 player.position.x=THREE.MathUtils.clamp(player.position.x+sx*31*dt,-72,72);
 player.position.y=THREE.MathUtils.clamp(player.position.y+(-sy*17+(flap?5:glide?1:-1))*dt,-12,75);
 player.position.z-=speed*dt*1.15;distance=-player.position.z;
 player.userData.animate(t,flap?1:.65,sx,dive);
 player.rotation.z=-sx*.19;player.rotation.x=dive*.15+sy*.06;
 progress=THREE.MathUtils.clamp(distance/(raceDuration*speed*.92),0,1);
 gates.forEach(g=>{if(!g.passed&&g.mesh.position.z>player.position.z-15){g.passed=true;const dx=Math.abs(g.mesh.position.x-player.position.x),dy=Math.abs(g.mesh.position.y-player.position.y);if(dx<15&&dy<15){speed=Math.min(78,speed+5);energy=Math.min(100,energy+10)}else speed=Math.max(18,speed-2)}});
 rivals.forEach((r,i)=>{r.progress+=dt/raceDuration*(.8+Math.sin(t*.45+i)*.08);r.mesh.position.z-=dt*speed*(.78+i*.035);r.mesh.position.x=Math.sin(t*.45+i*2)*48;r.mesh.position.y=23+Math.sin(t*.7+i)*10;r.mesh.userData.animate(t+i,.65,Math.sin(t+i)*.15,0)});
 // endless world drift
 world.position.z=(distance*.35)%120;
 setText('speed',Math.round(speed*3.6));setText('position',(1+rivals.filter(r=>r.progress>progress).length)+'/6');setText('alt',Math.round(120+player.position.y*3));$('progress').style.width=(progress*100)+'%';
 if(progress>=1||elapsed>=raceDuration)finish();
}
function render(t){
 const p=player.position;
 if(camMode==='chase'){
   const desired=new THREE.Vector3(p.x*.55,p.y+5,p.z+19);
   camera.position.lerp(desired,.08);camera.lookAt(p.x*.35,p.y+1,p.z-28);
 }else{
   camera.position.set(p.x,p.y+1.8,p.z-1.4);camera.lookAt(p.x,p.y,p.z-45);
 }
 camera.fov=62+(speed-38)*.12;camera.updateProjectionMatrix();
 renderer.render(scene,camera);
}
function loop(ts){const t=ts/1000,dt=Math.min(.04,(ts-last)/1000||0);last=ts;update(dt,t);render(t);requestAnimationFrame(loop)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2))});
requestAnimationFrame(loop);
