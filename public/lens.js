// Mobile sheets clone the original article, so bind once at the document.
(() => {
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const label=(scope,choice)=>scope.dataset[choice];
  for (const b of document.querySelectorAll('.trace button')) b.disabled=false;
  function apply(control,active,animate=true){
    const trace=control.closest('.trace');
    control.setAttribute('aria-checked',String(active));
    const key=active?'b':'a';
    const heading=trace.querySelector('.trace-head strong');
    const note=trace.querySelector('small');
    heading.textContent=label(heading,key);
    const summary=[heading.textContent];
    for (const line of trace.querySelectorAll('.trace-line')){
      const value=line.querySelector('strong');
      const amount=label(value,key)+'%';
      value.textContent='约 '+amount;
      line.querySelector('i').style.setProperty('--percent',amount);
      summary.push(line.querySelector('em').textContent+value.textContent);
    }
    note.textContent=label(note,key);
    note.setAttribute('aria-label',summary.join('，')+'。'+note.textContent);
    if(animate && !reduce.matches && heading.animate) {
      for(const node of [heading,note,...trace.querySelectorAll('.trace-line strong')]){
        node.animate([{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],
            {duration:270,easing:'cubic-bezier(.2,.7,.2,1)'});
      }
    }
  }
  // The mobile reader clones the desktop article. Keep its last selection on return.
  document.addEventListener('click',event=>{
    const control=event.target.closest('.trace button');
    if(!control)return;
    const active=control.getAttribute('aria-checked')!=='true';
    apply(control,active);
    const article=control.closest('.work-item')||document.getElementById(location.hash.slice(1));
    if(control.closest('#project-sheet')){
      const source=article?.querySelector('.trace button');
      if(source) apply(source,active,false);
    }
    if(article && location.hash==='#'+article.id){
      const target=new URL(location.href);
      if(active)target.searchParams.set('compare',article.id.slice(5));
      else target.searchParams.delete('compare');
      history.replaceState(history.state,'',target);
    }
  });
  const selected=new URLSearchParams(location.search).get('compare');
  if(selected && location.hash==='#work-'+selected){
    const b=document.getElementById('work-'+selected)?.querySelector('.trace button');
    if(b)apply(b,true,false);
  }
})();
