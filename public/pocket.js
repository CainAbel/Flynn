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
    <div class="sheet-scroll" tabindex="0"><div class="work-detail"></div></div>
    <div class="sheet-actions"><button type="button" class="previous">上个项目</button>
     <a class="sheet-read" href="./resume/">阅读详版</a>
     <button type="button" class="following">下个项目</button></div>`;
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
    'work-team':['Dealism','看完整案例'],
    'work-billing':['Dealism','看完整案例'],
    'work-aiugc':['交易哲学','看工具开发'],
    'work-gov':['数字浙江','看验收结果']
  };
  let current=-1,invoker,reset,gesture,origin,exiting;
  const positions=new Map();
  const readings=new Map();
  const folds=new Map();
  // Mirror only the two native disclosures, including when the browser evicts this page.
  function rememberFolds(){
    folds.set(current,[...content.querySelectorAll('details')].map(el=>el.open));
  }
  const byline=find('.sheet-byline');
  const action=find('.sheet-read');
  const ease='cubic-bezier(.23,1,.32,1)';
  const topBar=find('.sheet-top');
  function position(){
    const total=scroller.scrollHeight-scroller.clientHeight;
    const ratio=total>1?Math.min(1,Math.max(0,scroller.scrollTop/total)):0;
    topBar.style.setProperty('--position',String(ratio));
  }
  scroller.addEventListener('scroll',position,{passive:true});
  new ResizeObserver(position).observe(content);
  function neighbor(side,i){
    const button=find(side),item=entries[i];
    button.disabled=!item;
    button.querySelector('.neighbor')?.remove();
    if(!item)return;
    const title=document.createElement('span');
    title.className='neighbor';
    title.textContent=item.querySelector('.open-work strong').textContent;
    button.append(title);
  }
  function glide(node,distance,duration){
    node.getAnimations().forEach(a=>a.cancel());
    if(calm.matches || !distance)return;
    node.animate([{opacity:.2,transform:'translateX('+distance+'px)'},{opacity:1,transform:'none'}],{duration,easing:ease});
  }
  // A detail page may evict this document from the phone's back/forward cache.
  // Save reading positions on this entry only. Shared links still start clean.
  function remember(){
    positions.set(current,scroller.scrollTop);
    rememberFolds();
    const visit={project:entries[current].id,origin,rows:entries.map((entry,i)=>({
      id:entry.id,top:positions.get(i),choice:readings.get(i),folds:folds.get(i),
      compare:!!entry.querySelector('.trace [aria-checked="true"]')
    })).filter(row=>row.top || row.choice || row.compare || row.folds?.some(Boolean))};
    history.replaceState({...history.state,visit},'');
  }
  function resume(i){
    const visit=history.state?.visit;
    if(visit?.project!==entries[i].id)return;
    origin=visit.origin;
    for(const row of visit.rows){
      const n=idx('#'+row.id);
      if(n<0)continue;
      if(row.top)positions.set(n,row.top);
      if(row.choice)readings.set(n,row.choice);
      if(row.folds)folds.set(n,row.folds);
      if(row.compare)entries[n].querySelector('.trace [aria-checked="false"]')?.click();
    }
  }
  // The related list should offer other paths, including the original case
  // when a different decision has taken its place in the sticky action.
  function alternatives(evidence){
    for(const a of content.querySelectorAll('.case-trail a')){
      a.hidden=a.href===action.href || a.href===evidence?.href;
    }
  }
  // After a decision is selected, the persistent action opens that exact record.
  sheet.addEventListener('click',e=>{
    const button=e.target.closest('[data-facet]');
    if(!button)return;
    if(button.getAttribute('aria-pressed')==='true'){
      readings.delete(current);
      action.href=find('.case-trail a[href*="resume/#cv-"]').href;
      action.textContent=prompts[entries[current].id][1];
      alternatives();
      return;
    }
    const key=button.dataset.facet;
    const evidence=find('[data-reading="'+key+'"] a');
    if(!evidence)return;
    readings.set(current,key);
    action.href=evidence.href;
    action.textContent='看'+evidence.textContent;
    alternatives(evidence);
    if(!e.detail)return;
    glide(action,5,170);
    // On short phones the reader can tap a choice while its answer is still
    // below the footer. Reveal that answer without losing the controls.
    requestAnimationFrame(()=>{
      if(!sheet.open || !button.isConnected || evidence.parentElement.hidden)return;
      const view=scroller.getBoundingClientRect();
      const end=evidence.getBoundingClientRect().bottom-view.bottom+8;
      const start=button.getBoundingClientRect().top-view.top-4;
      if(end>0 && start>0)scroller.scrollBy({top:Math.min(start,end),behavior:calm.matches?'instant':'smooth'});
    });
  });
  const change=(i,direction=0)=>{
    const entry=entries[i];
    if(sheet.open){positions.set(current,scroller.scrollTop);rememberFolds();}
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
    content.querySelectorAll('details').forEach((el,j)=>el.open=!!folds.get(i)?.[j]);
    const [subject,label]=prompts[entry.id]||['作品','阅读详版'];
    find('#sheet-owner').textContent='Flynn / '+subject;
    const more=find('.case-trail a[href*="resume/#cv-"]');
    action.href=more?.href||'./resume/';
    action.textContent=label;
    alternatives(find('[data-reading]:not([hidden]) a'));
    neighbor('.previous',i-1);
    neighbor('.following',i+1);
    find('.facet-line')?.remove();
    if(!sheet.open){
      document.documentElement.classList.add('has-project');
      sheet.showModal();
      sync();
    }
    content.querySelectorAll('[data-facet]').forEach(el=>el.setAttribute('aria-pressed','false'));
    content.querySelectorAll('[data-reading]').forEach(el=>el.hidden=true);
    if(readings.has(i)) find('[data-facet="'+readings.get(i)+'"]')?.click();
    scroller.scrollTo({top:positions.get(i)||0,behavior:'instant'});
    position();
    glide(scroller,direction*Math.min(scroller.clientWidth*.2,85),285);
    glide(byline,direction*12,220);
    glide(action,direction*8,200);
  };
  function hide(){
    if(!sheet.open)return;
    resetDrag();
    exiting?.cancel();
    exiting=null;
    positions.clear();
    readings.clear();
    folds.clear();
    sheet.classList.remove('exiting');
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
  function leave(offset='0 0',immediate=false){
    if(exiting)return;
    if(!calm.matches && !immediate){
      sheet.classList.add('exiting');
      exiting=sheet.animate([{translate:offset,opacity:1},{translate:'0 48%',opacity:0}],
        {duration:190,easing:'cubic-bezier(.32,.72,0,1)',fill:'both'});
      exiting.onfinish=()=>{if(sheet.open)completeLeave()};
      return;
    }
    completeLeave();
  }
  function completeLeave(){
    if(history.state?.pocket){history.back();return}
    const target=entries[current];
    hide();
    history.replaceState(null,'','#projects');
    target.scrollIntoView({block:'center',behavior:'instant'});
    target.querySelector('summary').focus({preventScroll:true});
  }
  function step(by){
    const n=current+by;
    if(!entries[n]||exiting)return;
    const url=new URL(location.href);
    url.hash=entries[n].id;
    if(entries[n].querySelector('.trace [aria-checked="true"]'))url.searchParams.set('compare',entries[n].id.slice(5));
    else url.searchParams.delete('compare');
    history.replaceState(history.state,'',url);
    change(n,by);
  }
  function route(){
    const i=idx(location.hash);
    if(i<0||!small.matches){hide();return}
    if(!sheet.open)resume(i);
    if(!sheet.open||i!==current)change(i);
  }
  document.addEventListener('click',e=>{
    if(!small.matches||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
    const target=e.target.closest('.work-row, a[href]');
    if(!target)return;
    if(sheet.contains(target)){
      if(target.origin!==location.origin || target.target==='_blank')return;
      remember();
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
  find('.sheet-close').onclick=e=>leave('0 0',e.detail===0);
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
  sheet.addEventListener('cancel',e=>{e.preventDefault(); leave('0 0',true)});
  sheet.addEventListener('click',e=>{
    if(e.target!==sheet)return;
    const box=sheet.getBoundingClientRect();
    if(e.clientY<box.top || e.clientX<box.left || e.clientX>box.right)leave();
  });
  sheet.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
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
       e.target.closest('a,button,input,summary')|| !window.getSelection().isCollapsed)return;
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
    const at=scroller.style.translate,offset=sheet.style.translate;
    resetDrag();
    if(pull)leave(offset||'0 0');
    else if(offset&&!calm.matches)sheet.animate([{translate:offset},{translate:'0 0'}],{duration:210,easing:ease});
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
  // A restored decision also needs the glyph and evidence listeners installed
  // by composition.js, which follows this deferred script.
  if(history.state?.visit && document.readyState!=='complete')
    document.addEventListener('DOMContentLoaded',route,{once:true});
  else route();
})();
