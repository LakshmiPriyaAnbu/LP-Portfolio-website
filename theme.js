/* System preference before paint; the visible control is a sun/moon icon. */
(function(){
 const root=document.documentElement,media=matchMedia('(prefers-color-scheme: dark)');
 let pref='system';try{const v=localStorage.getItem('lp-appearance');if(['system','light','dark'].includes(v))pref=v}catch{}
 function apply(){
   const actual=pref==='system'?(media.matches?'dark':'light'):pref;
   root.dataset.theme=actual;root.style.colorScheme=actual;
   const color=document.querySelector('meta[name="theme-color"]');if(color)color.content=actual==='dark'?'#101528':'#f8faff';
   const toggle=document.querySelector('#theme-toggle');if(toggle){toggle.setAttribute('aria-label','Choose appearance ('+actual+' mode)');toggle.title='Appearance: '+actual+' mode'}
   document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===pref)));
 }
 apply();
 function onSystem(){if(pref==='system')apply()}
 if(media.addEventListener)media.addEventListener('change',onSystem);else media.addListener(onSystem);
 document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('#theme-toggle'),options=document.querySelector('#theme-options');if(!toggle||!options)return;
  function setOpen(open){options.hidden=!open;toggle.setAttribute('aria-expanded',String(open));}
  apply();
  toggle.addEventListener('click',()=>setOpen(options.hidden));
  options.querySelectorAll('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>{pref=b.dataset.themeChoice;try{localStorage.setItem('lp-appearance',pref)}catch{}apply();setOpen(false);toggle.focus()}));
  document.addEventListener('click',e=>{if(!e.target.closest('.theme-control'))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!options.hidden){setOpen(false);toggle.focus()}});
 });
})();
