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
    if(animate)light(cabinet.querySelector('.optics:not([hidden]) .layers .selected'));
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
 const line=cabinet.querySelector('.optics-line');
 function light(a,trace=false) {
   const div=a.closest('.layers'), i=Number(a.dataset.i);
   div.classList.toggle('tracing',trace);
   for (const node of div.children){
     node.classList.toggle('selected',a===node);
     const delta=Number(node.dataset.i)-i;
     node.style.setProperty('--displace',(delta===0?-3:Math.sign(delta)*Math.max(2,17-Math.abs(delta)*3))+'px');
   }
   if(a.classList.contains('axis'))illuminate(i);
   line.querySelector('b').textContent='0'+(i+1)+' / 06';
   line.querySelector('span').textContent=a.dataset.label;
   line.querySelector('small').textContent=a.dataset.count+' 个案例';
   if(!reduced.matches)line.querySelector('span').animate([{opacity:.25,translate:'0 5px'},{opacity:1,translate:'0'}],{duration:275});
 }
 for (const a of jackets){
   a.addEventListener('pointerenter',e=>light(a,e.pointerType==='mouse'));
   a.addEventListener('focus',()=>light(a,a.matches(':focus-visible')));
 }
 const graph=cabinet.querySelector('.radar');
 const svg=graph.querySelector('svg');
 const shine=svg.querySelector('#specular');
 const result=graph.querySelector('.focus-proof');
 const spokes=[...graph.querySelectorAll('.spoke')];
 const axes=[...graph.querySelectorAll('.axis')];
 function illuminate(i){
   if(spokes[i].classList.contains('selected'))return;
   spokes.forEach((s,j)=>s.classList.toggle('selected',i===j));
   result.querySelector('b').textContent=axes[i].dataset.result;
   result.querySelector('span').textContent=axes[i].dataset.unit;
   if(!reduced.matches)result.animate([{opacity:.4,translate:'0 8px',filter:'blur(4px)'},{opacity:1,translate:'0 0',filter:'none'}],{duration:260,easing:ease});
 }
 spokes.forEach((s,i)=>{
   s.querySelector('.slice').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')light(axes[i],true)});
   s.querySelector('.slice').addEventListener('click',()=>axes[i].click());
 });
 svg.querySelector('.radar-core').addEventListener('click',()=>graph.querySelector('.axis.selected').click());
 let animation=0;
 function reflect(x,y){
   cancelAnimationFrame(animation);
   animation=requestAnimationFrame(()=>{
      shine.setAttribute('cx',x);
      shine.setAttribute('cy',y);
   });
 }
 graph.addEventListener('pointermove',e=>{
   if(reduced.matches||e.pointerType!=='mouse')return;
   const rect=svg.getBoundingClientRect();
   reflect(300+((e.clientX-rect.left)/rect.width-.5)*438,270+((e.clientY-rect.top)/rect.height-.5)*394);
 });
 graph.onpointerleave=()=>reflect(200,175);
 cabinet.querySelectorAll('#field-map .layers').forEach(deck=>{
   deck.addEventListener('pointermove',e=>{
     if(reduced.matches||e.pointerType!=='mouse')return;
     const r=deck.getBoundingClientRect();
     const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
     deck.style.setProperty('--yaw',8*(x-.5)+'deg');
     deck.style.setProperty('--pitch',5*(.5-y)+'deg');
     deck.style.setProperty('--glint',x*100+'%');
   });
   deck.onpointerleave=()=>{
     deck.classList.remove('tracing');
     for(const k of ['--yaw','--pitch','--glint'])deck.style.removeProperty(k);
   };
   deck.onfocusout=()=>deck.classList.remove('tracing');
 });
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
    const link=document.body.dataset.url+'#'+spreads[index].id;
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
})();
