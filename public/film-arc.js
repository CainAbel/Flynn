// Visual treatment for the inline MakMok shelf. The original buttons own playback and sharing.
(() => {
  const shelf=document.querySelector('#films.screening');
  const strip=shelf?.querySelector('.strip');
  if(!strip)return;
  const picks=[...strip.querySelectorAll('button[data-print]')];
  if(!picks.length)return;
  const films=new Map([...shelf.querySelectorAll('#screen video')].map(v=>[v.dataset.key,v.dataset]));
  const data=picks.map(p=>films.get(p.dataset.print));
  if(data.some(item=>!item))return;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const holder=document.createElement('div');
  holder.className='arc-shelf';
  const reg=document.createElement('div');
  reg.className='arc-register';
  reg.innerHTML='<span class="arc-call" aria-hidden="true"><i></i><b></b></span>'+
    '<label class="arc-rail"><input type="range" min="1" step="1" aria-label="拖动选片，松开播放"></label>'+
    '<time aria-hidden="true"></time>';
  strip.before(holder);
  holder.append(strip,reg);
  const range=reg.querySelector('input'), number=reg.querySelector('i'), title=reg.querySelector('b'), duration=reg.querySelector('time');
  range.max=picks.length;
  const selected=()=>picks.findIndex(p=>p.getAttribute('aria-pressed')==='true');
  const pad=n=>String(n+1).padStart(2,'0');
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const tone={
    bus:'99 136 197', key:'224 151 87', station:'98 159 215', wave:'105 191 206', midnight:'147 127 214',
    buttons:'222 154 125', redkey:'216 114 101', game:'161 129 214', signal:'112 143 215',
    cable:'135 175 214', rewind:'165 133 220'
  };
  let current=Math.max(0,selected()), address=-1, dragging, tracking=false, blocked=false;
  let points=[], width=0, bend=0, painting=0, momentum=0;
  shelf.classList.add('arc-on');
  function hint(index=-1){
    const i=index<0?current:index;
    if(address!==index){
      address=index;
      picks.forEach((pick,n)=>{
        pick.classList.toggle('pointed',n===index);
        const adjacent=index>=0&&Math.abs(n-index)===1;
        pick.classList.toggle('adjacent',adjacent);
        if(adjacent)pick.style.setProperty('--edge-shift',n<index?'-4px':'4px');
      });
    }
    number.textContent=pad(i);
    title.textContent=index<0?'拖动选片':data[i].title;
    duration.textContent=data[i].duration;
    if(!tracking){
      range.value=current+1;
      range.setAttribute('aria-valuetext',pad(current)+'，'+data[current].title);
    }
  }
  // Bend from the fixed, untransformed layout positions. Only recompute geometry on resize.
  function paint(){
    painting=0;
    const x=strip.scrollLeft;
    points.forEach((point,n)=>{
      const t=clamp((point-x)*2/width-1,-1,1);
      const slope=Math.atan(4*bend*t/width)*180/Math.PI;
      const y=bend*(t*t-.34);
      picks[n].style.setProperty('--pose','translateY('+y.toFixed(1)+'px) rotate('+slope.toFixed(2)+'deg) perspective(540px) rotateY('+(-t*21).toFixed(1)+'deg)');
    });
  }
  function update(){
    if(!painting)painting=requestAnimationFrame(paint);
  }
  function resize(){
    width=strip.clientWidth||1;
    bend=Math.min(picks[0].offsetWidth*.37,width*.066);
    points=picks.map(p=>p.offsetLeft+p.offsetWidth/2);
    update();
  }
  function reveal(i,instant=false){
    if(!points[i])return;
    strip.scrollTo({left:points[i]-width/2,behavior:instant||reduce.matches?'instant':'smooth'});
  }
  function changed(){
    const index=selected();
    if(index<0)return;
    const moved=current!==index;
    current=index;
    shelf.style.setProperty('--arc-tint',tone[picks[current].dataset.print]||'115 146 197');
    if(!tracking)hint();
    if(moved&&!dragging&&!tracking)reveal(current);
  }
  const active=new MutationObserver(changed);
  picks.forEach((pick,i)=>{
    active.observe(pick,{attributes:true,attributeFilter:['aria-pressed']});
    pick.querySelector('img').draggable=false;
    pick.addEventListener('pointerenter',event=>{
      if(event.pointerType==='mouse'&&!dragging&&!momentum&&!tracking)hint(i);
    });
    pick.addEventListener('focus',()=>{
      if(pick.matches(':focus-visible')&&!tracking){hint(i);reveal(i)}
    });
    pick.addEventListener('keydown',event=>{
      if(!['Home','End'].includes(event.key))return;
      event.preventDefault();
      const target=event.key==='Home'?0:picks.length-1;
      picks[target].focus({preventScroll:true});
      picks[target].click();
    });
  });
  strip.addEventListener('pointerleave',()=>{if(!dragging&&!tracking)hint()});
  strip.addEventListener('focusout',e=>{if(!strip.contains(e.relatedTarget)&&!tracking)hint()});
  strip.addEventListener('scroll',update,{passive:true});
  const size=new ResizeObserver(resize);
  size.observe(strip);
  size.observe(picks[0]);
  resize();
  changed();

  function stop(){
    cancelAnimationFrame(momentum);
    momentum=0;
    strip.classList.remove('dragging');
  }
  // Touch uses native overflow. Mouse capture begins only once a horizontal drag is clear.
  strip.addEventListener('pointerdown',e=>{
    stop();
    blocked=false;
    if(!e.isPrimary||e.pointerType!=='mouse'||e.button!==0)return;
    dragging={id:e.pointerId,x:e.clientX,y:e.clientY,origin:strip.scrollLeft,t:e.timeStamp,last:e.clientX,v:0};
  });
  strip.addEventListener('pointermove',e=>{
    const drag=dragging;
    if(!drag||drag.id!==e.pointerId||!e.buttons)return;
    const dx=e.clientX-drag.x;
    if(!blocked){
      if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;
      blocked=true;
      strip.setPointerCapture(e.pointerId);
      strip.classList.add('dragging');
      hint();
    }
    const elapsed=Math.max(e.timeStamp-drag.t,4);
    drag.v=.32*drag.v+.68*(drag.last-e.clientX)/elapsed;
    drag.t=e.timeStamp;
    drag.last=e.clientX;
    strip.scrollLeft=drag.origin-dx;
  });
  function release(e){
    const drag=dragging;
    if(!drag||e.pointerId!==drag.id)return;
    dragging=null;
    if(!blocked)return;
    if(e.type!=='pointerup'||reduce.matches||e.timeStamp-drag.t>100){stop();return}
    let velocity=clamp(drag.v,-1.7,1.7),last=performance.now();
    function glide(now){
      const dt=Math.min(42,Math.max(1,now-last));
      last=now;
      const x=strip.scrollLeft;
      strip.scrollLeft=x+velocity*dt;
      velocity*=Math.exp(-dt/138);
      if(Math.abs(velocity)<.035||strip.scrollLeft===x||reduce.matches){stop();return}
      momentum=requestAnimationFrame(glide);
    }
    momentum=requestAnimationFrame(glide);
  }
  strip.addEventListener('pointerup',release);
  strip.addEventListener('pointercancel',release);
  strip.addEventListener('lostpointercapture',release);
  strip.addEventListener('click',e=>{
    if(blocked&&e.detail){e.preventDefault();e.stopPropagation();blocked=false}
  },true);
  strip.addEventListener('wheel',stop,{passive:true});
  range.addEventListener('input',()=>{
    stop();
    tracking=true;
    const i=+range.value-1;
    hint(i);
    range.setAttribute('aria-valuetext',pad(i)+'，'+data[i].title);
    reveal(i,true);
  });
  function commit(){
    if(!tracking)return;
    const index=+range.value-1;
    tracking=false;
    picks[index].click();
    changed();
    reveal(index);
  }
  range.addEventListener('change',commit);
  range.addEventListener('touchend',()=>requestAnimationFrame(commit),{passive:true});
  // WebKit sends pointercancel when its native thumb takes over a touch.
  const abort=()=>{if(tracking){tracking=false;hint();reveal(current)}};
  range.addEventListener('touchcancel',abort,{passive:true});
  range.addEventListener('blur',abort);
})();
