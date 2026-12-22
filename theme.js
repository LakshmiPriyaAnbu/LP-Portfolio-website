/* Runs before paint; storage failures degrade to operating-system preference. */
(function(){
  const root=document.documentElement, media=matchMedia('(prefers-color-scheme: dark)');
  let pref='system';try{const v=localStorage.getItem('lp-appearance');if(['system','light','dark'].includes(v))pref=v}catch{}
  function apply(){const actual=pref==='system'?(media.matches?'dark':'light'):pref;root.dataset.theme=actual;root.style.colorScheme=actual;const theme=document.querySelector('meta[name="theme-color"]');if(theme)theme.content=actual==='dark'?'#171816':'#f3f1e9'}
  apply();
  const change=()=>{if(pref==='system')apply()};if(media.addEventListener)media.addEventListener('change',change);else media.addListener(change);
  document.addEventListener('DOMContentLoaded',()=>{const select=document.querySelector('#theme-select');if(!select)return;select.value=pref;select.addEventListener('change',()=>{pref=select.value;try{localStorage.setItem('lp-appearance',pref)}catch{}apply()})});
})();
