/* Native-scroll narratives: no scroll hijacking, timers or continuous offscreen animation. */
(function(){
  const q=(s,el=document)=>el.querySelector(s), qa=(s,el=document)=>[...el.querySelectorAll(s)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-height:590px), (max-width:340px) and (max-height:720px)');
  const projectCompact=matchMedia('(max-width:900px) and (max-height:690px)');
  const isQuick=()=>document.body.classList.contains('index-mode');
  const isTour=()=>document.body.classList.contains('tour-mode');
  const pinOrbit=()=>document.body.classList.contains('pin-orbit');
  const focusLine=()=>q('.topbar').getBoundingClientRect().bottom+4;
  const panel=q('.orbit-explorer'); if(!panel)return;
  const surface=q('#orbit-surface'),canvas=q('#orb'),ctx=canvas.getContext('2d');
  const buttons=qa('[data-orbit]'),steps=qa('[data-orbit-step]');
  const aspects=steps.map((step,i)=>({
    label:q('.orbit-step-label',step).textContent,
    title:q('h2',step).textContent,copy:q('p:not(.orbit-step-label)',step).textContent,
    key:step.id.replace('aspect-',''),tech:q('.aspect-tech',step).textContent,
    image:['scene-connected.webp','scene-git.webp','scene-embedded.webp','scene-quality.webp','scene-server.webp','scene-security.webp'][i],
    color:['#8fa9ff','#77c9ff','#75e3d2','#ffd08b','#b5a5ff','#78e1ec'][i],
    symbol:['⌘','{ }','⌁','✓','✳','⟐'][i]
  }));
  const orbitImage=q('#orbit-image');
  let imageRequest=0;
  function changeBackdrop(img,url){if(!img||img.getAttribute('src')===url)return;const ticket=++imageRequest;img.src=url;img.decode?.().then(()=>{if(ticket===imageRequest&&!reduced.matches&&!isQuick()){img.getAnimations().forEach(a=>a.cancel());img.animate([{opacity:.15,transform:'scale(1.045)'},{opacity:.86,transform:'scale(1)'}],{duration:520,easing:'cubic-bezier(.2,.75,.2,1)'})}}).catch(()=>{})}
  let index=0,seen=-1,phase=0,drag=null,suppress=false,W=0,H=0,dpr=1,paintQueued=0,scrollQueued=0,scrollInView=true;
  const normalize=i=>(i+aspects.length)%aspects.length;
  function select(i,{rotate=true}={}){
    index=normalize(i);const d=aspects[index];
    panel.style.setProperty('--orbit-accent',d.color);q('#orbit-count').textContent=String(index+1).padStart(2,'0')+' / 06';
    q('#orbit-domain').textContent=d.label.toUpperCase();q('#orbit-idea').textContent=d.title;q('#orbit-copy').textContent=d.copy;
    q('#orbit-tech').textContent=d.tech;changeBackdrop(orbitImage,'assets/'+d.image);q('#orbit-symbol').textContent=d.symbol;q('#orbit-link').textContent='Explore '+d.label.toLowerCase()+' ↗';
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===index)));
    steps.forEach((step,n)=>{step.classList.toggle('aspect-active',n===index);if(n===index)step.setAttribute('aria-current','step');else step.removeAttribute('aria-current')});
    if(rotate){phase=index*.93;q('.orbit-progress span').style.width=((index+1)/aspects.length*100)+'%'}queuePaint();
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
  const storyImage={'redis':'scene-redis.webp','git':'scene-git.webp','spend':'scene-spend.webp'};
  const stories=qa('.scroll-story').map(article=>{
    const visual=q('.build-visual',article),key=article.dataset.story;
    const background=document.createElement('div');background.className='project-context';
    const img=document.createElement('img');img.src='assets/'+storyImage[key];img.alt='';img.loading='lazy';img.decoding='async';img.width=1600;img.height=900;background.append(img);
    visual.prepend(background);
    const credit=document.createElement('span');credit.className='scene-credit project-credit';credit.textContent='Illustrative scene';visual.append(credit);
    const story={article,visual,beats:qa('.project-beat',article),tabs:qa('.screen-tab',article),indicator:q('.scroll-case-step',article),bar:q('.project-scroll-progress i',article),chapters:qa('[data-chapter]',article),overview:q('[data-overview]',article),label:q('.scene-beat-label',article),title:q('.scene-beat-title',article),description:q('.scene-beat-description',article),seen:-1,current:0};
    story.chapters.forEach((button,i)=>button.addEventListener('click',()=>{
      selectProjectBeat(story,i,true);
      if(isTour()&&!reduced.matches){
        // Align the native scroll position to the selected chapter, so a queued
        // scroll event cannot immediately overwrite a deliberate tap.
        story.seen=i;
        const marker=story.beats[i].getBoundingClientRect();
        window.scrollBy({top:marker.top-focusLine()+Math.min(20,marker.height*.1),behavior:'instant'});
      }
    }));
    story.tabs.forEach(button=>button.addEventListener('click',()=>{if(story.current===0)visual.classList.remove('scene-problem')}));
    story.overview.addEventListener('click',()=>showOverview(story));
    showOverview(story);
    return story;
  });
  function showOverview(story){
    story.current=-1;
    story.visual.classList.add('scene-overview-active');
    story.visual.classList.remove('scene-problem');
    story.overview.setAttribute('aria-pressed','true');
    story.chapters.forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  function selectProjectBeat(story,n,manual=false){
    const beat=story.beats[n];if(!beat)return;
    story.current=n;
    story.visual.classList.remove('scene-overview-active');
    story.overview.setAttribute('aria-pressed','false');
    story.indicator.textContent=String(n+1).padStart(2,'0')+' / 04';
    story.beats.forEach((b,i)=>b.classList.toggle('beat-active',i===n));
    story.chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    story.label.textContent=q('.beat-label',beat).textContent.replace(/^\d+\s*\/\s*/,'');
    story.title.textContent=q('h4',beat).textContent;
    story.description.replaceChildren(...qa('.project-points li',beat).map(li=>li.cloneNode(true)));
    const tab=story.tabs[Math.min(Math.max(0,n-1),story.tabs.length-1)];if(tab&&!tab.classList.contains('active'))tab.click();
    story.visual.classList.toggle('scene-problem',n===0&&isTour());
    if(manual&&story.bar)story.bar.style.width=((n+1)/story.beats.length*100)+'%';
    if(!reduced.matches&&!isQuick()){
      const copy=q('.project-stage-copy',story.visual);
      copy.getAnimations().forEach(a=>a.cancel());
      copy.animate([{opacity:.48,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.2,.75,.2,1)'});
    }
  }
  // Enable scene mode only after controls and source narratives are ready.
  document.body.classList.add('cinematic-enhanced');
  function pageMeasure(){document.documentElement.style.setProperty('--page-width',document.documentElement.clientWidth+'px')}pageMeasure();addEventListener('resize',pageMeasure,{passive:true});
  if('IntersectionObserver'in window){const sceneObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');sceneObserver.unobserve(e.target)}}),{threshold:.14});qa('.wide-shot,.build-visual').forEach(e=>sceneObserver.observe(e));}
  function storyFrame(){
    scrollQueued=0;
    q('.orbit-hint').textContent=pinOrbit()&&!reduced.matches?'Scroll · Swipe · Drag · Tap':'Swipe · Drag · Tap';
    if(!pinOrbit()||reduced.matches)return;
    const home=q('.hero-story').getBoundingClientRect(),p=panel.getBoundingClientRect();
    const focus=focusLine();
    if(home.bottom>0&&home.top<innerHeight){
      let i=-1;for(let n=0;n<steps.length;n++){if(steps[n].getBoundingClientRect().top<=focus)i=n}
      if(i>=0){
        const r=steps[i].getBoundingClientRect(),fraction=Math.max(0,Math.min(1,(focus-r.top)/Math.max(r.height,1)));
        if(i!==seen){seen=i;select(i,{rotate:false})}
        if(!drag){phase=index*.93+fraction*.8;queuePaint()}
        q('.orbit-progress span').style.width=((i+fraction)/steps.length*100)+'%';
      }else{seen=-1;q('.orbit-progress span').style.width='0%'}
    }
    if(!isTour())return;
    for(const story of stories){
      const rect=story.article.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)continue;
      const focus=focusLine();
      let n=0;for(let x=0;x<story.beats.length;x++)if(story.beats[x].getBoundingClientRect().top<=focus)n=x;
      const step=story.beats[n].getBoundingClientRect(),fraction=Math.max(0,Math.min(1,(focus-step.top)/Math.max(1,step.height)));
      if(n!==story.seen){story.seen=n;selectProjectBeat(story,n)}
      if(story.bar)story.bar.style.width=((n+fraction)/story.beats.length*100)+'%';
    }
  }
  function queueScroll(){if(!scrollQueued)scrollQueued=requestAnimationFrame(storyFrame)}
  addEventListener('scroll',queueScroll,{passive:true});addEventListener('resize',queueScroll,{passive:true});
  addEventListener('portfolio-layout-change',()=>{seen=-1;stories.forEach(s=>{s.seen=-1;if(isTour())selectProjectBeat(s,0);else showOverview(s)});queueScroll()});
  if(reduced.addEventListener)reduced.addEventListener('change',queueScroll);
  queueScroll();
})();
