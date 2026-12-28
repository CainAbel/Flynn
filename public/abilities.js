(() => {
 const ease='cubic-bezier(.19,.88,.28,1)';
 const panel=document.querySelector('#folio');
 const spreads=[...panel.querySelectorAll('.spread')];
 const jackets=[...document.querySelectorAll('.axis,.jacket')];
 const choices=[...panel.querySelectorAll('.quick-pick a')];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const closer=panel.querySelector('.leave');
 const share=panel.querySelector('.share-skill');
 const cabinet=document.querySelector('#skills');
 const tabs=[...cabinet.querySelectorAll('.mode a')];
 const picks=[...panel.querySelectorAll('.quick-pick')];
 const length=picks[0].children.length;

 const note=cabinet.querySelector('#mode-note');
 function mode(field, animate=false) {
    tabs.forEach((a,i)=>{
      const show=Number(field)===i;
      const area=document.getElementById(a.getAttribute('aria-controls'));
      if(show) a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
      area.hidden=!show;
      if(animate&&show&&!reduced.matches)area.animate([{opacity:.25,transform:'translateY(14px) scale(.97)'},{opacity:1,transform:'none'}],{duration:325,easing:ease});
    });
    note.textContent=field?'按行业和领域浏览':'轴长代表关联案例数';
    const selected=cabinet.querySelector('.optics:not([hidden]) .layers .selected');
    if(selected)light(selected);
    cabinet.dispatchEvent(new Event('modechange'));
 }
 function chooseMode(field) {
    history.replaceState(null,'',field?'#industries':'#skills');
    mode(field,true);
    if(cabinet.getBoundingClientRect().top<0)cabinet.scrollIntoView({block:'start'});
 }
 tabs.forEach((a,i)=>a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   chooseMode(i===1);
 }));
 let lastChoice=null;
 const line=cabinet.querySelector('.optics-line');
 const dial=cabinet.querySelector('.dial input');
 const sample=cabinet.querySelector('.dial a');
 function preview(a) {
   dial.value=a.dataset.i;
   dial.setAttribute('aria-valuetext',a.querySelector('strong').textContent+' · '+a.dataset.label);
   sample.href='./resume/#cv-'+a.dataset.proof;
   sample.setAttribute('aria-label','读对应案例 · '+a.dataset.label);
 }
 dial.addEventListener('input',()=>{
   const items=cabinet.querySelectorAll('.optics:not([hidden]) .layers a');
   if(items[dial.value]) light(items[dial.value]);
 });
 preview(cabinet.querySelector('.axis.selected'));
 function light(a) {
   if(lastChoice===a)return;
   lastChoice=a;
   preview(a);
   const div=a.closest('.layers'),i=Number(a.dataset.i);
   for (const node of div.children)node.classList.toggle('selected',a===node);
   cabinet.dispatchEvent(new CustomEvent('axischange',{detail:i}));
   if(a.classList.contains('axis'))illuminate(i);
   line.querySelector('b').textContent='0'+(i+1)+' / 06';
   line.querySelector('span').textContent=a.dataset.label;
   line.querySelector('small').textContent=a.dataset.count+' 个案例';
   if(!reduced.matches)shift(line.querySelector('span'));
 }
 for (const a of jackets){
   a.addEventListener('pointerenter',()=>light(a));
   a.addEventListener('focus',()=>light(a));
 }
 // The first three results and the radar are two ways into the same work.
 for(const link of document.querySelectorAll('[data-axis]')){
   const preview=()=>{
     const axis=cabinet.querySelector('.axis[href="#skill-'+link.dataset.axis+'"]');
     if(axis && !axis.closest('[hidden]')) light(axis);
   };
   link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview()});
   link.addEventListener('focus',preview);
 }
 const graph=cabinet.querySelector('.radar');
 const svg=graph.querySelector('svg');
 function shift(el){
   el.getAnimations().forEach(a=>a.cancel());
   el.animate([{opacity:.6,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:145,easing:'ease-out'});
 }
 const result=graph.querySelector('.focus-proof');
 const spokes=[...graph.querySelectorAll('.spoke')];
 const axes=[...graph.querySelectorAll('.axis')];
 function illuminate(i){
   if(spokes[i].classList.contains('selected'))return;
   spokes.forEach((s,j)=>s.classList.toggle('selected',i===j));
   result.querySelector('b').textContent=axes[i].dataset.result;
   result.querySelector('span').textContent=axes[i].dataset.unit;
   if(!reduced.matches)shift(result);
 }
 spokes.forEach((s,i)=>{
   s.querySelector('.slice').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')light(axes[i])});
   s.querySelector('.slice').addEventListener('click',()=>axes[i].click());
 });
 svg.querySelector('.radar-core').addEventListener('click',()=>graph.querySelector('.axis.selected').click());
 const keyOf = hash => spreads.findIndex(s=> '#'+s.id===hash);
 let index=-1, trigger, inside=false, copyTimer, initialY;
 function resetShare(){clearTimeout(copyTimer);share.textContent='复制链接'}
 function display(n) {
   if(n<0){
     if(panel.open)panel.close();
     index=-1;
     document.body.classList.remove('with-file');
     if(trigger) trigger.focus({preventScroll:true});
     trigger=null;inside=false;
     return;
   }
   mode(n>=length);
   light(jackets[n]);
   picks.forEach((el,i)=>el.hidden=i!==Number(n>=length));
   const current=spreads[n], start=!panel.open, prev=index;
   index=n;
   spreads.forEach((s,i)=>{s.hidden=i!==n});
   choices.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
   resetShare();
   document.body.classList.add('with-file');
   panel.setAttribute('aria-label', current.querySelector('h2').textContent+' · 经历与作品');
   if(start)panel.showModal();
   panel.scrollTop=0;
   if(reduced.matches)return;
   if(start){
     const source=(trigger||jackets[n]).getBoundingClientRect(), dest=panel.getBoundingClientRect();
     const dx=source.left+source.width/2-(dest.left+dest.width/2), dy=source.top+source.height/2-(dest.top+dest.height/2);
     const grow=source.bottom>=0 && source.top<=innerHeight;
     panel.animate([{opacity:0,transform:grow?'translate('+dx*.09+'px,'+dy*.09+'px) scale(.965)':'translateY(48px) scale(.96)'},{opacity:1,transform:'none'}],{duration:220,easing:ease});
   } else current.animate([{opacity:.35,transform:'translateY('+(prev<n?18:-18)+'px)'},{opacity:1,transform:'none'}],{duration:245,easing:ease});
 }
 function select(n) {
   if(index===n)return;
   const url='#'+spreads[n].id;
   if(panel.open)history.replaceState(history.state,'',url);
   else{inside=true; history.pushState({folio:true},'',url)}
   display(n);
 }
 function leave(){
   if(inside && history.state?.folio){history.back();return}
   history.replaceState(null,'',location.pathname+location.search+(index>=length?'#industries':'#skills'));
   const target=jackets[index];
   display(-1);
   document.getElementById('skills').scrollIntoView({block:'center',behavior:'instant'});
   target?.focus({preventScroll:true});
 }
 document.querySelectorAll('a[href^="#skill-"],a[href^="#field-"]').forEach(link=>link.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   const n=keyOf(link.hash);
   if(n<0)return;
   e.preventDefault();
   if(!panel.open) trigger=link;
   select(n);
 }));
 panel.querySelectorAll('[data-chart]').forEach(button=>button.onclick=()=>{
   const root=button.closest('.card-comparison'),n=Number(button.dataset.chart);
   root.querySelectorAll('[data-chart]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   root.querySelectorAll('.vs').forEach((row,i)=>{
     row.hidden=n!==i;
     if(n===i && !reduced.matches)row.animate([{transform:'translateY(5px)',opacity:.15},{transform:'none',opacity:1}],{duration:230,easing:ease});
   });
 });
 panel.querySelectorAll('a[href="#channel"]').forEach(a=>a.onclick=()=>display(-1));
 function sibling(delta){
    return Math.floor(index/length)*length+(index+delta+length)%length;
 }
 panel.addEventListener('keydown',e=>{
    if(e.key!=='ArrowRight' && e.key!=='ArrowLeft')return;
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    e.preventDefault();
    select(sibling(e.key==='ArrowLeft'?-1:1));
    choices[index].focus({preventScroll:true});
 });
 panel.addEventListener('touchstart',e=>{
   const t=e.touches[0];initialY=e.touches.length===1&&t.clientX>26&&t.clientX<innerWidth-26?[t.clientX,t.clientY]:null;
 },{passive:true});
 panel.addEventListener('touchend',e=>{
   if(!initialY)return;
   const dx=e.changedTouches[0].clientX-initialY[0],dy=e.changedTouches[0].clientY-initialY[1];
   initialY=null;
   if(Math.abs(dx)>78&&Math.abs(dx)>Math.abs(dy)*2)select(sibling(dx>0?-1:1));
 },{passive:true});
 share.onclick=async()=>{
    const link=window.portfolioLink(spreads[index].id);
    try {await navigator.clipboard.writeText(link);share.textContent='已复制 ✓';clearTimeout(copyTimer);copyTimer=setTimeout(resetShare,1600)}
    catch{window.prompt('复制本页链接',link)}
 };
 closer.onclick=leave;
 panel.addEventListener('cancel',e=>{e.preventDefault();leave()});
 panel.addEventListener('click',e=>{if(e.target===panel)leave()});
 const restore=()=>{
    if(location.hash==='#skill-creative')history.replaceState(null,'','#field-creators');
    const wasOpen=panel.open;
    const n=keyOf(location.hash);
    if(n!==index)display(n);
    if(location.hash==='#industries'||location.hash==='#skills'){
       mode(location.hash==='#industries');
       if(location.hash==='#industries' && !wasOpen)cabinet.scrollIntoView({block:'start',behavior:'instant'});
    }
 };
 addEventListener('hashchange',restore);
 addEventListener('pageshow',restore);
 restore();
 const shareChart=new URLSearchParams(location.search).get('chart');
 if(index>=0 && shareChart){
   const button=[...spreads[index].querySelectorAll('[data-chart]')].find(b=>shareChart===spreads[index].id.slice(6)+'-'+b.dataset.chart);
   button?.click();
 }
})();
