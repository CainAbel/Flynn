// Mobile sheets clone the original article, so bind once at the document.
(() => {
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const label=(scope,choice)=>scope.dataset[choice];
  for (const b of document.querySelectorAll('.trace button')) b.disabled=false;
  document.addEventListener('click',event=>{
    const control=event.target.closest('.trace button');
    if (!control) return;
    const trace=control.closest('.trace');
    const active=control.getAttribute('aria-checked')!=='true';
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
    if(!reduce.matches && heading.animate) {
      for(const node of [heading,note,...trace.querySelectorAll('.trace-line strong')]){
        node.animate([{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],
            {duration:270,easing:'cubic-bezier(.2,.7,.2,1)'});
      }
    }
  });
})();
