(() => {
  const all=[...document.querySelectorAll('.essay')], nav=[...document.querySelectorAll('.desk aside a[href^="#"]')];
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  function select(essay,n,animate=false){
    const panels=[...essay.querySelectorAll('.plot')];
    const prev=essay.querySelector('.plot:not([hidden])');
    const next=panels[n];
    const old=[...prev.querySelectorAll('.axisline')];
    panels.forEach(p=>p.hidden=p!==next);
    essay.querySelectorAll('.basis button').forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)));
    if(!animate||next===prev||calm.matches)return;
    next.querySelectorAll('.axisline').forEach((line,j)=>{
      const prior=old[j].style;
      for(const [mark,variable] of [['i','--a'],['em','--b']]){
        line.querySelector(mark).animate([{left:prior.getPropertyValue(variable)},{left:line.style.getPropertyValue(variable)}],
          {duration:460,easing:'cubic-bezier(.22,.68,.2,1)'});
      }
    });
    next.querySelector('p').animate([{opacity:.32,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:290});
  }
  function route(initial){
    const current=all.find(s=>'#'+s.id===location.hash)||all[0];
    const title=current.querySelector('h1');
    all.forEach(s=>s.hidden=s!==current);
    nav.forEach(a=>a.hash==='#'+current.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    document.title=title.textContent+' · Flynn';
    const detail=new URLSearchParams(location.search).get('detail');
    select(current,Number(detail===current.id));
    if(!initial){
      title.focus({preventScroll:true});
      if(!calm.matches)current.animate([{opacity:.22,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
    }
    window.scrollTo({top:0,behavior:'instant'});
  }
  all.forEach(s=>s.querySelectorAll('.basis button').forEach((b,n)=>{
    b.onclick=()=>select(s,n,true);
  }));
  window.addEventListener('hashchange',()=>route(false));
  route(true);
})();
