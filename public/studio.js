(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const clock = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });
  function tick() { $("#local-time").textContent = clock.format(new Date()); }
  tick();
  setInterval(tick, 15000);

  function enter(node) {
    if (!reduceMotion.matches) node.animate(
      [{ opacity: 0.4, transform: "translateY(9px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 320, easing: "ease-out" }
    );
  }

  $("#copy-name").onclick = async () => {
    const name = "梦梦茶话会";
    try {
      await navigator.clipboard.writeText(name);
      announce("已复制「梦梦茶话会」，可在微信视频号内搜索");
    } catch { window.prompt("复制视频号名称", name); }
  };
  $$("[data-share]").forEach(button => button.onclick = () => copy(window.portfolioLink(button.dataset.share)));
  document.addEventListener("scenechange", event => {
    $$("[data-note]").forEach(node => {
      node.hidden = node.dataset.note !== event.detail;
      if (!node.hidden) enter(node);
    });
  });
})();

// Each project can be shared or reopened from search without loading another page.
(() => {
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const entries=$$('.work-item');
  const small=matchMedia('(max-width:760px), (pointer:coarse) and (max-height:510px)');
  const isItem=hash=>entries.find(el=>'#'+el.id===hash);
  const easing='cubic-bezier(.23,1,.32,1)';
  const turns=new Map();
  function finish(sheet){
    const turn=turns.get(sheet);
    if(!turn)return;
    turns.delete(sheet);
    turn.motion.cancel();
    sheet.removeAttribute('data-fold');
  }
  function locate(){
    const current=isItem(location.hash);
    if(!current||small.matches)return;
    const sheet=current.querySelector('details');
    finish(sheet);
    sheet.open=true;
    requestAnimationFrame(()=>{
      if(isItem(location.hash)===current && sheet.open && !small.matches)
        current.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function settle(){
    for(const [sheet,{opening}] of turns){
      finish(sheet);
      sheet.open=opening&&!small.matches;
    }
  }
  small.addEventListener('change',settle);
  reduce.addEventListener('change',settle);
  for(const item of entries) {
    const control=item.querySelector('summary');
    const sheet=item.querySelector('details');
    control.addEventListener('click',e=>{
      if(e.defaultPrevented || small.matches)return;
      e.preventDefault();
      const opening=!(turns.get(sheet)?.opening ?? sheet.open);
      const animated=!reduce.matches && e.detail!==0;
      const from=sheet.getBoundingClientRect().height;
      finish(sheet);
      history.replaceState(null,'',opening?'#'+item.id:'#projects');
      sheet.open=opening||animated;
      const target=opening?sheet.getBoundingClientRect():control.getBoundingClientRect();
      if(opening){
        // Move only enough to read the result and keep the selected row in sight.
        const top=document.querySelector('body>.reader').getBoundingClientRect().bottom+12;
        const shift=target.top<top?target.top-top:Math.min(target.top-top,Math.max(0,target.bottom+24-innerHeight));
        if(Math.abs(shift)>1)window.scrollBy({top:shift,behavior:animated?'smooth':'instant'});
      }
      if(!animated||Math.abs(from-target.height)<1){
        sheet.open=opening;
        return;
      }
      sheet.dataset.fold=opening?'opening':'closing';
      const motion=sheet.animate([{height:from+'px'},{height:target.height+'px'}],
        {duration:opening?290:215,easing,fill:'both'});
      turns.set(sheet,{motion,opening});
      motion.onfinish=()=>{
        if(turns.get(sheet)?.motion!==motion)return;
        sheet.open=opening;
        finish(sheet);
      };
    });
    item.addEventListener('keydown',e=>{
      if(e.key==='Escape' && sheet.open){control.click();control.focus({preventScroll:true})}
    });
    control.onpointermove=e=>{
      if(reduce.matches || e.pointerType!=='mouse')return;
      const box=control.getBoundingClientRect();
      control.style.setProperty('--cursor',(e.clientX-box.left)+'px');
    };
  }
  // A capability and its supporting example change together. Follow the indicator
  // from its current position, including during a quick reversal on the next tap.
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-facet]');
    if(!button || e.detail===0 || reduce.matches)return;
    const host=button.closest('.formed-by');
    const prior=host.querySelector('[aria-pressed=true]');
    if(!prior || prior===button)return;
    const from=prior.getBoundingClientRect();
    const to=button.getBoundingClientRect();
    const panel=host.querySelector('.facet-copy');
    const before=panel.getBoundingClientRect().height;
    const priorLine=host.querySelector('.facet-line');
    const x=priorLine?.getBoundingClientRect().left ?? from.left;
    const w=priorLine?.getBoundingClientRect().width ?? parseFloat(getComputedStyle(prior,'::after').width);
    const tint=getComputedStyle(prior).getPropertyValue('--tint');
    priorLine?.remove();
    window.addEventListener('click',()=>{
      if(!button.isConnected || button.getAttribute('aria-pressed')!=='true')return;
      panel.getAnimations().forEach(a=>a.cancel());
      const after=panel.getBoundingClientRect().height;
      const begin={opacity:.35,transform:'translateY(5px)'}, end={opacity:1,transform:'none'};
      if(Math.abs(before-after)>1){
        begin.height=before+'px';
        end.height=after+'px';
      }
      panel.animate([begin,end],{duration:245,easing});
      if(Math.abs(from.top-to.top)>4)return;
      const line=document.createElement('i');
      line.className='facet-line';
      line.setAttribute('aria-hidden','true');
      button.append(line);
      const travel=line.animate([{transform:'translateX('+(x-to.left)+'px) scaleX('+(w/line.offsetWidth)+')',backgroundColor:tint},
                                  {transform:'none',backgroundColor:'currentColor'}],
                                  {duration:245,easing});
      travel.onfinish=()=>line.remove();
    },{once:true});
  },true);
  addEventListener('hashchange',locate);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(a?.href===location.href && isItem(a.hash))locate();
  });
  locate();
  if(window.anime&&!reduce.matches) {
    anime({targets:'.hello h1,.hello h2,.hello p,.highlights a,.enter',translateY:[14,0],opacity:[0,1],delay:anime.stagger(45),duration:615,easing:'easeOutQuart'});
    const enter=new IntersectionObserver(changes=>changes.forEach(({target,isIntersecting})=>{
       if(isIntersecting){
         enter.unobserve(target);
         anime({targets:target.querySelectorAll('.open-work strong,.years a,.work-head h2'),translateY:[16,0],opacity:[.2,1],duration:650,delay:anime.stagger(45),easing:'easeOutQuint',complete:anim=>anim.animatables.forEach(n=>n.target.style.removeProperty('transform'))});
       }
    }),{rootMargin:'0px 0px -5%'});
    enter.observe($('#projects'));enter.observe($('#about'));
  }
})();
