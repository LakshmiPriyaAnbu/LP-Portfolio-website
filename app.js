{
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss=x=>(x=cl(x),x*x*(3-2*x)), mix=(a,b,t)=>a+(b-a)*t;
let W=1,H=1,D=1,tall=false,dirty=true,y=scrollY,mx=0,my=0,tx=0,ty=0,lx=-1e5,ly=-1e5;
const top=e=>e.getBoundingClientRect().top;

/* The key press: 49 rendered frames, driven by one short scroll. */
const N=49, film=$('#film'), g=film.getContext('2d',{alpha:false}), im=[], order=[0,48];
for(const st of [12,4,2,1]) for(let i=0;i<N;i+=st) if(!order.includes(i)) order.push(i);
let nx=0; const pull=()=>{ if(nx>=N) return; const i=order[nx++], a=new Image(); a.onload=()=>{im[i]=a;dirty=true;pull()}; a.onerror=pull; a.src='k/'+String(i).padStart(2,'0')+'.webp' };
for(let i=0;i<5;i++) pull();
const PARTS=[[.545,.13],[.632,.35],[.665,.54],[.668,.655],[.632,.8]], hero=$('#hero'), h1=$('h1',hero), heroRow=$('.row',hero), parts=$('#parts'), lis=$$('li',parts), wires=$('#wires');
wires.innerHTML=lis.map(()=>'<path pathLength="1" stroke-dasharray="1"/><circle r="4.5"/>').join('');
let box=[0,0,1,1];
function key(){
  const p=still?(y>H*.55?1:0):cl(y/(H*1.12)), t=ss(p)*.55+p*.45, f=Math.round(t*(N-1));
  let a=im[f]; for(let d=1;!a&&d<N;d++) a=im[f-d]||im[f+d];
  if(a){ const iw=a.naturalWidth, ih=a.naturalHeight, hh=tall?H*mix(1,.74,ss((p-.5)/.4)):H, s=Math.max(W/iw,hh/ih)*1.02, w=iw*s, h=ih*s, fx=tall?mix(.62,.66,p):.5;
    box=[tall?cl(W/2-w*fx,W-w,0):(W-w)/2+mx*W*.008,(hh-h)/2,w,h]; g.setTransform(D,0,0,D,0,0); g.fillStyle='#8a4450'; g.fillRect(0,0,W,H); g.drawImage(a,...box) }
  const o=1-ss((p-.04)/.2); hero.style.opacity=o; heroRow.style.visibility=o?'':'hidden'; hero.style.pointerEvents=o>.5?'':'none'; h1.style.transform=`scaleY(${mix(.3,1,o)})`;
  const q=(p-.78)/.22; parts.style.visibility=q>0?'visible':'hidden'; parts.style.opacity=ss(q*4);
  const r0=parts.parentElement.getBoundingClientRect();
  lis.forEach((l,i)=>{ const u=still?+(q>0):ss(q*2.6-i*.32); l.style.opacity=u; if(tall||q<=0){ wires.style.opacity=0; return } wires.style.opacity=1;
    const s=l.lastElementChild, R=document.createRange(); R.selectNodeContents(s); const b=R.getBoundingClientRect(), x0=b.right+14, y0=b.top-r0.top+b.height/2, x1=box[0]+box[2]*PARTS[i][0], y1=box[1]+box[3]*PARTS[i][1], xm=Math.max(x0+20,x1-Math.abs(y1-y0)*.6-24);
    const P=wires.children[i*2], C=wires.children[i*2+1]; P.setAttribute('d',`M${x0},${y0}H${xm}L${x1-24},${y1}H${x1}`); P.setAttribute('stroke-dashoffset',1-u); C.setAttribute('cx',x1); C.setAttribute('cy',y1); C.style.opacity=ss(u*4-3) }) }

/* Every change of screen runs top to bottom. The old screen stays still, brass-edged key tiles fall over it,
   and the new screen is uncovered behind them, already in its final place. Nothing slides while you read. */
const wipe=$('#wipe'), wx=wipe.getContext('2d'), holds=$$('.hold');
const JUMPS=[[$('#key'),$('#work'),'WORK','#205c53'],[holds[0],holds[1],'','#205c53'],[holds[1],holds[2],'','#205c53'],[$('#work'),$('#experience'),'DEVICES','#d2bd9d'],[$('#experience'),$('#about'),'ABOUT','#8a4450'],[$('#about'),$('#beyond'),'BEYOND','#205c53'],[$('#beyond'),$('#px'),'','#205c53']]
  .map(([a,b,w,c])=>({a,b,w,c,t:0,on:false}));
const off=e=>{ let t=0; for(;e;e=e.offsetParent) t+=e.offsetTop; return t };
let drawn=false;
function jumps(){
  if(still) return; let live=null;
  for(const j of JUMPS){ const d=H-(j.t-y); if(d>0&&d<H) live=[j,d/H]; else if(j.on){ j.a.style.transform=j.b.style.transform=j.b.style.clipPath=''; j.on=false } }
  if(!live){ if(drawn){ wx.setTransform(1,0,0,1,0,0); wx.clearRect(0,0,wipe.width,wipe.height); drawn=false } return }
  const [j,p]=live, d=p*H; j.on=true; drawn=true;
  j.a.style.transform=`translateY(${d}px)`; j.b.style.transform=`translateY(${d-H}px)`;
  const n=tall?6:12, cell=W/n, rows=Math.ceil(H/cell), lead=cell*2.1, late=cell*1.5, f=[], pts=['0px 0px'], a0=Math.floor((n-j.w.length)/2), mid=Math.floor(rows/2);
  for(let i=0;i<n;i++){ f[i]=p*(H+lead+late+cell*.2)-((i*37)%n)/n*late; const h=cl(f[i]-lead,0,H); pts.push(`${i*cell}px ${h}px`,`${(i+1)*cell+.5}px ${h}px`) }
  pts.push('100% 0px'); j.b.style.clipPath=`polygon(${pts.join()})`;
  wx.setTransform(D,0,0,D,0,0); wx.clearRect(0,0,W,H); wx.textAlign='center'; wx.textBaseline='middle';
  for(let i=0;i<n;i++) for(let r=0;r<rows;r++){ const Y0=r*cell, clip=cl(f[i]-lead,0,H); if(Y0+cell<=clip) continue; const q=ss((f[i]-Y0)/(cell*1.35)); if(q<=0) break;
    const m=cell*mix(.55,1,q)+1.8*ss((q-.9)/.08), X=i*cell+(cell-m)/2, Y=Y0+(cell-m)/2-(1-q)*cell*.5, R=cell*.12*(1-q**4);
    wx.save(); wx.beginPath(); wx.rect(0,clip,W,H); wx.clip(); wx.globalAlpha=Math.min(1,q*3); wx.fillStyle=j.c; wx.beginPath(); wx.roundRect(X,Y,m,m,R); wx.fill();
    if(q<.93){ wx.globalAlpha=ss((1-q)*1.6)*.9; wx.strokeStyle='#e3bb7e'; wx.lineWidth=1.5; wx.stroke() }
    const ch=r===mid&&j.w[i-a0]; if(ch){ wx.globalAlpha=q; wx.fillStyle=j.c==='#d2bd9d'?'#35101f':'#f8e9d6'; wx.font=`600 ${cell*.42}px Fahkwang`; wx.fillText(ch,X+m/2,Y+m/2) } wx.restore() } }

/* Depth pictures: near parts move more than far ones, with the pointer and with the scroll. */
const deps=$$('.depth').map(box=>{ const o={box,ok:false}, img=$('img',box), dz=new Image(), c=document.createElement('canvas'), gl=c.getContext('webgl',{antialias:false}); if(!gl||still) return o;
  const start=()=>{ if(!img.complete||!img.naturalWidth||!dz.complete||!dz.naturalWidth||o.ok) return;
    const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);return q}, P=gl.createProgram();
    gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(P,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D I,Z;uniform vec4 B;uniform vec2 O;void main(){vec2 u=B.xy+v*B.zw;vec2 q=u;for(int i=0;i<4;i++){float d=texture2D(Z,q).r;q=u-O*(d-.45);}gl_FragColor=texture2D(I,clamp(q,.001,.999));}'));
    gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    [img,dz].forEach((s,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});
    gl.uniform1i(gl.getUniformLocation(P,'I'),0);gl.uniform1i(gl.getUniformLocation(P,'Z'),1);Object.assign(o,{gl,c,B:gl.getUniformLocation(P,'B'),O:gl.getUniformLocation(P,'O'),r:img.naturalWidth/img.naturalHeight,ok:true}); box.append(c); dirty=true };
  img.loading='eager'; img.addEventListener('load',start); dz.onload=start; dz.crossOrigin='anonymous'; dz.src=box.dataset.d; start(); return o });
function depth(o){ if(!o.ok) return; const R=o.box.getBoundingClientRect(); if(R.top>H||R.bottom<0) return; const k=Math.min(D,1.75), w=Math.round(R.width*k), h=Math.round(R.height*k); if(o.c.width!==w||o.c.height!==h){o.c.width=w;o.c.height=h}
  const z=.94, a=R.width/R.height, bw=(a>o.r?1:a/o.r)*z, bh=(a>o.r?o.r/a:1)*z, fx=+o.box.dataset.fx, s=cl(top(o.box.closest('.hold,.shot'))/H,-1,1);
  o.gl.viewport(0,0,w,h); o.gl.uniform4f(o.B,cl(fx-bw/2,(1-z)/2,1-(1-z)/2-bw)*(a>o.r?0:1)+(a>o.r?(1-bw)/2:0),(1-bh)/2,bw,bh); o.gl.uniform2f(o.O,mx*.05,my*.04-s*.07); o.gl.drawArrays(o.gl.TRIANGLES,0,3) }

/* Last screen: start inside one jade sub-pixel, pull back until mulberry, jade and champagne blend into light. */
const lcd=$('#lcd'), gl=lcd.getContext('webgl',{antialias:false}), end=$('#end'), px=$('#px'); let U={},cols=150,rn=90,fc=[0,0];
if(gl){
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}, P=gl.createProgram();
  gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 R,S,F,G,C;uniform float Z,M,A;uniform sampler2D T;
  void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),w=(q-S)/Z+F,c=floor(w),f=w-c;
  float on=1.-texture2D(T,(c+.5)/G).r;if(c.x<0.||c.y<0.||c.x>=G.x||c.y>=G.y)on=1.;
  float s=floor(f.x*3.),u=fract(f.x*3.);vec3 col=s<1.?vec3(.541,.267,.314):s<2.?vec3(.125,.361,.325):vec3(.824,.741,.616);
  float px=1.5/Z,gx=smoothstep(0.,px*3.+.02,min(u,1.-u)-.06),gy=smoothstep(0.,px+.01,min(f.y,1.-f.y)-.03);
  vec3 gap=vec3(.945,.894,.816),ink=vec3(.208,.063,.122);vec3 sub=mix(gap,mix(ink,col,on),mix(1.,gx*gy,M));
  float e=max(smoothstep(8.,46.,Z/A),1.-smoothstep(0.,1.,distance(q,C)/(R.y*.2)));
  gl_FragColor=vec4(mix(mix(ink,gap,on),sub,e),1.);}`)); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const l=gl.getAttribLocation(P,'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(const n of 'RSFGZMAC') U[n]=gl.getUniformLocation(P,n); gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
}
function letters(){ if(!gl) return; cols=tall?64:150; rn=Math.ceil(cols*H/W); const c=document.createElement('canvas'); c.width=cols; c.height=rn; const x=c.getContext('2d',{willReadFrequently:true});
  x.fillStyle='#000'; x.fillRect(0,0,cols,rn); x.fillStyle='#fff'; const word='hello'; let fs=100; x.font=`600 ${fs}px Fahkwang`; fs=Math.min(fs*(cols*.9)/x.measureText(word).width,rn*(tall?.4:.6)); x.font=`600 ${fs}px Fahkwang`;
  x.fillText(word,(cols-x.measureText(word).width)/2,rn*(tall?.44:.6)); const d=x.getImageData(0,0,cols,rn); for(let i=0;i<d.data.length;i+=4) d.data[i]=d.data[i+1]=d.data[i+2]=d.data[i]>110?255:0;
  let best=1e9; for(let j=0;j<rn;j++) for(let i=0;i<cols;i++) if(!d.data[(j*cols+i)*4]){ const q=Math.hypot(i-cols/2,j-rn*.4); if(q<best){best=q;fc=[i+.5,j+.5]} }
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,d); for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST); for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE) }
function pixel(){ const t=JUMPS[6].t-y; if(t>H) return; const p=still?1:cl(-t/(px.offsetHeight-H)), e=ss(p/.78), k=Math.min(D,1.5), w=lcd.width, h=lcd.height, z1=w/cols, z0=Math.max(w*3.6,h*1.25), z=z0*Math.pow(z1/z0,e);
  end.style.opacity=ss((p-.72)/.14); end.classList.toggle('on',p>.8); if(!gl){ px.style.background='#f1e4d0'; return }
  gl.viewport(0,0,w,h); gl.uniform2f(U.R,w,h); gl.uniform2f(U.S,mix(w/2,fc[0]*z1,e),mix(h/2,fc[1]*z1,e)); gl.uniform2f(U.F,...fc); gl.uniform2f(U.G,cols,rn); gl.uniform1f(U.Z,z); gl.uniform1f(U.A,k); gl.uniform1f(U.M,ss(e/.06)); gl.uniform2f(U.C,p>.8?lx*k:-1e5,ly*k); gl.drawArrays(gl.TRIANGLES,0,3) }

const place=()=>{ for(const j of JUMPS) j.t=off(j.b); for(const a of navs) a.y=off(a.t); dirty=true };
const me=$('#me'), meI=$('#me img'), head=$('header'), navs=$$('header a[href^="#"]:not(.n):not([data-cv])').map(a=>(a.t=a.hash==='#contact'?$('#px'):$(a.hash),a)); let py=0, last='';
function size(){ W=document.documentElement.clientWidth; H=innerHeight; D=Math.min(devicePixelRatio||1,2); tall=W<=760||W<=H; film.width=W*D; film.height=H*D; g.fillStyle='#8a4450'; g.fillRect(0,0,film.width,film.height); const k=Math.min(D,1.5); lcd.width=W*k; lcd.height=H*k;
  wipe.width=W*D; wipe.height=H*D; place(); letters(); dirty=true }
function tick(){ y=scrollY; mx=mix(mx,still?0:tx,.07); my=mix(my,still?0:ty,.07); const k=[y,mx.toFixed(3),my.toFixed(3),lx,ly].join();
  if(k!==last||dirty){ last=k; dirty=false; jumps(); if(y<H*3.6) key(); deps.forEach(depth); pixel();
    if(!still){ const r=me.getBoundingClientRect(); if(r.top<H&&r.bottom>0) meI.style.transform=`translateY(${cl((r.top+r.height/2-H/2)/H,-1,1)*7}%)` }
    if(Math.abs(y-py)>3){ head.classList.toggle('bar',y>H*.3); py=y; let cur=null; for(const a of navs) if(a.y-y<H*.4) cur=a; for(const a of navs) a===cur?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current') } }
  requestAnimationFrame(tick) }
addEventListener('resize',size); addEventListener('pointermove',e=>{ if(e.pointerType==='mouse'){ tx=.5-e.clientX/W; ty=.5-e.clientY/H; lx=e.clientX; ly=e.clientY } });
/* Enter on the first screen presses the key. */
addEventListener('keydown',e=>{ if(e.key==='Enter'&&y<H*.4&&!e.target.closest('a,button')){ e.preventDefault(); if(still) return scrollTo(0,H*1.12); const a=scrollY,b=H*1.14,t0=performance.now(); let stop=0; addEventListener('wheel',()=>stop=1,{once:true,passive:true}); const s=n=>{ if(stop) return; const u=cl((n-t0)/2600); scrollTo({top:mix(a,b,ss(u)),behavior:'instant'}); if(u<1) requestAnimationFrame(s) }; requestAnimationFrame(s) } });
document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="#"]'); if(!a) return; e.preventDefault(); scrollTo({top:a.hash==='#contact'?JUMPS[6].t+px.offsetHeight-H:a.hash==='#key'?0:off($(a.hash))+1,behavior:'instant'}); dirty=true });
$('#copy').addEventListener('click',async e=>{ const b=e.currentTarget; try{ await navigator.clipboard.writeText($('#end .m').textContent); b.textContent='Copied' }catch{ b.textContent='Select the address to copy it' } setTimeout(()=>b.textContent='Copy email',2200) });
size(); tick(); document.fonts.load('600 40px Fahkwang').then(size); new ResizeObserver(()=>{ if(!JUMPS.some(j=>j.on)) place() }).observe(document.body); addEventListener('load',size);
}
