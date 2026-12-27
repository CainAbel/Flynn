(() => {
 const panel=document.querySelector('#folio');
 const spreads=[...panel.querySelectorAll('[data-skill]')];
 const jackets=[...document.querySelectorAll('.jacket')];
 const choices=[...panel.querySelectorAll('.quick-pick a')];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const closer=panel.querySelector('.leave');
 const share=panel.querySelector('.share-skill');
 const keyOf = hash => spreads.findIndex(s=> '#'+s.id===hash);
 let index=-1, trigger, inside=false, copyTimer, initialY;
 const ease='cubic-bezier(.19,.88,.28,1)';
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
     panel.animate([{opacity:0,transform:grow?'translate('+dx*.58+'px,'+dy*.58+'px) scale(.62) rotate(-4deg)':'translateY(48px) scale(.96)'},{opacity:1,transform:'none'}],{duration:365,easing:ease});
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
   history.replaceState(null,'',location.pathname+location.search+'#skills');
   const target=jackets[index];
   display(-1);
   document.getElementById('skills').scrollIntoView({block:'center',behavior:'instant'});
   target?.focus({preventScroll:true});
 }
 document.querySelectorAll('a[href^="#skill-"]').forEach(link=>link.addEventListener('click',e=>{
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
 panel.addEventListener('keydown',e=>{
    if(e.key!=='ArrowRight' && e.key!=='ArrowLeft')return;
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    e.preventDefault();
    select((index+(e.key==='ArrowLeft'?-1:1)+spreads.length)%spreads.length);
    choices[index].focus({preventScroll:true});
 });
 panel.addEventListener('touchstart',e=>{
   const t=e.touches[0];initialY=e.touches.length===1&&t.clientX>26&&t.clientX<innerWidth-26?[t.clientX,t.clientY]:null;
 },{passive:true});
 panel.addEventListener('touchend',e=>{
   if(!initialY)return;
   const dx=e.changedTouches[0].clientX-initialY[0],dy=e.changedTouches[0].clientY-initialY[1];
   initialY=null;
   if(Math.abs(dx)>78&&Math.abs(dx)>Math.abs(dy)*2)select((index+(dx>0?-1:1)+spreads.length)%spreads.length);
 },{passive:true});
 share.onclick=async()=>{
    const link=document.body.dataset.url+'#'+spreads[index].id;
    try {await navigator.clipboard.writeText(link);share.textContent='已复制 ✓';clearTimeout(copyTimer);copyTimer=setTimeout(resetShare,1600)}
    catch{window.prompt('复制本页链接',link)}
 };
 closer.onclick=leave;
 panel.addEventListener('cancel',e=>{e.preventDefault();leave()});
 panel.addEventListener('click',e=>{if(e.target===panel)leave()});
 const restore=()=>{const n=keyOf(location.hash);if(n!==index)display(n)};
 addEventListener('hashchange',restore);
 addEventListener('pageshow',restore);
 restore();
})();
