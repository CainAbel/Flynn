(() => {
  const tabs = [...document.querySelectorAll('.file-tabs button')];
  if (!tabs.length) return;
  const notes=document.getElementById('notes');
  const panels = tabs.map(btn => document.getElementById(btn.getAttribute('aria-controls')));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let active=-1, current=0, timer, playing, entryAnim, stepAnim;
  const billing=document.getElementById('file-billing');
  const agent=document.querySelector('#file-agent');
  const handoff=agent.querySelector('[data-frame="2"]');
  const responses=handoff.querySelectorAll('[data-reply]');
  const explanation=handoff.querySelector('.reply-note');
  const clerk=handoff.querySelector('.clerk');
  const close=notes.querySelector('.collapse-demo');
  close.onclick=()=>history.back();
  function answer(value){
    for(const button of responses)button.setAttribute('aria-pressed',String(button.dataset.reply===value));
    clerk.hidden=value!=='check';
    explanation.textContent=value==='promise'
      ? '价目表只能确认价格，周六还有没有货得另查。试试把对话交给店员。'
      : value==='check'?'我让 AI 在这里停下，把型号、日期和取货时间交给店员，顾客就不用再讲一遍。':'';
    agent.querySelector('.go-step').hidden=current===2&&!value;
  }
  responses.forEach(button=>button.onclick=()=>{
    halt();
    answer(button.dataset.reply);
    if(explanation.getBoundingClientRect().bottom>innerHeight-12){
      explanation.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
    }
  });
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
      if(panels[i]===billing && n===2) readChoice(readings[0].querySelector('button:last-child'));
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
    if(panel===billing && current===0) readings.forEach(group=>readChoice(group.querySelector('button')));
    if(panel===agent)answer(current===2&&playing?"check":null);
    const frame=frames[current];
    frames.forEach(el=>{el.hidden=el!==frame});
    panel.querySelector('.back-step').disabled=current===0;
    panel.querySelector('.go-step span').textContent=frame.dataset.go;
    stepAnim?.pause();
    const nodes=frame.querySelectorAll('.role-line, .event, .conversation>div,.compare-list>*,.use-case>*');
    nodes.forEach(el=>{el.style.transform='';el.style.opacity=''});
    if (!window.anime || reduced.matches || document.hidden)return;
    stepAnim=anime.timeline({easing:'easeOutQuart'})
      .add({targets:nodes,opacity:[.76,1],translateY:[6,0],duration:260,delay:anime.stagger(65)});
    const icon=frame.querySelector('.story-icon');
    if(icon)stepAnim.add({targets:icon,rotate:[-16,0],scale:[.65,1.08,1],duration:520},125);
  }
  // Each comparison has independent state and can be revisited with Back.
  const readings=[...billing.querySelectorAll('.use-case')];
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
    notes.querySelector('#letters h2').textContent=panel.dataset.name;
    close.hidden=!history.state?.fromStory;
    notes.querySelector('#letters a').hidden=!close.hidden;
    document.querySelector('.casefile').style.setProperty('--file',index);
    if (was>=0 && window.anime && !reduced.matches && !document.hidden) {
      entryAnim=anime({targets:panel.querySelectorAll('.argument,.simulation,.maker-note'),
        opacity:[.4,1],translateX:[was>index?-14:14,0],duration:360,delay:anime.stagger(30),easing:'easeOutQuart'});
    } else panel.querySelectorAll('.argument,.simulation,.maker-note').forEach(el=>{el.style.opacity='';el.style.transform='';});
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
    const overview=['#notes','#letters'].includes(location.hash);
    const target=overview?'#file-agent':location.hash;
    const index=panels.findIndex(el=>target==='#'+el.id);
    if(index<0){
      if(active>=0)show(-1);
      notes.hidden=true;
      return;
    }
    notes.hidden=false;
    if(pending && event?.oldURL===pending.from && event.newURL===pending.to){
      history.replaceState({...history.state,fromStory:true},'');
    }
    pending=null;
    if(index!==active)show(index);
    align();
  }
  function align(slide=false){
    requestAnimationFrame(()=>{
      if(active<0)return;
      window.scrollTo({top:0,behavior:slide && !reduced.matches?'smooth':'instant'});
    });
  }
  function select(index){
    if(index===active)return;
    show(index);
    history.replaceState(history.state,'','#'+panels[index].id);
    align(true);
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>select(i);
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
