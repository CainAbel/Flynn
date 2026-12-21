(() => {
  const tabs = [...document.querySelectorAll('.file-tabs button')];
  if (!tabs.length) return;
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
    if(i===2 && current===0)setDemand(false);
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
  // Compare overflow with sustained usage without making a real purchase.
  const choices=[...panels[2].querySelectorAll('.use-case button')];
  const last=panels[2].querySelector('[data-frame="3"]');
  const decision=panels[2].querySelector('.use-case p');
  const initial=[decision.textContent,last.querySelector('.role-line b').textContent,
    last.querySelector('.event strong').textContent,last.querySelector('.event p').textContent];
  function setDemand(regular){
    const copy=regular?[
      '多次补量会增加长期支出。先核对是业务量增长，还是异常消耗，再比较套餐。',
      '持续增长 · 选购建议','核对日常用量，再决定是否升档',
      '比较当前套餐加上经常补量的总费用和更高档套餐。只有长期更划算才考虑升档。'
    ]:initial;
    choices.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===Number(regular))));
    [decision,last.querySelector('.role-line b'),last.querySelector('.event strong'),last.querySelector('.event p')]
      .forEach((node,j)=>node.textContent=copy[j]);
    const label=regular?'比较长期方案':'查看补量结果';
    panels[2].querySelector('[data-frame="2"]').dataset.go=label;
    if(active===2 && current===2)panels[2].querySelector('.go-step span').textContent=label;
  }
  choices.forEach((btn,i)=>btn.onclick=()=>{halt();setDemand(i===1)});
  function show(index) {
    const was=active;
    cancel();
    active=index;
    tabs.forEach((btn,n)=>{
      panels[n].hidden=n!==index;
      btn.setAttribute('aria-pressed',String(n===index));
    });
    const panel=panels[index];
    document.querySelector('.casefile').style.setProperty('--file',index);
    if (window.anime && !reduced.matches && !document.hidden) {
      entryAnim=anime({targets:panel.querySelectorAll('.file-byline,h3,:scope > p,.simulation,.file-links'),
        opacity:[.4,1],translateX:[was>index?-14:14,0],duration:360,delay:anime.stagger(30),easing:'easeOutQuart'});
    } else panel.querySelectorAll('[style]').forEach(el=>{el.style.opacity='';el.style.transform='';});
    choose(index,0);
    document.dispatchEvent(new CustomEvent('scenechange',{detail:panel.id.slice(5)}));
  }
  function route() {
    if(/^#(?:module-(agent|inbox|billing|team|automation)|agent)$/.test(location.hash)){
      location.replace('./product/'+location.hash);return;
    }
    const index=panels.findIndex(el=>location.hash==='#'+el.id);
    if(index>=0 || active<0 || !location.hash) show(Math.max(index,0));
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>{
      show(i);
      history.replaceState(null,'','#'+panels[i].id);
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
    if (!origin) return;
    const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
    origin=null;
    if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*2) tabs[(active+(dx>0?-1:1)+tabs.length)%tabs.length].click();
  },{passive:true});
  reduced.addEventListener('change',()=>{if(reduced.matches)show(active)});
  addEventListener('hashchange',route);
  route();
})();
