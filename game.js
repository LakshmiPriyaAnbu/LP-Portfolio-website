import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const $=s=>document.querySelector(s), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t, ss=x=>(x=cl(x),x*x*(3-2*x));
let seed=7; const rnd=(a=0,b=1)=>{ seed=(seed*16807)%2147483647; return a+(b-a)*(seed/2147483647) };

/* ---------- Stage ---------- */
const R=new THREE.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap; R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.05;
const S=new THREE.Scene(); S.background=new THREE.Color('#4c202c'); S.fog=new THREE.Fog('#4c202c',34,78);
const cam=new THREE.PerspectiveCamera(38,1,.1,200);

/* A small studio of soft boxes, baked once, gives the brass something to reflect. */
{ const e=new THREE.Scene(), box=(c,i,x,y,z,w,h)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2})); m.position.set(x,y,z); m.lookAt(0,0,0); e.add(m) };
  e.add(new THREE.Mesh(new THREE.SphereGeometry(40),new THREE.MeshBasicMaterial({color:'#8f6858',side:1})));
  box('#fff1dc',9,-9,14,-10,14,5); box('#ffe2c0',5,14,9,6,5,14); box('#cfe9e0',3,-14,6,10,6,10); box('#fff6e8',5,0,18,0,12,12); box('#ffe9cf',5,0,5,18,16,6);
  const p=new THREE.PMREMGenerator(R); S.environment=p.fromScene(e,.03).texture; S.environmentIntensity=.95 }
const sun=new THREE.DirectionalLight('#fff0dc',2.6); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); Object.assign(sun.shadow.camera,{left:-20,right:20,top:18,bottom:-18,near:1,far:60}); sun.shadow.bias=-.0004; sun.shadow.normalBias=.03; S.add(sun,sun.target);
S.add(new THREE.HemisphereLight('#ffeedd','#3b1520',.4));

const M=(color,roughness=.4,metalness=0,o={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...o});
const JADE=M('#0f4540',.55,0,{envMapIntensity:.6}), JADE2=M('#2f8073',.45), BRASS=M('#e6c087',.24,1), DULL=M('#a97f47',.42,1), STEEL=M('#d9dcdc',.25,1), AUB=M('#2c0f1c',.38), MULB=M('#611c2c',.3), CREAM=M('#ecd8bb',.45), BLACK=M('#120a0e',.3);
const add=(g,m,x=0,y=0,z=0,p=S)=>{ const o=new THREE.Mesh(g,m); o.position.set(x,y,z); o.castShadow=o.receiveShadow=true; p.add(o); return o };
const rb=(w,h,d,r=.08,s=3)=>new RoundedBoxGeometry(w,h,d,s,r);

/* ---------- Board ---------- */
const BX=23, BZ=20;
add(new THREE.PlaneGeometry(300,300),M('#6b2c3a',.5),0,-1.02,0).rotation.x=-Math.PI/2;
add(rb(BX*2+.5,.5,BZ*2+.5,.2),BRASS,0,-.42,0); add(rb(BX*2,.6,BZ*2,.12),JADE,0,-.3,0);
const solids=[]; /* {x,z,w,d} boxes or {x,z,r} circles */
const canvasTex=(w,h,draw)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t };
const FONT='800 {}px Orbitron, sans-serif', label=(txt,w,h,size,color)=>new THREE.MeshStandardMaterial({map:canvasTex(w,h,g=>{ g.fillStyle=color; g.font=FONT.replace('{}',size); g.font=FONT.replace('{}',Math.floor(size*Math.min(1,w*.88/g.measureText(txt).width))); g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,w/2,h/2) }),transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2});
await Promise.race([Promise.all([document.fonts.load('800 40px Orbitron'),document.fonts.load('600 20px "Chakra Petch"')]),new Promise(r=>setTimeout(r,2500))]);

/* A flat strip that follows points; the lit copy grows along it when a station powers on. */
function strip(pts,w,y){ const v=[],ix=[]; pts.forEach((p,i)=>{ const a=pts[Math.max(0,i-1)], b=pts[Math.min(pts.length-1,i+1)], d1=p.clone().sub(a), d2=b.clone().sub(p); if(!i) d1.copy(d2); if(i===pts.length-1) d2.copy(d1); d1.normalize(); d2.normalize(); const m=d1.clone().add(d2).normalize(), k=w/2/Math.max(.4,m.dot(d1)); v.push(p.x-m.y*k,y,p.y+m.x*k,p.x+m.y*k,y,p.y-m.x*k); if(i) ix.push(2*i-2,2*i,2*i-1,2*i-1,2*i,2*i+1) });
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(v,3)); g.setIndex(ix); g.computeVertexNormals(); return g }
const dense=(pts,s=.18)=>{ const o=[]; for(let i=1;i<pts.length;i++){ const n=Math.max(1,Math.round(pts[i].distanceTo(pts[i-1])/s)); for(let k=0;k<n;k++) o.push(pts[i-1].clone().lerp(pts[i],k/n)) } o.push(pts.at(-1)); return o };
const V2=(x,z)=>new THREE.Vector2(x,z);
const route=(a,b)=>{ const dx=b.x-a.x, dz=b.y-a.y, m=Math.min(Math.abs(dx),Math.abs(dz))*.9; const p1=V2(a.x+(Math.abs(dx)>Math.abs(dz)?Math.sign(dx)*(Math.abs(dx)-m)/2:0),a.y+(Math.abs(dz)>=Math.abs(dx)?Math.sign(dz)*(Math.abs(dz)-m)/2:0)); const p2=V2(p1.x+Math.sign(dx)*m,p1.y+Math.sign(dz)*m); return [a,p1,p2,b] };

/* ---------- Stations ---------- */
const load=new THREE.TextureLoader(), pic=u=>{ const t=load.load(u,()=>{dirty=true}); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t }; let dirty=true;
const PIN=rb(.16,.12,.5,.04,2);
function pins(x,z,w,d){ const n=[], m=new THREE.Matrix4(), q=new THREE.Quaternion(), Y=new THREE.Vector3(0,1,0); for(const s of [-1,1]){ for(let i=0,k=Math.floor(w/.45);i<k;i++) n.push([x+(i-(k-1)/2)*.45,z+s*(d/2+.16),0]); for(let i=0,k=Math.floor(d/.45);i<k;i++) n.push([x+s*(w/2+.16),z+(i-(k-1)/2)*.45,Math.PI/2]) }
  const I=new THREE.InstancedMesh(PIN,STEEL,n.length); n.forEach((p,i)=>I.setMatrixAt(i,m.compose(new THREE.Vector3(p[0],.08,p[1]),q.setFromAxisAngle(Y,p[2]),new THREE.Vector3(1,1,1)))); I.castShadow=I.receiveShadow=true; S.add(I) }
const ST=[
 {id:'about',name:'About me',x:-15,z:-9.5,img:'me.webp',iw:3.3,ih:3.3},
 {id:'mini',name:'MiniRedis',x:0,z:-11.5,img:'t0.webp',iw:5,ih:3.12},
 {id:'git',name:'GitQuest',x:15,z:-9.5,img:'t1.webp',iw:5,ih:3.12},
 {id:'spend',name:'SpendWise',x:15,z:7,img:'t2.webp',iw:5,ih:3.12},
 {id:'dev',name:'Connected devices',x:0,z:13.2,dev:true},
 {id:'more',name:'Beyond engineering',x:-15,z:7,words:true}];
const glowTex=canvasTex(128,128,g=>{ const r=g.createRadialGradient(64,64,4,64,64,62); r.addColorStop(0,'rgba(255,196,120,.9)'); r.addColorStop(.4,'rgba(255,140,60,.3)'); r.addColorStop(1,'rgba(255,120,40,0)'); g.fillStyle=r; g.fillRect(0,0,128,128) });
const glow=(s,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.5})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); S.add(m); return m };
const lathe=(p,m,par,x,y,z)=>add(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),64),m,x,y,z,par);
for(const s of ST){
  s.on=false; s.lit=0; s.pad=V2(s.x,s.z+3.7); const g=s.g=new THREE.Group(); g.position.set(s.x,0,s.z); S.add(g);
  add(rb(6.4,.5,3.6,.1),AUB,0,.32,0,g); pins(s.x,s.z,6.4,3.6); solids.push({x:s.x,z:s.z,w:6.9,d:4.1});
  const t=add(new THREE.PlaneGeometry(6,.75),label(s.name,960,120,74,'#ecc88f'),0,.575,1.32,g); t.rotation.x=-Math.PI/2; t.castShadow=false;
  if(s.img||s.words){ const w=s.iw||5, h=s.ih||3.12, f=new THREE.Group(); f.position.set(0,.6,.35); f.rotation.x=-.42; g.add(f);
    add(rb(w+.34,h+.34,.2,.07),BRASS,0,h/2+.17,-.12,f); add(rb(w+.12,h+.12,.1,.04),BLACK,0,h/2+.17,-.03,f);
    const tex=s.img?pic(s.img):canvasTex(1000,624,(c,W,H)=>{ c.fillStyle='#e3d0b2'; c.fillRect(0,0,W,H); c.fillStyle='#35101f'; c.font=FONT.replace('{}',88); ['Design','Search','Marketing','Writing'].forEach((q,i)=>c.fillText(q,60,145+i*132)) });
    s.scr=new THREE.MeshBasicMaterial({map:tex,color:'#1c1216',toneMapped:false}); const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),s.scr); p.position.set(0,h/2+.17,.035); f.add(p) }
  if(s.dev){ const k=new THREE.Group(); k.position.set(-1.75,.57,-.5); k.scale.setScalar(.8); g.add(k);
    lathe([[0,.0],[1.1,0],[1.15,.08],[1.1,.2],[0,.2]],AUB,k,0,0,0); lathe([[0,.22],[.95,.22],[1.05,.36],[.98,.95],[.78,1.6],[.62,1.86],[.6,1.9]],MULB,k,0,0,0); lathe([[.62,1.86],[.6,1.95],[.3,2.03],[0,2.05]],BRASS,k,0,0,0); add(new THREE.SphereGeometry(.13,24,16),BRASS,0,2.16,0,k);
    const T=(a,r)=>add(new THREE.TubeGeometry(new THREE.CubicBezierCurve3(...a.map(q=>new THREE.Vector3(...q))),40,r,14),BRASS,0,0,0,k); T([[.9,.55,0],[1.75,.5,0],[1.15,1.95,0],[1.85,1.95,0]],.1); T([[-.72,1.75,0],[-1.75,2.05,0],[-1.8,1.1,0],[-1.02,.7,0]],.12);
    add(rb(2.5,.24,1.9,.1),BRASS,1.6,.72,-.15,g); add(rb(2.2,.06,1.25,.03),BLACK,1.6,.86,-.35,g); lathe([[0,0],[.35,0],[.42,.04],[.72,.42],[.7,.44],[.38,.08],[0,.07]],MULB,g,1.6,.89,-.4);
    s.scr=new THREE.MeshBasicMaterial({map:canvasTex(256,96,(c,W,H)=>{ c.fillStyle='#12080c'; c.fillRect(0,0,W,H); c.fillStyle='#ffd793'; c.textAlign='center'; c.textBaseline='middle'; c.font=FONT.replace('{}',60); c.fillText('248 g',W/2,H/2) }),color:'#1c1216'}); const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.42),s.scr); p.rotation.x=-Math.PI/2; p.position.set(1.6,.85,.55); g.add(p) }
  const ring=add(new THREE.TorusGeometry(1.15,.09,16,72),BRASS,s.pad.x,.05,s.pad.y); ring.rotation.x=Math.PI/2; const disc=add(new THREE.CylinderGeometry(1.06,1.06,.05,64),AUB,s.pad.x,.01,s.pad.y); disc.castShadow=false; s.glow=glow(4.6,s.pad.x,.06,s.pad.y);
  const pts=route(s.pad,V2(cl(s.pad.x,-2.2,2.2),cl(s.pad.y,-2.2,2.2))), d=dense(pts); for(const o of [-.42,-.21,.21,.42]) add(strip(pts.map(p=>p.clone().add(V2(o,o*Math.sign(s.x*s.z||1)*-1))),.08,.008),JADE2).castShadow=false;
  add(strip(d,.15,.014),DULL).castShadow=false; s.wire=new THREE.Mesh(strip(d,.17,.022),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffd284').multiplyScalar(1.7)})); s.wire.geometry.setDrawRange(0,0); s.count=s.wire.geometry.index.count; S.add(s.wire); s.path=d }

/* The processor in the middle counts powered parts on a dot display, then says hello. */
add(rb(4.4,.5,4.4,.12),AUB,0,.32,0); pins(0,0,4.4,4.4); solids.push({x:0,z:0,w:4.9,d:4.9}); add(rb(3.9,.12,3.9,.05),BRASS,0,.6,0);
const dc=document.createElement('canvas'); dc.width=768; dc.height=768; const dx=dc.getContext('2d'), dt=new THREE.CanvasTexture(dc); dt.colorSpace=THREE.SRGBColorSpace; dt.anisotropy=8;
{ const p=new THREE.Mesh(new THREE.PlaneGeometry(3.5,3.5),new THREE.MeshBasicMaterial({map:dt,toneMapped:false})); p.rotation.x=-Math.PI/2; p.position.y=.668; S.add(p) }
function dots(txt,small){ const n=40, o=document.createElement('canvas'); o.width=o.height=n; const g=o.getContext('2d',{willReadFrequently:true}); g.fillStyle='#fff'; g.textAlign='center'; g.textBaseline='middle'; g.font=`800 ${txt.length>3?11:15}px Orbitron, sans-serif`; g.fillText(txt,n/2,small?16:n/2+1); if(small){ g.font='600 9px "Chakra Petch", sans-serif'; g.fillText(small,n/2,31) }
  const d=g.getImageData(0,0,n,n).data, q=768/n; dx.fillStyle='#160a10'; dx.fillRect(0,0,768,768); for(let j=0;j<n;j++) for(let i=0;i<n;i++){ const a=d[(j*n+i)*4+3]/255; dx.fillStyle=a>.42?'#ffd993':'#3b2028'; dx.beginPath(); dx.arc((i+.5)*q,(j+.5)*q,q*(a>.42?.4:.2),0,7); dx.fill() } dt.needsUpdate=true }
dots('0/6','parts on');

/* ---------- Small parts ---------- */
const clear=(x,z,r)=>solids.every(o=>o.r?Math.hypot(x-o.x,z-o.z)>r+o.r+.5:Math.abs(x-o.x)>o.w/2+r+.5||Math.abs(z-o.z)>o.d/2+r+.5)&&ST.every(s=>s.pad.distanceTo(V2(x,z))>r+1.9&&s.path.every(p=>p.distanceTo(V2(x,z))>r+1.25))&&!(Math.abs(x)<8.2&&z>2.4&&z<10.4);
{ let n=0; for(let t=0;t<900&&n<26;t++){ const x=rnd(-BX+1.2,BX-1.2), z=rnd(-BZ+1.2,BZ-1.2), r=.62; if(!clear(x,z,r)) continue; n++; solids.push({x,z,r:r+.05});
    if(n%3){ add(new THREE.CylinderGeometry(r,r,.16,40),AUB,x,.08,z); lathe([[0,0],[r*.97,0],[r*.97,1.25],[r*.9,1.33],[r*.2,1.33],[0,1.31]],STEEL,S,x,.15,z); const b=add(new THREE.CylinderGeometry(r*.985,r*.985,.5,40,1,true),MULB,x,.85,z); b.castShadow=false }
    else { add(rb(1.15,.6,1.15,.16),DULL,x,.32,z); solids.at(-1).r=.72 } }
  const pos=[]; for(let t=0;t<1500&&pos.length<90;t++){ const x=rnd(-BX+.8,BX-.8), z=rnd(-BZ+.8,BZ-.8); if(clear(x,z,.1)&&pos.every(p=>Math.hypot(p[0]-x,p[1]-z)>1)) pos.push([x,z,rnd()<.5?0:Math.PI/2]) }
  const A=new THREE.InstancedMesh(rb(.42,.13,.26,.03,2),CREAM,pos.length), B=new THREE.InstancedMesh(rb(.62,.12,.24,.03,2),STEEL,pos.length), m=new THREE.Matrix4(); pos.forEach((p,i)=>{ m.makeRotationY(p[2]); m.setPosition(p[0],.075,p[1]); A.setMatrixAt(i,m); m.setPosition(p[0],.066,p[1]); B.setMatrixAt(i,m) }); A.receiveShadow=B.receiveShadow=A.castShadow=true; S.add(A,B) }

/* ---------- Keycaps you can knock about ---------- */
function capGeo(w,d){ const rr=(w,d,r,k=6)=>{ const p=[]; for(const [cx,cz,s] of [[w/2-r,d/2-r,0],[-w/2+r,d/2-r,90],[-w/2+r,-d/2+r,180],[w/2-r,-d/2+r,270]]) for(let i=0;i<=k;i++){ const t=(s+90*i/k)*Math.PI/180; p.push([cx+r*Math.cos(t),cz+r*Math.sin(t)]) } return p };
  const L=[[0,.03,.07],[.05,.0,.08],[.46,.1,.14],[.53,.13,.15],[.56,.17,.14]].map(([y,i,r])=>rr(w-2*i,d-2*i,r).map(p=>[p[0],y,p[1]])), top=rr(w-.34,d-.34,.14); for(const s of [.75,.45,.15,.01]) L.push(top.map(p=>[p[0]*s,.56-.05*(1-s*s),p[1]*s]));
  const n=top.length, v=L.flat(2), ix=[]; for(let j=0;j<L.length-1;j++) for(let i=0;i<n;i++){ const a=j*n+i,b=j*n+(i+1)%n,c=a+n,e=b+n; ix.push(a,c,b,b,c,e) } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(v,3)); g.setIndex(ix); g.computeVertexNormals(); return g }
const CAP=capGeo(1.1,1.1), CM=M('#6f2536',.3,0,{side:2}), CB=M('#e6c087',.25,1,{side:2}), caps=[];
const cap=(ch,x,z,mat,ink)=>{ const o=add(CAP,mat,x,0,z), l=new THREE.Mesh(new THREE.PlaneGeometry(.72,.72),label(ch,128,128,82,ink)); l.rotation.x=-Math.PI/2; l.position.y=.575; o.add(l); return o };
[...'LAKSHMI'].forEach((c,i)=>caps.push({o:cap(c,(i-3)*1.26,4.35,CM,'#f3d9ae'),x:(i-3)*1.26,z:4.35,vx:0,vz:0,a:0,va:0}));
[...'PRIYA'].forEach((c,i)=>caps.push({o:cap(c,(i-2)*1.26,5.62,CB,'#35101f'),x:(i-2)*1.26,z:5.62,vx:0,vz:0,a:0,va:0}));

/* ---------- Skill coins ---------- */
const SK=['Swift','SwiftUI','UIKit','Angular','TypeScript','Node.js','Express','PostgreSQL','C','ESP32','LVGL','Bluetooth','Python','LLMs'], coins=[];
ST.forEach(s=>s.dev?coins.push(V2(6,16),V2(-6,16)):[.3,.68].forEach(u=>coins.push(s.path[Math.floor(s.path.length*u)]))); coins.push(V2(-20.4,-1.5),V2(20.4,-1.5));
const EDGE=new THREE.CylinderGeometry(.52,.52,.1,48); SK.forEach((n,i)=>{ const p=coins[i], g=new THREE.Group(); g.position.set(p.x,.85,p.y); S.add(g); const e=add(EDGE,BRASS,0,0,0,g); e.rotation.x=Math.PI/2; for(const q of [1,-1]){ const l=new THREE.Mesh(new THREE.PlaneGeometry(.94,.94),label(n,256,256,n.length>8?42:n.length>5?52:66,'#35101f')); l.position.z=.056*q; if(q<0) l.rotation.y=Math.PI; g.add(l) } coins[i]={g,n,x:p.x,z:p.y,got:0,s:glow(1.9,p.x,.03,p.y)} });

/* ---------- Marble ---------- */
const BR=.62, ball=add(new THREE.SphereGeometry(BR,64,48),new THREE.MeshPhysicalMaterial({color:'#f0cf9a',metalness:1,roughness:1,clearcoat:.6,clearcoatRoughness:.08,roughnessMap:canvasTex(512,256,(g,w,h)=>{ g.fillStyle='rgb(0,36,0)'; g.fillRect(0,0,w,h); g.fillStyle='rgb(0,150,0)'; for(const y of [h*.5-13,h*.5+7]) g.fillRect(0,y,w,6); for(let i=0;i<4;i++) g.fillRect(i*w/4,0,5,h) })}),0,BR,7.4);
const P={x:0,z:7.4,vx:0,vz:0}, halo=glow(3.4,0,.035,7.4), lamp=new THREE.PointLight('#ffcf88',5,7,1.8); S.add(lamp);

/* ---------- Input ---------- */
const keys={}, MAP={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};
let playing=false, path=null, stick=null, target=null, open=null, moved=false, t0=0, done=false;
addEventListener('keydown',e=>{ if($('#page').open||$('#resumes').open) return; if(e.key==='Escape') return shut(); if(!playing||e.target.closest('details,a')&&!e.code.startsWith('Arrow')) return; if(MAP[e.code]){ keys[MAP[e.code]]=1; path=null; e.preventDefault() } });
addEventListener('keyup',e=>{ if(MAP[e.code]) keys[MAP[e.code]]=0 }); addEventListener('blur',()=>{ for(const k in keys) keys[k]=0 });
const cv=$('#c'), ray=new THREE.Raycaster(), ground=new THREE.Plane(new THREE.Vector3(0,1,0),0);
cv.addEventListener('pointerdown',e=>{ if(!playing) return; try{ cv.setPointerCapture(e.pointerId) }catch{} stick={x:e.clientX,y:e.clientY,dx:0,dy:0,t:performance.now()} });
cv.addEventListener('pointermove',e=>{ if(stick){ stick.dx=e.clientX-stick.x; stick.dy=e.clientY-stick.y; if(Math.hypot(stick.dx,stick.dy)>12) path=null } });
const up=e=>{ if(!stick) return; if(Math.hypot(stick.dx,stick.dy)<=12){ ray.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam); const q=ray.ray.intersectPlane(ground,new THREE.Vector3()); if(q){ const s=ST.find(s=>Math.abs(q.x-s.x)<3.6&&q.z>s.z-6&&q.z<s.z+2.4); s?go(s):(path=find(q.x,q.z)) } } stick=null };
cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',()=>stick=null);

/* Tap or pick a place and the marble finds its own way there. */
const GS=.5, GW=Math.floor(BX*2/GS), GH=Math.floor(BZ*2/GS), grid=new Uint8Array(GW*GH);
for(let j=0;j<GH;j++) for(let i=0;i<GW;i++){ const x=-BX+(i+.5)*GS, z=-BZ+(j+.5)*GS, r=BR+.12; grid[j*GW+i]=+(Math.abs(x)>BX-r||Math.abs(z)>BZ-r||solids.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+r:Math.abs(x-o.x)<o.w/2+r&&Math.abs(z-o.z)<o.d/2+r)) }
const cellOf=(x,z)=>{ const i=cl(Math.floor((x+BX)/GS),0,GW-1), j=cl(Math.floor((z+BZ)/GS),0,GH-1); let b=j*GW+i, m=1e9; if(!grid[b]) return b; for(let q=0;q<grid.length;q++) if(!grid[q]){ const d=(q%GW-i)**2+(Math.floor(q/GW)-j)**2; if(d<m){m=d;b=q} } return b };
function find(x,z){ const a=cellOf(P.x,P.z), b=cellOf(x,z), D=new Float32Array(GW*GH).fill(1e9), F=new Int32Array(GW*GH).fill(-1), N=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.42],[1,-1,1.42],[-1,1,1.42],[-1,-1,1.42]], bi=b%GW, bj=Math.floor(b/GW), O=[[0,a]]; D[a]=0;
  while(O.length){ let m=0; for(let i=1;i<O.length;i++) if(O[i][0]<O[m][0]) m=i; const c=O.splice(m,1)[0][1]; if(c===b) break; const ci=c%GW, cj=Math.floor(c/GW); for(const [dx,dz,w] of N){ const i=ci+dx, j=cj+dz; if(i<0||j<0||i>=GW||j>=GH) continue; const q=j*GW+i; if(grid[q]||w>1&&(grid[cj*GW+i]||grid[j*GW+ci])) continue; const d=D[c]+w; if(d<D[q]){ D[q]=d; F[q]=c; O.push([d+Math.hypot(i-bi,j-bj),q]) } } }
  const r=[]; for(let c=b;c>=0;c=F[c]) r.unshift(V2(-BX+(c%GW+.5)*GS,-BZ+(Math.floor(c/GW)+.5)*GS)); return r.length>1||a===b?r.slice(1):null }
function go(s){ start(); shut(); target=s; path=find(s.pad.x,s.pad.y); moved=true; tip(`Rolling to ${s.name}`) }

/* ---------- Interface ---------- */
let AC=null, sound=false; const tone=(f,t=.35,v=.09,type='sine',at=0)=>{ if(!sound) return; const o=AC.createOscillator(), g=AC.createGain(), n=AC.currentTime+at; o.type=type; o.frequency.value=f; g.gain.setValueAtTime(0,n); g.gain.linearRampToValueAtTime(v,n+.01); g.gain.exponentialRampToValueAtTime(.0001,n+t); o.connect(g).connect(AC.destination); o.start(n); o.stop(n+t) };
$('#snd').onclick=e=>{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); AC.resume(); sound=!sound; e.currentTarget.textContent=sound?'Sound on':'Sound off'; e.currentTarget.setAttribute('aria-pressed',sound); tone(660) };
let tipT=0; const tip=(t,ms=3200)=>{ const e=$('#tip'); e.textContent=t; e.style.opacity=1; clearTimeout(tipT); tipT=setTimeout(()=>e.style.opacity=0,ms) };
$('#dock').innerHTML=ST.map((s,i)=>`<button type="button" data-i="${i}">${s.name}</button>`).join('')+'<button type="button" id="hi">Contact</button>';
$('#dock').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; b.id==='hi'?panel('hello'):go(ST[b.dataset.i]); b.blur() };
function panel(id,extra=''){ const n=document.querySelector(`#page [data-s="${id}"]`).cloneNode(true); n.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); $('#body').replaceChildren(n); if(extra){ const p=document.createElement('p'); p.textContent=extra; n.insertBefore(p,n.children[1]) } $('#panel').scrollTop=0; $('#panel').classList.add('on'); open=id }
function shut(){ $('#panel').classList.remove('on'); open=null }
$('#x').onclick=()=>{ shut(); cv.focus() };
function power(s){ if(s.on) return; s.on=true; $('#dock').children[ST.indexOf(s)].classList.add('on'); const n=ST.filter(q=>q.on).length; $('#n1').textContent=n; dots(n<6?n+'/6':'hello',n<6?'parts on':''); [392,494,587,784].forEach((f,i)=>tone(f,.7,.07,'sine',i*.09)) }
function start(){ if(playing) return; playing=true; t0=performance.now(); document.body.classList.remove('wait'); $('#intro').classList.add('off'); cv.focus(); tip(matchMedia('(pointer:coarse)').matches?'Drag to roll. Or tap a place below.':'Roll with the arrow keys. Or click a place below.',7000) }
$('#play').onclick=start;

/* ---------- Loop ---------- */
const look=new THREE.Vector3(-3,0,2), eye=new THREE.Vector3(9,13,24), qr=new THREE.Quaternion(), ax=new THREE.Vector3(), view={x:0,y:0};
function hit(b,r,e=.45){ for(const o of solids){ let nx,nz,d; if(o.r){ nx=b.x-o.x; nz=b.z-o.z; const l=Math.hypot(nx,nz)||1; d=o.r+r-l; if(d<=0) continue; nx/=l; nz/=l } else { const px=cl(b.x,o.x-o.w/2,o.x+o.w/2), pz=cl(b.z,o.z-o.d/2,o.z+o.d/2); nx=b.x-px; nz=b.z-pz; const l=Math.hypot(nx,nz); if(l>=r) continue; if(l<1e-4){ const a=o.w/2-Math.abs(b.x-o.x), c=o.d/2-Math.abs(b.z-o.z); a<c?(nx=Math.sign(b.x-o.x),nz=0,d=a+r):(nx=0,nz=Math.sign(b.z-o.z),d=c+r) } else { nx/=l; nz/=l; d=r-l } }
    b.x+=nx*d; b.z+=nz*d; const v=b.vx*nx+b.vz*nz; if(v<0){ b.vx-=(1+e)*v*nx; b.vz-=(1+e)*v*nz; if(b===P&&v<-2.5) tone(150,.14,.12,'triangle') } }
  for(const [k,v,L] of [['x','vx',BX-r],['z','vz',BZ-r]]) if(Math.abs(b[k])>L){ b[k]=Math.sign(b[k])*L; b[v]*=-e } }
function step(h){
  let ix=(keys.r||0)-(keys.l||0), iz=(keys.d||0)-(keys.u||0); if(stick&&Math.hypot(stick.dx,stick.dy)>12){ ix=cl(stick.dx/70,-1,1); iz=cl(stick.dy/70,-1,1) }
  if(ix||iz){ if(!moved){ moved=true } }
  let A=26, top=9.5;
  if(path){ while(path.length&&Math.hypot(path[0].x-P.x,path[0].y-P.z)<(path.length>1?.75:.3)) path.shift(); if(!path.length) path=null; else { let k=0; const q=path[Math.min(path.length-1,2)], dx=q.x-P.x, dz=q.y-P.z, l=Math.hypot(dx,dz)||1, rem=path.length*GS, sp=Math.min(9,1.4+rem*1.7); P.vx+=(dx/l*sp-P.vx)*Math.min(1,h*7); P.vz+=(dz/l*sp-P.vz)*Math.min(1,h*7) } }
  const l=Math.hypot(ix,iz); if(l){ P.vx+=ix/Math.max(1,l)*A*h; P.vz+=iz/Math.max(1,l)*A*h } const f=Math.exp(-h*(l||path?1.15:2.6)); P.vx*=f; P.vz*=f; const v=Math.hypot(P.vx,P.vz); if(v>top){ P.vx*=top/v; P.vz*=top/v }
  P.x+=P.vx*h; P.z+=P.vz*h; hit(P,BR);
  for(const c of caps){ const dx=c.x-P.x, dz=c.z-P.z, d=Math.hypot(dx,dz)||1, m=BR+.56; if(d<m){ const nx=dx/d, nz=dz/d, rv=(P.vx-c.vx)*nx+(P.vz-c.vz)*nz; c.x=P.x+nx*m; c.z=P.z+nz*m; if(rv>0){ c.vx+=nx*rv*1.25; c.vz+=nz*rv*1.25; P.vx-=nx*rv*.28; P.vz-=nz*rv*.28; c.va+=(nx*P.vz-nz*P.vx)*.5; if(rv>1.2) tone(240+Math.random()*120,.07,.1,'square') } }
    for(const o of caps) if(o!==c){ const ex=o.x-c.x, ez=o.z-c.z, e=Math.hypot(ex,ez)||1; if(e<1.12){ const nx=ex/e, nz=ez/e, p=(1.12-e)/2; o.x+=nx*p; o.z+=nz*p; c.x-=nx*p; c.z-=nz*p; const rv=(c.vx-o.vx)*nx+(c.vz-o.vz)*nz; if(rv>0){ o.vx+=nx*rv*.85; o.vz+=nz*rv*.85; c.vx-=nx*rv*.85; c.vz-=nz*rv*.85 } } }
    const g=Math.exp(-h*3.2); c.vx*=g; c.vz*=g; c.va*=g; c.x+=c.vx*h; c.z+=c.vz*h; c.a+=c.va*h; hit(c,.56) } }
let last=performance.now(), acc=0, finishT=0;
function frame(n){ requestAnimationFrame(frame); const dt=Math.min(.05,(n-last)/1000); last=n; if($('#page').open) return; const T=n/1000;
  if(playing){ acc+=dt; while(acc>1/120){ const x=P.x,z=P.z; step(1/120); const dx=P.x-x, dz=P.z-z, d=Math.hypot(dx,dz); if(d>1e-5) ball.quaternion.premultiply(qr.setFromAxisAngle(ax.set(dz/d,0,-dx/d),d/BR)); acc-=1/120 } }
  ball.position.set(P.x,BR,P.z); halo.position.set(P.x,.035,P.z); lamp.position.set(P.x,1.9,P.z);
  for(const c of caps){ c.o.position.set(c.x,0,c.z); c.o.rotation.y=-c.a }
  for(const c of coins){ if(!c.got&&playing&&Math.hypot(c.x-P.x,c.z-P.z)<1.15){ c.got=T; const k=coins.filter(q=>q.got).length; $('#n2').textContent=k; const g=$('#got'); g.textContent=c.n; g.classList.remove('go'); void g.offsetWidth; g.classList.add('go'); tone(880+k*40,.4,.08); tone(1320+k*40,.5,.05,'sine',.07) }
    if(c.got){ const u=(T-c.got)/.6; if(u>1){ c.g.visible=c.s.visible=false; continue } c.g.position.y=.85+u*2.4; c.g.rotation.y+=dt*16; c.g.scale.setScalar(1-u*u); c.s.material.opacity=.5*(1-u) } else { c.g.rotation.y=still?0:Math.sin(T*1.3+c.x)*.75; c.g.position.y=.85+(still?0:Math.sin(T*2+c.x)*.07) } }
  let near=null; for(const s of ST){ const d=Math.hypot(s.pad.x-P.x,s.pad.y-P.z); if(playing&&d<1.25){ near=s; if(!s.in){ s.in=true; if(!target||target===s){ power(s); target=null; panel(s.id) } } } else if(d>2.4){ if(s.in&&open===s.id) shut(); s.in=false }
    if(s.on&&s.lit<1){ s.lit=Math.min(1,s.lit+dt/1.3); s.wire.geometry.setDrawRange(0,Math.floor(s.count/6*ss(s.lit))*6) } s.scr.color.setScalar(mix(.1,s.dev?1:.94,ss(s.lit*2.2)));
    s.glow.material.opacity=s.on?.55:.34+(still?0:Math.sin(T*3)*.16) }
  if(!done&&ST.every(s=>s.on)&&ST.every(s=>s.lit>=1)&&!ST.some(s=>s.in)){ done=true; const q=Math.round((n-t0)/1000); panel('hello',`You powered the whole board in ${q>=60?Math.floor(q/60)+' min ':''}${q%60} s. Thank you for playing.`); [523,659,784,1047].forEach((f,i)=>tone(f,1.2,.08,'sine',i*.13)); finishT=T }
  if(finishT){ const u=T-finishT; ST.forEach((s,i)=>s.wire.material.color.set('#ffd284').multiplyScalar(1.7+(still?0:Math.max(0,Math.sin(u*4-i))*1.4))) }
  /* Camera: follows the marble, leans in on an open station, and leaves room for the panel. */
  const W=innerWidth, H=innerHeight, tall=W<=720||W<=H, s=near&&open===near.id?near:null, k=1-Math.exp(-dt*(still?60:playing?3.4:1.5)), out=tall?1.32:1; let tx,ty,tz,ex,ey,ez;
  if(!playing){ const a=still?.3:Math.sin(T*.12)*.35+.25; tx=tall?0:-2.5; ty=0; tz=tall?8:2; ex=tx+Math.sin(a)*26; ey=15*out; ez=tz+Math.cos(a)*23*out }
  else if(done&&open==='hello'){ tx=0;ty=0;tz=.6; ex=0; ey=12.5*out; ez=8.5*out }
  else if(s){ const out=tall?1.62:1; tx=s.x; ty=1.2; tz=s.z+.9; ex=s.x; ey=8.4*out; ez=s.z+11.4*out } else { tx=P.x; ty=0; tz=P.z-1.4; ex=P.x*.96; ey=15*out; ez=P.z+13.2*out }
  look.lerp(ax.set(tx,ty,tz),k); eye.lerp(ax.set(ex,ey,ez),k); cam.position.copy(eye); cam.lookAt(look);
  const sx=open&&!tall?.15:0, sy=open&&tall?.2:0; view.x=mix(view.x,sx,k); view.y=mix(view.y,sy,k); cam.setViewOffset(W,H,view.x*W,view.y*H,W,H);
  sun.target.position.set(look.x,0,look.z); sun.position.set(look.x-9,19,look.z-8); R.render(S,cam) }
function size(){ R.setPixelRatio(Math.min(devicePixelRatio||1,1.75)); R.setSize(innerWidth,innerHeight,false); cam.aspect=innerWidth/innerHeight; cam.updateProjectionMatrix() }
addEventListener('resize',size); size(); window.ready=true; window.game={P,ST,go,start,caps,coins}; requestAnimationFrame(frame);
