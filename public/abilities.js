(() => {
 const ease='cubic-bezier(.19,.88,.28,1)';
 const panel=document.querySelector('#folio');
 const spreads=[...panel.querySelectorAll('.spread')];
 const fields=[...document.querySelectorAll('#industries .jacket')];
 const sources=[...document.querySelectorAll('#skills .part'),...fields];
 const choices=[...panel.querySelectorAll('.quick-pick a')];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const closer=panel.querySelector('.leave');
 const share=panel.querySelector('.share-skill');
 const cabinet=document.querySelector('#industries');
 const picks=[...panel.querySelectorAll('.quick-pick')];
 const length=picks[0].children.length;

 let lastChoice=null;
 const line=cabinet.querySelector('.dial output');
 const dial=cabinet.querySelector('.dial input');
 function preview(a) {
   dial.value=a.dataset.i;
   dial.setAttribute('aria-valuetext',a.querySelector('strong').textContent+' · '+a.dataset.label);
 }
 dial.addEventListener('input',()=>{
   if(fields[dial.value])light(fields[dial.value]);
 });
 preview(fields[0]);
 function light(a) {
   if(lastChoice===a)return;
   lastChoice=a;
   preview(a);
   const div=a.closest('.layers'),i=Number(a.dataset.i);
   for (const node of div.children)node.classList.toggle('selected',a===node);
   cabinet.dispatchEvent(new CustomEvent('axischange',{detail:i}));
   line.textContent='0'+(i+1)+' / 06';
   if(!reduced.matches)shift(line);
 }
 for (const a of fields){
   a.addEventListener('pointerenter',()=>light(a));
   a.addEventListener('focus',()=>light(a));
 }
 function shift(el){
   el.getAnimations().forEach(a=>a.cancel());
   el.animate([{opacity:.6,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:145,easing:'ease-out'});
 }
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
   if(n>=length)light(fields[n-length]);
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
     const source=(trigger||sources[n]).getBoundingClientRect(), dest=panel.getBoundingClientRect();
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
   const target=sources[index];
   display(-1);
   (target?.closest('#industries')||document.getElementById('skills')).scrollIntoView({block:'start',behavior:'instant'});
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
 // Returning from a case must restore the chart the visitor actually tapped.
 panel.addEventListener('click',e=>{
   const link=e.target.closest('a[href]');
   if(index<0 || !link || link.origin!==location.origin || link.pathname===location.pathname || e.defaultPrevented)return;
   const spread=spreads[index];
   const chart=spread.querySelector('[data-chart][aria-pressed=true]')?.dataset.chart;
   history.replaceState({...history.state,reading:{id:spread.id,chart,top:panel.scrollTop}},'');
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
    const n=keyOf(location.hash);
    if(n!==index)display(n);
    const reading=history.state?.reading;
    if(n>=0 && reading?.id===spreads[n].id){
      inside=!!history.state?.folio;
      const active=[...spreads[n].querySelectorAll('[data-chart]')].find(b=>b.dataset.chart===reading.chart);
      if(active?.getAttribute('aria-pressed')==='false')active.click();
      panel.scrollTop=reading.top;
    }
 };
 addEventListener('hashchange',restore);
 addEventListener('pageshow',restore);
 restore();
 const shareChart=new URLSearchParams(location.search).get('chart');
 if(index>=0 && shareChart && history.state?.reading?.id!==spreads[index].id){
   const button=[...spreads[index].querySelectorAll('[data-chart]')].find(b=>shareChart===spreads[index].id.slice(6)+'-'+b.dataset.chart);
   button?.click();
 }
})();
