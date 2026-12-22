/* Native-scroll narratives: no scroll hijacking, timers or continuous offscreen animation. */
(function(){
  const q=(s,el=document)=>el.querySelector(s), qa=(s,el=document)=>[...el.querySelectorAll(s)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const isQuick=()=>document.body.classList.contains('index-mode');
  const panel=q('.orbit-explorer'); if(!panel)return;
  const surface=q('#orbit-surface'),canvas=q('#orb'),ctx=canvas.getContext('2d');
  const buttons=qa('[data-orbit]'),steps=qa('[data-orbit-step]');
  const aspects=steps.map((step,i)=>({
    label:q('.orbit-step-label',step).textContent,
    title:q('h2',step).textContent,copy:q('p:not(.orbit-step-label)',step).textContent,
    key:step.id.replace('aspect-',''),
    color:['#ff805b','#8bb8ff','#99dabb','#ffd083','#b4b6ff','#79d8dc'][i],
    symbol:['⌘','{ }','⌁','✓','✳','⟐'][i]
  }));
  let index=0,seen=-1,phase=0,drag=null,suppress=false,W=0,H=0,dpr=1,paintQueued=0,scrollQueued=0,scrollInView=true;
  const normalize=i=>(i+aspects.length)%aspects.length;
  function select(i,{rotate=true}={}){
    index=normalize(i);const d=aspects[index];
    panel.style.setProperty('--orbit-accent',d.color);q('#orbit-count').textContent=String(index+1).padStart(2,'0')+' / 06';
    q('#orbit-domain').textContent=d.label.toUpperCase();q('#orbit-idea').textContent=d.title;q('#orbit-copy').textContent=d.copy;
    q('#orbit-symbol').textContent=d.symbol;q('#orbit-link').textContent='Explore '+d.label.toLowerCase()+' ↗';
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===index)));
    steps.forEach((step,n)=>{step.classList.toggle('aspect-active',n===index);if(n===index)step.setAttribute('aria-current','step');else step.removeAttribute('aria-current')});
    if(rotate)phase=index*.93;queuePaint();
  }
  function resize(){
    const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
    W=rect.width;H=rect.height;dpr=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);queuePaint();
  }
  // True 3-D geometry projected into a small low-DPI canvas.
  function draw(){
    paintQueued=0;if(!ctx||!W||!H||!scrollInView)return;
    ctx.clearRect(0,0,W,H);
    const radius=Math.min(W,H)*.34,cx=W/2,cy=H/2,col=aspects[index].color,rot=phase,tilt=.23;
    const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.48);glow.addColorStop(0,col+'18');glow.addColorStop(1,col+'00');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    function project(lat,lon,r=radius){
      const x=Math.cos(lat)*Math.cos(lon+rot),y=Math.sin(lat),z=Math.cos(lat)*Math.sin(lon+rot);
      const yy=y*Math.cos(tilt)-z*Math.sin(tilt),zz=y*Math.sin(tilt)+z*Math.cos(tilt),p=1+.12*zz;
      return [cx+x*r*p,cy-yy*r*p,zz];
    }
    function line(fn,from,to,segments){
      let prev=fn(from);for(let i=1;i<=segments;i++){const curr=fn(from+(to-from)*i/segments);ctx.beginPath();ctx.moveTo(prev[0],prev[1]);ctx.lineTo(curr[0],curr[1]);ctx.strokeStyle=(curr[2]+prev[2]>0?col+'83':col+'27');ctx.lineWidth=.8;ctx.stroke();prev=curr}
    }
    for(let n=0;n<13;n++)line(t=>project(t,n*Math.PI/6),-Math.PI/2,Math.PI/2,32);
    for(let n=-4;n<=4;n++)line(t=>project(n*Math.PI/10,t),0,Math.PI*2,56);
    // Rings emphasize the currently selected engineering domain.
    for(let i=0;i<3;i++){ctx.save();ctx.translate(cx,cy);ctx.rotate([-.58,.48,1.17][i]+phase*.11);ctx.beginPath();ctx.ellipse(0,0,radius*1.39,radius*(.40+i*.17),0,0,Math.PI*2);ctx.strokeStyle=i===0?col:col+'53';ctx.lineWidth=i===0?1.6:.8;ctx.stroke();const a=rot+i*2.1;ctx.beginPath();ctx.arc(Math.cos(a)*radius*1.39,Math.sin(a)*radius*(.40+i*.17),i===0?4.5:3,0,Math.PI*2);ctx.fillStyle=i===0?col:'#e3e6ed';ctx.fill();ctx.restore()}
    for(let i=0;i<6;i++){const p=project((i%3-1)*.43,i*Math.PI/3);if(p[2]<-.28)continue;ctx.beginPath();ctx.arc(p[0],p[1],i===index?5:2.8,0,Math.PI*2);ctx.fillStyle=i===index?col:col+'9c';ctx.fill()}
  }
  function queuePaint(){if(!paintQueued)paintQueued=requestAnimationFrame(draw)}
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else addEventListener('resize',resize,{passive:true});
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{scrollInView=es[0].isIntersecting;if(scrollInView)queuePaint()},{rootMargin:'100px'}).observe(panel);
  resize();select(0);
  buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
  q('.orbit-prev').addEventListener('click',()=>select(index-1));q('.orbit-next').addEventListener('click',()=>select(index+1));
  surface.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();select(e.key==='Home'?0:e.key==='End'?5:index+(e.key==='ArrowLeft'?-1:1))}});
  surface.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;suppress=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,phase,index,moved:false};});
  surface.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.1){drag.moved=true;surface.setPointerCapture(e.pointerId);surface.classList.add('dragging')}if(drag.moved){e.preventDefault();if(!reduced.matches&&!isQuick()){phase=drag.phase+dx*.012;queuePaint()}}});
  function finish(e,cancel=false){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;surface.classList.remove('dragging');if(d.moved){suppress=true;const dx=e.clientX-d.x;select(cancel||Math.abs(dx)<28?d.index:d.index+(dx<0?1:-1));if(surface.hasPointerCapture(e.pointerId))surface.releasePointerCapture(e.pointerId)}}
  surface.addEventListener('pointerup',e=>finish(e));surface.addEventListener('pointercancel',e=>finish(e,true));surface.addEventListener('lostpointercapture',e=>finish(e,true));surface.addEventListener('pointerleave',e=>{if(drag&&!drag.moved&&e.pointerType!=='touch')drag=null});
  surface.addEventListener('click',e=>{if(suppress&&e.detail!==0){suppress=false;e.preventDefault();return}suppress=false;select(index+1)});
  q('#orbit-link').addEventListener('click',()=>setSkill(aspects[index].key));
  qa('[data-skill-link]').forEach(a=>a.addEventListener('click',()=>setSkill(a.dataset.skillLink)));
  const stories=qa('.scroll-story').map(article=>({article,visual:q('.build-visual',article),beats:qa('.project-beat',article),tabs:qa('.screen-tab',article),indicator:q('.scroll-case-step',article),bar:q('.project-scroll-progress i',article),seen:-1}));
  function storyFrame(){
    scrollQueued=0;
    if(isQuick())return;
    const home=q('.hero-story').getBoundingClientRect(),p=panel.getBoundingClientRect(),small=innerWidth<=760;
    if(home.bottom>0&&home.top<innerHeight){
      const focus=small?Math.min(innerHeight*.86,p.bottom+90):innerHeight*.57;
      let i=-1;for(let n=0;n<steps.length;n++){if(steps[n].getBoundingClientRect().top<=focus)i=n}
      if(i>=0){
        const r=steps[i].getBoundingClientRect(),fraction=Math.max(0,Math.min(1,(focus-r.top)/Math.max(r.height,1)));
        if(i!==seen){seen=i;select(i,{rotate:false})}
        if(!drag&&!reduced.matches){phase=index*.93+fraction*.8;queuePaint()}
        q('.orbit-progress span').style.width=((i+fraction)/steps.length*100)+'%';
      }else{seen=-1;q('.orbit-progress span').style.width='0%'}
    }
    for(const story of stories){
      const rect=story.article.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)continue;
      const v=story.visual.getBoundingClientRect(),focus=small?Math.min(innerHeight*.88,v.bottom+90):innerHeight*.56;
      let n=0;for(let x=0;x<story.beats.length;x++)if(story.beats[x].getBoundingClientRect().top<=focus)n=x;
      const step=story.beats[n].getBoundingClientRect(),fraction=Math.max(0,Math.min(1,(focus-step.top)/Math.max(1,step.height)));
      if(n!==story.seen){story.seen=n;story.indicator.textContent=String(n+1).padStart(2,'0')+' / 04';story.beats.forEach((b,i)=>b.classList.toggle('beat-active',i===n));const tab=story.tabs[Math.min(n,story.tabs.length-1)];if(tab&&!tab.classList.contains('active'))tab.click()}
      if(story.bar)story.bar.style.width=((n+fraction)/story.beats.length*100)+'%';
    }
  }
  function queueScroll(){if(!scrollQueued)scrollQueued=requestAnimationFrame(storyFrame)}
  addEventListener('scroll',queueScroll,{passive:true});addEventListener('resize',queueScroll,{passive:true});
  q('#mode').addEventListener('click',()=>{if(!isQuick()){seen=-1;stories.forEach(s=>s.seen=-1);queueScroll()}else queuePaint()});
  if(reduced.addEventListener)reduced.addEventListener('change',queueScroll);
  queueScroll();
})();
