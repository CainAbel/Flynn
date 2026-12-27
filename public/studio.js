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

  $("#copy-name").onclick = async () => {
    const name = "梦梦茶话会";
    try {
      await navigator.clipboard.writeText(name);
      announce("已复制「梦梦茶话会」，可在微信视频号内搜索");
    } catch { window.prompt("复制视频号名称", name); }
  };
  $$("[data-share]").forEach(button => button.onclick = () => copy(url + "#" + button.dataset.share));
  document.addEventListener("scenechange", event => {
    $$("[data-note]").forEach(node => {
      node.hidden = node.dataset.note !== event.detail;
      if (!node.hidden) enter(node);
    });
  });
})();

/* Project captions follow the pointer inside a safe corridor, leaving links readable. */
(() => {
  const rail=$('.work-rail'), cursor=$('.work-cursor'), paper=$('.work-print');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  let x=0,y=0,tx=0,ty=0,raf=0,last=null;
  function chase(){
    const dx=tx-x,dy=ty-y;
    x+=dx*.18; y+=dy*.2;
    cursor.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+(-8+Math.max(-8,Math.min(14,dy*.07)))+'deg)';
    raf=Math.abs(dx)+Math.abs(dy)>.85?requestAnimationFrame(chase):0;
  }
  function aim(e){
    tx=innerWidth*.585+(e.clientX/innerWidth-.5)*Math.min(145,innerWidth*.115);
    ty=Math.min(innerHeight-145,Math.max(150,e.clientY-40));
    if(!raf)raf=requestAnimationFrame(chase);
  }
  function clear(){
    cursor.classList.remove('on');
    last?.classList.remove('active');
    last=null;
    cancelAnimationFrame(raf);raf=0;
  }
  for(const item of $$('.work-item')){
    const btn=item.querySelector('.reveal-work');
    const detail=item.querySelector('.work-detail');
    const a=item.querySelector('.open-work');
    btn.onclick=()=>{
      clear();
      detail.hidden=!detail.hidden;
      btn.setAttribute('aria-expanded',String(!detail.hidden));
      if(!detail.hidden&&!reduce.matches){
        detail.animate([{opacity:0,transform:'translateY(-9px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
      }
    };
    function present(e){
      if(!fine.matches || e.pointerType==='touch')return;
      item.classList.add('active');
      if(reduce.matches){last=item;return}
      aim(e);
      if(!last){x=tx;y=ty}
      paper.querySelector('small').textContent='0'+(+item.dataset.slot+1)+'   /   '+a.querySelector('h3').textContent;
      const number=paper.querySelector('b');
      const value=detail.querySelector('b').textContent;
      number.textContent=value.replace(' 个百分点','');
      if(value.includes('个百分点')){
        const unit=document.createElement('sub');
        unit.textContent='个百分点';
        number.append(unit);
      }
      paper.querySelector('span').textContent=detail.querySelector('span').textContent;
      paper.querySelector('em').textContent=a.querySelector('span').textContent;
      cursor.classList.add('on');
      paper.animate([{opacity:0,clipPath:'inset(100% 0 0)',transform:'scale(.78) rotate(14deg)'},{opacity:1,clipPath:'inset(0)',transform:'scale(1) rotate(0deg)'}],{duration:360,easing:'cubic-bezier(.15,.85,.21,1)'});
      last=item;
    }
    a.addEventListener('pointerenter',present);
    a.addEventListener('pointermove',e=>{if(last!==item)present(e);else if(!reduce.matches)aim(e)});
    a.addEventListener('pointerleave',clear);
    a.addEventListener('click',clear);
    item.addEventListener('keydown',e=>{if(e.key==='Escape'&&!detail.hidden){btn.click();btn.focus()}});
  }
  rail.onpointerleave=clear;
  addEventListener('scroll',clear,{passive:true});
  addEventListener('pagehide',clear);
  if(window.anime&&!reduce.matches) {
    anime({targets:'.hello h1,.hello h2,.hello p,.highlights a,.enter',translateY:[14,0],opacity:[0,1],delay:anime.stagger(45),duration:615,easing:'easeOutQuart'});
    const enter=new IntersectionObserver(changes=>changes.forEach(({target,isIntersecting})=>{
       if(isIntersecting){
         enter.unobserve(target);
         anime({targets:target.querySelectorAll('.open-work h3,.years a,.work-head h2'),translateY:[16,0],opacity:[.2,1],duration:650,delay:anime.stagger(45),easing:'easeOutQuint',complete:anim=>anim.animatables.forEach(n=>n.target.style.removeProperty('transform'))});
       }
    }),{rootMargin:'0px 0px -5%'});
    enter.observe($('#projects'));enter.observe($('#about'));
  }
})();
