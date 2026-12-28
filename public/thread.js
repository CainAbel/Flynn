(() => {
  const path=document.querySelector('#path');
  if(!path)return;
  const rail=path.querySelector('.thread-rail'), canvas=rail.querySelector('canvas');
  const pages=path.querySelector('.thread-pages'), ctx=canvas.getContext('2d');
  const stories=[...pages.children], stops=[...rail.querySelectorAll('[data-stop]')];
  const accents=['#ffd09b','#96e0dc','#aecfff','#dbbdff'];
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const keys=stops.map(n=>n.dataset.stop);
  const clamp=v=>Math.max(0,Math.min(keys.length-1,v));
  const initial=2;
  let index=initial,pos=index,aim=index,w,h,raf=0,last=0,drag,swipe,skipClick=false;
  let pulse=0,inside=true;
  function dimensions(){
    const scale=Math.min(2,devicePixelRatio||1);
    w=canvas.clientWidth; h=canvas.clientHeight;
    canvas.width=w*scale;canvas.height=h*scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    draw();
  }
  // One focal point on a continuous bundle of lines, shared by taps, drags and keys.
  function draw(){
    if(!w)return;
    ctx.clearRect(0,0,w,h);
    const seg=w/keys.length, pin=(pos+.5)*seg;
    const ink=ctx.createLinearGradient(0,0,w,0);
    ink.addColorStop(0,'#f1b18100');
    accents.forEach((c,i)=>ink.addColorStop((i+.5)/keys.length,c));
    ink.addColorStop(1,'#cbb3ff00');
    ctx.strokeStyle=ink;
    ctx.globalCompositeOperation='lighter';
    for(let j=0;j<25;j++){
      const a=j/24, phi=(a-.5)*Math.PI;
      ctx.lineWidth=j%5===0?1:.63;
      ctx.globalAlpha=.18+.24*(.5+.5*Math.sin(a*6*Math.PI));
      ctx.beginPath();
      for(let x=0;x<=w;x+=2){
        const u=(x-pin)/seg,t=x/seg-.5;
        const fold=Math.exp(-u*u*1.9);
        const wave=Math.sin(t*Math.PI)*(Math.sin(2.6*t+phi)*.072+.045*Math.sin(phi));
        const knot=fold*Math.sin(u*5.4+phi)*Math.cos(2.8*u-phi*.8+pulse*.42);
        const y=h*(.5+wave*(1-fold)+knot*(.38+.055*pulse));
        ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  }
  function glide(t){
    raf=0;
    const dt=Math.min(48,t-last||16);
    last=t;
    const instant=calm.matches||!inside||document.hidden;
    pos=instant?aim:pos+(aim-pos)*(1-Math.exp(-dt/(drag?34:77)));
    pulse=instant?0:pulse*Math.exp(-dt/116);
    if(Math.abs(aim-pos)<.002)pos=aim;
    if(pulse<.004)pulse=0;
    if(inside)draw();
    if(pos!==aim||pulse)raf=requestAnimationFrame(glide);
  }
  function move(n,instant=false){
    aim=n;
    if(instant||calm.matches||!inside){pos=aim;pulse=0;draw();return}
    if(!raf){last=performance.now();raf=requestAnimationFrame(glide)}
  }
  function select(next,instant=false,preview=false){
    if(!preview)move(next,instant);
    const dir=Math.sign(next-index);
    if(!dir)return;
    if(!calm.matches&&!instant)pulse=1;
    index=next;
    path.style.setProperty('--ribbon',accents[next]);
    stops.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===next));
      const page=stories[i];
      page.getAnimations().forEach(a=>a.cancel());
      page.inert=i!==next;
      page.setAttribute('aria-hidden',String(i!==next));
    });
    if(!calm.matches&&!instant)stories[next].animate(
      [{opacity:.32,transform:'translateX('+dir*13+'px)'},{opacity:1,transform:'translateX(0)'}],
      {duration:preview?155:255,easing:'cubic-bezier(.23,1,.32,1)'});
  }
  stops.forEach((b,i)=>{
    b.onclick=e=>{if(!(e.detail&&skipClick))select(i,e.detail===0)};
    b.onkeydown=e=>{
      const target={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:keys.length-1}[e.key];
      if(target===undefined)return;
      e.preventDefault();select(clamp(target),true);stops[index].focus({preventScroll:true});
    };
    b.onpointerenter=e=>{
      if(e.pointerType==='mouse'&&!drag&&!calm.matches){pulse=.78;move(index+(i-index)*.09)}
    };
  });
  rail.onpointerleave=()=>{if(!drag)move(index)};
  rail.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    skipClick=false;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,box:rail.getBoundingClientRect()};
  };
  rail.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.moving){
      const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y);
      if(Math.max(dx,dy)<6)return;
      if(dx<dy){drag=null;return}
      rail.setPointerCapture(e.pointerId);
      rail.classList.add('holding');drag.moving=true;
    }
    const at=clamp((e.clientX-drag.box.left)*keys.length/drag.box.width-.5);
    move(at);select(Math.round(at),false,true);
  };
  function release(e){
    if(drag?.id!==e.pointerId)return;
    skipClick=!!drag.moving;
    drag=null;rail.classList.remove('holding');move(index);
  }
  ['pointercancel','lostpointercapture','pointerup'].forEach(k=>rail.addEventListener(k,release));
  pages.addEventListener('touchstart',e=>{
    swipe=e.touches.length===1&&!e.target.closest('a')?e.touches[0]:null;
  },{passive:true});
  pages.addEventListener('touchcancel',()=>swipe=null,{passive:true});
  pages.addEventListener('touchend',e=>{
    if(!swipe)return;
    const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
    swipe=null;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.6)select(clamp(index-Math.sign(dx)));
  },{passive:true});
  // The reader can return to the same employer or chapter even after a cold reload.
  const about=document.getElementById('about'), lookup=path.querySelector('[href="#about"]');
  function career(open){
    about.hidden=!open;
    lookup.setAttribute('aria-expanded',String(open));
    lookup.textContent=open?'收起任职':'七段任职';
  }
  function reveal(){
    if(location.hash!=='#about')return;
    career(true);
    requestAnimationFrame(()=>{
      if(location.hash==='#about')about.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function fold(){
    career(false);
    if(location.hash==='#about')history.replaceState(history.state,'','#path');
    lookup.focus({preventScroll:true});
    path.scrollIntoView({behavior:'instant',block:'start'});
  }
  lookup.addEventListener('click',e=>{
    if(!about.hidden && !e.ctrlKey && !e.shiftKey && !e.metaKey){e.preventDefault();fold()}
  });
  about.querySelector('button').onclick=fold;
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#path' && !about.hidden)career(false);
    reveal();
  });
  window.addEventListener('pagehide',()=>{
    history.replaceState({...history.state,turn:keys[index],jobs:!about.hidden},'');
  });
  if(history.state?.jobs)career(true);
  reveal();
  const query=new URLSearchParams(location.search);
  const requested=query.getAll('chapter');
  if(keys.includes(history.state?.turn))select(keys.indexOf(history.state.turn),true);
  else if(location.hash==='#path'&&requested.length===1&&keys.includes(requested[0]))select(keys.indexOf(requested[0]),true);
  window.decoratePath=url=>{if(index!==initial)url.searchParams.set('chapter',keys[index])};
  calm.addEventListener('change',()=>{move(index,true);stories.forEach(p=>p.getAnimations().forEach(a=>a.cancel()))});
  new ResizeObserver(dimensions).observe(canvas);
  let first=true;
  new IntersectionObserver(entries=>{
    inside=entries[0].isIntersecting;
    if(inside){
      if(first&&!calm.matches){pos=index-.72;pulse=1;first=false}
      move(index);
    }
  }).observe(rail);
  dimensions();
})();
