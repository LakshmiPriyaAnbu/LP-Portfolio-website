/* Résumé picker: every résumé link opens it. Clicking outside or pressing Escape closes it. */
{ const d=document.getElementById('resumes'); document.addEventListener('click',e=>{ const a=e.target.closest('[data-cv]'); if(a){ e.preventDefault(); e.stopImmediatePropagation(); d.showModal() } else if(e.target===d) d.close() },true) }
