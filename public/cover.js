(() => {
  const tabs = [...document.querySelectorAll('.file-tabs button')];
  if (!tabs.length) return;
  const notes=document.getElementById('notes');
  const panels = tabs.map(btn => document.getElementById(btn.getAttribute('aria-controls')));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let active=-1, current=0, timer, playing, entryAnim, stepAnim;
  function halt(){
    if(!playing)return;
    clearTimeout(timer);
    playing.textContent='自动演示';
    playing.setAttribute('aria-pressed','false');
    playing=null;
  }
  function play(i,btn){
    if(playing){halt();return}
    playing=btn;
    btn.setAttribute('aria-pressed','true');
    btn.textContent='停止演示';
    let n=0;
    const count=panels[i].querySelectorAll('[data-frame]').length;
    function reveal(){
      if(!playing || document.hidden || active!==i){halt();return}
      choose(i,n++);
      if(i===2 && n===2) readChoice(readings[0].querySelector('button:last-child'));
      if(n===count)halt();
      else timer=setTimeout(reveal,3800);
    }
    reveal();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')halt()});
  function cancel(){
    halt();
    stepAnim?.pause();
    entryAnim?.pause();
  }
  function choose(i,n){
    const panel=panels[i], frames=[...panel.querySelectorAll('[data-frame]')];
    current=(n+frames.length)%frames.length;
    if(i===2 && current===0) readings.forEach(group=>readChoice(group.querySelector('button')));
    const frame=frames[current];
    frames.forEach(el=>{el.hidden=el!==frame});
    panel.querySelector('.back-step').disabled=current===0;
    panel.querySelector('.go-step span').textContent=frame.dataset.go;
    stepAnim?.pause();
    const nodes=frame.querySelectorAll('.role-line, .event, .conversation>div,.compare-list>*,.use-case>*');
    nodes.forEach(el=>{el.style.transform='';el.style.opacity=''});
    if (!window.anime || reduced.matches || document.hidden)return;
    stepAnim=anime.timeline({easing:'easeOutQuart'})
      .add({targets:nodes,opacity:[.28,1],translateY:[10,0],duration:390,delay:anime.stagger(115)});
    const icon=frame.querySelector('.story-icon');
    if(icon)stepAnim.add({targets:icon,rotate:[-16,0],scale:[.65,1.08,1],duration:520},125);
  }
  // Each comparison has independent state and can be revisited with Back.
  const readings=[...panels[2].querySelectorAll('.use-case')];
  function readChoice(btn){
    const group=btn.closest('.use-case');
    group.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
    group.querySelector('p').textContent=btn.dataset.reading;
  }
  readings.forEach(group=>group.querySelectorAll('button').forEach(btn=>{
    btn.onclick=()=>{halt();readChoice(btn)};
  }));
  function show(index) {
    const was=active;
    cancel();
    active=index;
    tabs.forEach((btn,n)=>{
      panels[n].hidden=n!==index;
      btn.setAttribute('aria-expanded',String(n===index));
    });
    if(index<0)return;
    const panel=panels[index];
    panel.querySelector('.collapse-demo').textContent=history.state?.fromStory?'返回项目':'收起演示';
    document.querySelector('.casefile').style.setProperty('--file',index);
    if (window.anime && !reduced.matches && !document.hidden) {
      entryAnim=anime({targets:panel.querySelectorAll('.file-byline,.argument,.simulation,.file-links'),
        opacity:[.4,1],translateX:[was>index?-14:14,0],duration:360,delay:anime.stagger(30),easing:'easeOutQuart'});
    } else panel.querySelectorAll('[style]').forEach(el=>{el.style.opacity='';el.style.transform='';});
    choose(index,0);
  }
  // Only offer Back if a reader actually followed an in-page project link.
  let pending;
  document.addEventListener('click',e=>{
    const source=e.target.closest('a[href^="#file-"]');
    pending=source && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey &&
      location.hash.startsWith('#work-') && source.closest('.work-detail') ?
      {from:location.href,to:source.href} : null;
  });
  function route(event) {
    if(/^#(?:module-(agent|inbox|billing|team|automation)|agent)$/.test(location.hash)){
      location.replace('./product/'+location.hash);return;
    }
    const index=panels.findIndex(el=>location.hash==='#'+el.id);
    const overview=['#notes','#letters'].includes(location.hash);
    if(index<0 && !overview){
      if(active>=0)show(-1);
      notes.hidden=true;
      return;
    }
    notes.hidden=false;
    if(index>=0){
      if(pending && event?.oldURL===pending.from && event.newURL===pending.to){
        history.replaceState({...history.state,fromStory:true},'');
      }
      pending=null;
      if(index!==active)show(index);
      align();
    }else{
      if(active>=0)show(-1);
      requestAnimationFrame(()=>{if(!notes.hidden)notes.scrollIntoView({block:'start',behavior:'instant'})});
    }
  }
  function align(slide=false){
    requestAnimationFrame(()=>{
      if(active<0)return;
      const controls=document.querySelector('.file-tabs');
      controls.scrollIntoView({block:'start',behavior:slide && !reduced.matches?'smooth':'instant'});
    });
  }
  function select(index){
    const closing=index===active;
    if(closing && history.state?.fromStory){history.back();return}
    show(closing?-1:index);
    history.replaceState(history.state,'',closing?'#notes':'#'+panels[index].id);
    if(!closing)align(true);
    else tabs[index].focus({preventScroll:true});
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>select(i);
    panels[i].querySelector('.collapse-demo').onclick=()=>{
      select(i);
      if(history.state?.fromStory)return;
      tab.scrollIntoView({block:'center',behavior:'instant'});
    };
    tab.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next=tabs[(i+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length];
      next.focus();next.click();
    };
    const replay=panels[i].querySelector('.sequence');
    replay.onclick=()=>play(i,replay);
    panels[i].querySelector('.back-step').onclick=()=>{halt();choose(i,current-1)};
    panels[i].querySelector('.go-step').onclick=()=>{halt();choose(i,current+1)};
  });
  const file=document.querySelector('.casefile');
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)halt()}).observe(file);
  let origin=null;
  file.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
  file.addEventListener('touchend',e=>{
    if (!origin || active<0) return;
    const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
    origin=null;
    if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*2) tabs[(active+(dx>0?-1:1)+tabs.length)%tabs.length].click();
  },{passive:true});
  reduced.addEventListener('change',()=>{if(reduced.matches && active>=0)show(active)});
  addEventListener('hashchange',route);
  route();
})();
