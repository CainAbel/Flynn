// Mobile case reader. Project text and artifact links come from the existing articles.
(() => {
  const small=matchMedia('(max-width:760px), (pointer:coarse) and (max-height:510px)');
  const calm=matchMedia('(prefers-reduced-motion:reduce)');
  const entries=[...document.querySelectorAll('.work-item')];
  const sheet=document.createElement('dialog');
  sheet.id='project-sheet';
  sheet.setAttribute('aria-labelledby','sheet-owner sheet-name');
  sheet.innerHTML=`<div class="sheet-top">
     <span class="grip"></span><div class="sheet-trace" aria-hidden="true"></div>
     <div class="sheet-byline" aria-live="polite" aria-atomic="true">
      <div id="sheet-owner"></div><span id="sheet-name"></span><small></small>
     </div>
     <button type="button" class="sheet-copy" aria-live="polite">复制链接</button>
     <button type="button" class="sheet-close" aria-label="关闭项目" autofocus>×</button>
    </div>
    <div class="sheet-scroll" tabindex="0"><div class="brief"><strong></strong><span></span></div><div class="work-detail"></div></div>
    <div class="sheet-actions"><button type="button" class="previous">上一篇</button>
     <a class="sheet-read" href="./resume/">阅读详版</a>
     <button type="button" class="following">下一篇</button></div>`;
  document.body.append(sheet);
  const find=s=>sheet.querySelector(s);
  const scroller=find('.sheet-scroll');
  const content=find('.work-detail');
  const share=find('.sheet-copy');
  const idx=hash=>entries.findIndex(el=>hash==='#'+el.id);
  const prompts={
    'work-agent':['Dealism','看三版评测'],
    'work-inbox':['Dealism','看接管设计'],
    'work-automation':['Dealism','看激活漏斗'],
    'work-team':['Dealism','看采用数据'],
    'work-billing':['Dealism','看经营复盘'],
    'work-aiugc':['交易哲学','看工具开发'],
    'work-gov':['数字浙江','看验收结果']
  };
  let current=-1,invoker,reset,gesture,origin;
  const change=(i,direction=0)=>{
    const entry=entries[i];
    current=i;
    clearTimeout(reset);
    share.textContent='复制链接';
    const glyph=entry.querySelector('.case-mark');
    const thumb=glyph.cloneNode(false);
    thumb.getContext('2d').drawImage(glyph,0,0);
    find('.sheet-trace').replaceChildren(thumb);
    find('#sheet-name').textContent=entry.querySelector('strong').textContent;
    find('.sheet-top small').textContent=(i+1)+' / '+entries.length;
    content.replaceChildren(...[...entry.querySelector('.work-detail').children].map(el=>el.cloneNode(true)));
    find('[data-share]')?.remove();
    const [subject,label]=prompts[entry.id]||['作品','阅读详版'];
    find('#sheet-owner').textContent='Flynn / '+subject;
    find('.brief strong').textContent=entry.querySelector('.open-work em').textContent;
    find('.brief span').textContent=entry.querySelector('.open-work span').textContent;
    const more=find('.case-trail a[href*="resume/#cv-"]');
    const action=find('.sheet-read');
    action.href=more?.href||'./resume/';
    action.textContent=label;
    more?.remove();
    find('.previous').disabled=i===0;
    find('.following').disabled=i===entries.length-1;
    if(!sheet.open){
      document.documentElement.classList.add('has-project');
      sheet.showModal();
      sync();
    }
    scroller.scrollTo({top:0,behavior:'instant'});
    if(!calm.matches && direction)scroller.animate([{opacity:.4,transform:'translateX('+direction*30+'px)'},{opacity:1,transform:'none'}],{duration:250,easing:'ease-out'});
  };
  function hide(){
    if(!sheet.open)return;
    resetDrag();
    sheet.close();
    document.documentElement.classList.remove('has-project');
    sync();
    const previous=origin;
    if(previous && location.href===previous.href){
      invoker?.focus({preventScroll:true});
      requestAnimationFrame(()=>{
        if(!sheet.open && location.href===previous.href)window.scrollTo({top:previous.y,behavior:'instant'});
      });
    }
    origin=null;
    invoker=null;
  }
  function leave(){
    if(history.state?.pocket){history.back();return}
    const target=entries[current];
    hide();
    history.replaceState(null,'','#projects');
    target.scrollIntoView({block:'center',behavior:'instant'});
    target.querySelector('summary').focus({preventScroll:true});
  }
  function step(by){
    const n=current+by;
    if(!entries[n])return;
    history.replaceState(history.state,'','#'+entries[n].id);
    change(n,by);
  }
  function route(){
    const i=idx(location.hash);
    if(i<0||!small.matches){hide();return}
    if(!sheet.open||i!==current)change(i);
  }
  document.addEventListener('click',e=>{
    if(!small.matches||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
    const target=e.target.closest('.work-item summary, a[href]');
    if(!target)return;
    if(sheet.contains(target)){
      if(target.pathname===location.pathname && target.hash) hide();
      return;
    }
    if(target.matches('a') && (target.origin!==location.origin || target.pathname!==location.pathname))return;
    const n=target.matches('summary')?entries.indexOf(target.closest('.work-item')):idx(target.hash);
    if(n<0)return;
    e.preventDefault();
    const from=target.closest('dialog[open]');
    from?.close();
    invoker=from?document.activeElement:target;
    origin={href:location.href,y:scrollY};
    history.pushState({pocket:true},'','#'+entries[n].id);
    change(n);
  },true);
  find('.sheet-close').onclick=leave;
  share.onclick=async()=>{
    const link=window.portfolioLink(entries[current].id);
    try{
      await navigator.clipboard.writeText(link);
      share.textContent='已复制';
      clearTimeout(reset);
      reset=setTimeout(()=>share.textContent='复制链接',1800);
    }catch{window.prompt('复制链接',link)}
  };
  find('.previous').onclick=()=>step(-1);
  find('.following').onclick=()=>step(1);
  sheet.addEventListener('cancel',e=>{e.preventDefault(); leave()});
  sheet.addEventListener('click',e=>{
    if(e.target!==sheet)return;
    const box=sheet.getBoundingClientRect();
    if(e.clientY<box.top || e.clientX<box.left || e.clientX>box.right)leave();
  });
  sheet.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft')step(-1);
    if(e.key==='ArrowRight')step(1);
  });
  // Reserve screen edges for system navigation. Commit only deliberate horizontal gestures.
  const preview=document.createElement('div');
  preview.className='sheet-peek';
  preview.hidden=true;
  preview.setAttribute('aria-hidden','true');
  sheet.append(preview);
  function resetDrag(){
    gesture=null;
    preview.hidden=true;
    sheet.style.removeProperty('translate');
    scroller.style.removeProperty('translate');
    delete sheet.dataset.drag;
  }
  sheet.addEventListener('touchstart',e=>{
    resetDrag();
    const t=e.touches[0];
    if(e.touches.length!==1 || t.clientX<28 || t.clientX>innerWidth-28 ||
       e.target.closest('a,button,input')|| !window.getSelection().isCollapsed)return;
    gesture={x:t.clientX,y:t.clientY,grip:!!e.target.closest('.sheet-top'),axis:''};
  },{passive:true});
  sheet.addEventListener('touchmove',e=>{
    if(!gesture)return;
    if(e.touches.length!==1 || !window.getSelection().isCollapsed){resetDrag();return}
    const dx=e.touches[0].clientX-gesture.x,dy=e.touches[0].clientY-gesture.y;
    if(!gesture.axis){
      if(Math.hypot(dx,dy)<10)return;
      if(Math.abs(dx)>Math.abs(dy)*1.6)gesture.axis='x';
      else if(gesture.grip && dy>Math.abs(dx))gesture.axis='y';
      else {resetDrag();return}
    }
    if(gesture.axis==='y'){
      if(!calm.matches)sheet.style.translate='0 '+Math.max(0,dy)+'px';
      return;
    }
    const next=entries[current+(dx<0?1:-1)];
    if(!calm.matches)scroller.style.translate=Math.sign(dx)*Math.min(44,Math.abs(dx)*(next ? .28 : .08))+'px 0';
    preview.hidden=!next||Math.abs(dx)<24;
    if(preview.hidden)return;
    const prefix=Math.abs(dx)>58?'松开查看':'继续滑动';
    const text=prefix+' · '+next.querySelector('.open-work strong').textContent;
    if(preview.textContent!==text)preview.textContent=text;
    sheet.dataset.drag=dx<0?'next':'prev';
  },{passive:true});
  sheet.addEventListener('touchcancel',resetDrag,{passive:true});
  sheet.addEventListener('touchend',e=>{
    if(!gesture)return;
    const t=e.changedTouches[0],dx=t.clientX-gesture.x,dy=t.clientY-gesture.y;
    const pull=gesture.axis!=='x' && gesture.grip&&dy>61&&dy>Math.abs(dx);
    const flip=gesture.axis!=='y'&&Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.8;
    const at=scroller.style.translate;
    resetDrag();
    if(pull)leave();
    else if(flip&&entries[current+(dx<0?1:-1)])step(dx<0?1:-1);
    else if(at&&!calm.matches)scroller.animate([{translate:at},{translate:'0 0'}],{duration:185,easing:'ease-out'});
  },{passive:true});
  function semantics(){
    for(const entry of entries){
      const control=entry.querySelector('summary');
      if(small.matches){
        control.setAttribute('aria-haspopup','dialog');
        entry.querySelector('details').open=false;
      }else control.removeAttribute('aria-haspopup');
    }
    for(const link of document.querySelectorAll('a[href*="#work-"]')){
      if(small.matches)link.setAttribute('aria-haspopup','dialog');
      else link.removeAttribute('aria-haspopup');
    }
  }
  small.addEventListener('change',()=>{
    semantics();
    route();
    if(!small.matches&&idx(location.hash)>=0)window.dispatchEvent(new Event('hashchange'));
  });
  semantics();
  addEventListener('hashchange',route);
  addEventListener('pageshow',route);
  addEventListener('popstate',route);
  route();
})();
