(() => {
  const tabs = [...document.querySelectorAll('.file-tabs button')];
  if (!tabs.length) return;
  const panels = tabs.map(btn => document.getElementById(btn.getAttribute('aria-controls')));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const samples = [
    ['运营邀请同事加入项目，品牌账号仍由客户管理。','成员可以登录，尚不能读取品牌的 Instagram 消息。','先分发问价模板，各品牌核对帖子后再启用。'],
    ['「这款能水洗吗？」按商品洗护说明回答。','「周末有空吗？」先问服务项目和具体日期。','「能额外打折吗？」交给有折扣审批权的销售。'],
    ['商家点开用量，核对哪一项对话任务消耗了积分。','保留当前套餐，按临时需求补充额度。','收到支付成功确认后入账。重复通知不重复加积分。']
  ];
  let active = -1, lineAnim, entryAnim, timer, playing;
  function halt(){
    if(!playing)return;
    clearTimeout(timer);
    playing.textContent='播放三种情境';
    playing.setAttribute('aria-pressed','false');
    playing=null;
  }
  function play(i,btn){
    if(playing){halt();return}
    playing=btn;
    btn.setAttribute('aria-pressed','true');
    let n=0;
    function reveal(){
      if(!playing || n===3 || document.hidden || active!==i){halt();return}
      btn.textContent='停止演示　'+(n+1)+' / 3';
      choose(i,n++);
      timer=setTimeout(reveal,2800);
    }
    reveal();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')halt()});
  function cancel() {
    halt();
    lineAnim?.pause();
    entryAnim?.pause();
  }
  function choose(i, n, entrance=false) {
    const panel = panels[i], svg=panel.querySelector('.branch-map svg');
    const buttons = [...panel.querySelectorAll('.branch-rows button')];
    buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===n)));
    const receipt = panel.querySelector('.receipt');
    receipt.textContent = samples[i][n];
    const path = svg.querySelector('.line'), dot=svg.querySelector('circle');
    path.setAttribute('d',svg.children[n].getAttribute('d'));
    const len=path.getTotalLength();
    const light={distance:0};
    const draw=()=>{
      const p = path.getPointAtLength(light.distance);
      path.style.strokeDasharray=len+' '+len;
      path.style.strokeDashoffset=len-light.distance;
      dot.setAttribute('cx',p.x);
      dot.setAttribute('cy',p.y);
    };
    const end = buttons[n].querySelector('b');
    lineAnim?.pause();
    panel.querySelectorAll('button b, .receipt').forEach(el=>{el.style.transform='';el.style.opacity='';});
    if (!window.anime || reduced.matches || document.hidden) {
      light.distance=len;draw();return;
    }
    draw();
    lineAnim=anime.timeline({easing:'easeOutCubic'})
      .add({targets:light,distance:len, duration:470,delay:entrance?100:0,update:draw,complete:draw,easing:'easeInOutQuad'})
      .add({targets:end,scale:[.93,1.06,1],duration:310},'-=100')
      .add({targets:receipt,opacity:[.55,1],translateX:[-6,0],duration:280},'-=260');
  }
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
      entryAnim=anime({targets:panel.querySelectorAll('.file-byline,h3,p,.branch-label,.branch-map,.file-links'),
        opacity:[.4,1],translateX:[was>index?-14:14,0],duration:360,delay:anime.stagger(30),easing:'easeOutQuart'});
    } else panel.querySelectorAll('[style]').forEach(el=>{el.style.opacity='';el.style.transform='';});
    choose(index,2,true);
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
    panels[i].querySelectorAll('.branch-rows button').forEach((button,n)=>{
      button.onclick=()=>{halt();choose(i,n)};
    });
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
