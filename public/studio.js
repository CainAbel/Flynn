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

  // Distinct, hand-written treatments of a single fictional premise.
  const drafts = [
    [$(".draft h3").textContent, $(".draft p").textContent],
    ["邮戳上只有日期，没有地名", "把信封翻过来。其他信件的邮戳上都有寄件城市，唯独这封信，城市的位置留了一小圈空白。"],
    ["拆开，还是等到明天？", "如果信里写着你明天会做的决定，先看了它，你还会作出同样的选择吗？"]
  ];
  const angles = $$(".angle button");
  angles.forEach((button, i) => button.onclick = () => {
    for (const item of angles) item.setAttribute("aria-pressed", String(item === button));
    $(".draft h3").textContent = drafts[i][0];
    $(".draft p").textContent = drafts[i][1];
    enter($(".draft"));
  });

  const draftIndex=new URLSearchParams(location.search).get('draft');
  if(location.hash==='#minip' && ['1','2'].includes(draftIndex)) angles[+draftIndex].click();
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
  function locate(){
    const current=isItem(location.hash);
    if(!current||small.matches)return;
    current.querySelector('details').open=true;
    requestAnimationFrame(()=>current.scrollIntoView({block:'start',behavior:'instant'}));
  }
  for(const item of entries) {
    const control=item.querySelector('summary');
    const sheet=item.querySelector('details');
    control.addEventListener('click',e=>{
      if(e.defaultPrevented || small.matches)return;
      const next=sheet.open?'#projects':'#'+item.id;
      history.replaceState(null,'',next);
      if(!sheet.open){
        requestAnimationFrame(()=>{
          const r=item.getBoundingClientRect();
          if(r.top<55 || r.bottom>innerHeight)item.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
        });
      }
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
