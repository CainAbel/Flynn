// Six fan-shaped bundles of light. The same six plates supply the identity,
// the expanded index, project combinations and individual case marks.
(() => {
  const figure=document.querySelector('.composition');
  if(!figure)return;
  const surface=figure.querySelector('#kinetic'), ctx=surface.getContext('2d');
  if(!ctx)return;
  const links=Array.from(figure.querySelectorAll('.part'));
  const labels=figure.querySelector('#pieces');
  const keys=links.map(a=>a.dataset.part);
  const toggle=figure.querySelector('#unfold');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const hovering=matchMedia('(any-hover:hover)');
  const compact=matchMedia('(max-width:760px), (pointer:coarse)');
  const {sin,cos,PI,pow,min,max,exp,abs,hypot}=Math;
  const rad=i=>PI*(i/3-.5);
  const hues=[[141,207,247],[107,147,254],[178,151,238],[255,166,108],[246,217,181],[158,180,255]];
  const path=(u,v)=>{
    const t=u*PI, lane=v-.5;
    const r=84+90*sin(t)-lane*100*cos(t*1.64);
    const a=u*1.99-1.1+lane*(.85*sin(t*2+.84)+.52);
    return [r*cos(a),r*sin(a)];
  };
  const ink=(i,gain,white=0)=>'rgb('+hues[i].map(c=>Math.round(min(255,max(0,c*gain+white)))).join(',')+')';
  let seed=400;
  function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
  function makePlate(i){
    const c=document.createElement('canvas'),g=c.getContext('2d');
    c.width=590;c.height=780;
    g.scale(2.4,2.4);g.translate(7,162);
    g.globalCompositeOperation='lighter';
    // Ruled fibres with anisotropic highlights, interleaved with finer stipples.
    for(let j=0;j<140;j++){
      const v=j/139,grad=g.createLinearGradient(0,-109,0,94);
      const amp=.42+.49*pow(.5+.5*cos(18*v),3)+.32*sin(PI*v)+.26*cos(36*v);
      const power=(j%6===0?.68:.26)+.18*pow(.5+.5*cos(93*v),3);
      [.25,.96,1.29,1.26,.49].forEach((s,k)=>grad.addColorStop(k*.25,ink(i,s*amp*power,14*amp*s)));
      g.strokeStyle=grad;
      g.lineWidth=j%139===0?1:.6;
      g.beginPath();
      for(let k=0;k<=96;k++)g.lineTo(...path(k/96,v));
      g.stroke();
    }
    for(let j=0;j<3300;j++){
      const p=path(random(),random()),s=pow(random(),6),d=random()*2*PI;
      const size=.31+.86*random()**4;
      g.fillStyle=ink(i,random()*.58+.06,5);
      g.fillRect(p[0]+cos(d)*s*15,p[1]+sin(d)*s*15,size,size);
    }
    return c;
  }
  const plates=links.map((a,i)=>makePlate(i));
  const star=(g,i,x,y,s,angle)=>{
    g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
    g.drawImage(plates[i],-7,-162,590/2.4,325);
    g.restore();
  };
  function glyph(el,focus=''){
    const listed=el.dataset.pieces.split(' ');
    const c=el.getContext('2d'),n=el.width;
    c.clearRect(0,0,n,n);
    c.globalCompositeOperation='lighter';
    keys.forEach((key,i)=>{
      c.globalAlpha=!listed.includes(key)?.19:focus&&focus!==key?.34:1;
      star(c,i,n/2,n/2,n/474,rad(i));
      if(listed.includes(key)&&(!focus||key===focus)){
        c.globalAlpha=.48;
        star(c,i,n/2,n/2,n/474,rad(i));
      }
    });
    c.globalAlpha=1;
  }
  document.querySelectorAll('canvas[data-pieces]').forEach(el=>glyph(el));
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-facet]');
    if(!button)return;
    const host=button.closest('.formed-by'), key=button.dataset.facet;
    host.querySelectorAll('[data-facet]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    host.querySelectorAll('[data-reading]').forEach(p=>p.hidden=p.dataset.reading!==key);
    const mark=button.closest('.work-item,#project-sheet').querySelector('.case-mark');
    if(mark){
      mark.dataset.focused=key;
      glyph(mark,key);
      if(!reduced.matches && e.detail){
        mark.getAnimations().forEach(a=>{ if(a.id==='facet-pulse')a.cancel() });
        mark.animate([{scale:'.91'},{scale:'1.08'},{scale:'1'}],
          {id:'facet-pulse',duration:290,easing:'cubic-bezier(.23,1,.32,1)'});
      }
    }
  });
  document.querySelectorAll('.work-item details').forEach(d=>d.addEventListener('toggle',()=>{
    const mark=d.querySelector('.case-mark');
    glyph(mark,d.open?mark.dataset.focused:'');
  }));
  // The mobile project sheet can already be open on a deep link.
  const thumb=document.querySelector('#project-sheet .sheet-trace canvas');
  if(thumb)glyph(thumb);
  const motes=keys.map((_,i)=>Array.from({length:48},()=>({
    offset:random(),v:random(),rate:.047+random()*.09,s:.35+random()*.76
  })));
  // A tiny palette avoids building hundreds of colour strings on each frame.
  const state=keys.map((_,i)=>({level:0,
    colors:Array.from({length:65},(_,j)=>ink(i,j/64*.85,j/64*45)),
    spark:ink(i,1,15),beam:ink(i,1,52)}));
  // Each point retains its material coordinates as its bundle loosens and reforms.
  const dust=keys.map((_,i)=>Array.from({length:420},(_,k)=>{
    const [a,b]=path(random(),random());
    const angle=rad(i)+random()*.88-.44,speed=random(),curl=angle+speed*.62;
    const radius=.03+.20*speed;
    return {a,b,cx:cos(curl)*radius,cy:sin(curl)*radius,size:.4+random()**4*1.55};
  }));
  let drag=null;
  let active=-1,shown=false,open=false,split=0,x=0,y=0,tx=0,ty=0;
  let W,H,S,raf,prev=0,clock=0,paused=false,lightLevel=0;
  const ease=t=>t*t*(3-2*t);
  const clamp=t=>max(0,min(1,t));
  const lerp=(a,b,k)=>a+(b-a)*k;
  // Both endpoints keep their native responsive layout. Fade the labels with the
  // moving glass and swap layouts only at the invisible crossing point.
  function captionPosition(t){
    const grid=t>=.5;
    figure.classList.toggle('unfolded',grid);
    const away=grid?1-t:t;
    const fade=ease(clamp(away/.32));
    labels.style.opacity=String(1-fade);
    labels.style.transform=fade?'scale('+(1-.06*fade)+')':'';
    toggle.style.opacity=String(1-fade);
    toggle.style.transform=fade?'translate(-50%,-50%) translateY('+(grid?-1:1)*fade*22+'px)':'';
    const span=toggle.querySelector('span');
    if(span.textContent!==(grid?'合拢':'拆开'))span.textContent=grid?'合拢':'拆开';
  }
  function measure(){
    const rect=surface.getBoundingClientRect();
    W=rect.width;H=rect.height;
    if(!W||!H)return;
    const ratio=min(devicePixelRatio||1,2,1360/W);
    surface.width=Math.round(W*ratio);surface.height=Math.round(H*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    S=min(W*.79,H*(W<450?.778:.817))/460;
    ctx.globalCompositeOperation='lighter';
    draw(0,true);
  }
  function draw(dt,still=false){
    if(!W||!H)return;
    const snap=reduced.matches || still;
    const damping=snap?1:1-exp(-dt*.014);
    const lastSplit=split;
    split=drag?.moving?drag.progress:snap?+open:clamp(split+(open?1:-1)*dt/610);
    if(split!==lastSplit)captionPosition(split);
    if(!drag?.moving && split===+open)figure.classList.remove('shifting');
    x=lerp(x,tx,damping);y=lerp(y,ty,damping);
    lightLevel=lerp(lightLevel,active<0?0:1,damping);
    const time=clock/1000, small=W<440;
    ctx.clearRect(0,0,W,H);
    const intro=ease(clamp(clock/860));
    const influence=1-ease(split);
    const amp=(reduced.matches?0:1)*influence;
    const px=W/2+amp*x*5,py=H/2+amp*y*5;
    for(let i=0;i<6;i++){
      const a=rad(i), part=state[i];
      part.level=lerp(part.level,active===i?1:0,damping);
      const glow=part.level;
      const lift=amp*(sin(time*.82+i*1.37)*2.7+cos(time*.59)*3+18*glow+25*(1-intro));
      const off=amp*(sin(time*.59+.3*i)*.035+.051*x*cos(a)+.04*y*sin(a)+.15*(1-intro));
      const turn=a+off;
      const u=ease(clamp((split-i*.031)/.845));
      const tx=(i%3+.5)*W/3,ty=H*(i<3?.186:.617);
      const s2=min(H*.235,W*.23)/265;
      const rot=turn+u*.12*(i%2===1?1:-1);
      const size=lerp(S*(1+amp*(.018*sin(.94*time+i)+glow*.07)),s2*(1+glow*.095),u);
      const mx=lerp(px+lift*cos(a),tx,u)-u*size*121*cos(rot);
      const my=lerp(py+lift*sin(a),ty,u)-u*size*121*sin(rot);
      ctx.globalAlpha=1-(.61-.23*u)*max(0,lightLevel-glow);
      const release=sin(PI*u)**2;
      const alpha=ctx.globalAlpha;
      ctx.globalAlpha=alpha*(1-.82*release);
      star(ctx,i,mx,my,size,rot);
      if(release>.01&&!reduced.matches){
        const co=cos(rot),si=sin(rot),reach=release*min(W,H);
        const xc=cos(u*3.2)*reach,yc=sin(u*3.2)*reach;
        ctx.globalAlpha=alpha*release*.97;
        ctx.fillStyle=part.spark;
        for(const p of dust[i]){
          const ax=mx+size*(p.a*co-p.b*si),ay=my+size*(p.a*si+p.b*co);
          const r=p.size*(small?.9:1.12);
          ctx.fillRect(ax+xc*p.cx-yc*p.cy,ay+yc*p.cx+xc*p.cy,r,r);
        }
        ctx.globalAlpha=alpha*(1-.82*release);
      }
      if(glow>.02||u>.01){
        ctx.save();ctx.globalAlpha=.32*glow+.21*u*ctx.globalAlpha;star(ctx,i,mx,my,size,rot);ctx.restore();
      }
      ctx.save();
      ctx.translate(mx,my);ctx.rotate(rot);ctx.scale(size,size);
      for(const particle of motes[i]){
        const q=(particle.offset+time*particle.rate)%1;
        const loc=path(q,particle.v),k=sin(PI*q);
        ctx.fillStyle=part.colors[Math.round(k*64)];
        const sz=particle.s*(glow+.92)*(small?1.32:1);
        ctx.fillRect(loc[0],loc[1],sz,sz);
      }
      // A moving wave of light follows the same ruled surface.
      const f=(time*.105+i*.176)%1;
      ctx.lineWidth=.56;
      ctx.strokeStyle=ink(i,(.20+.31*glow)*sin(PI*f),2);
      ctx.beginPath();
      for(let lane=0;lane<=36;lane++){
        const v=lane/36;
        ctx.moveTo(...path(clamp(f-.085+.023*v),v));
        for(let j=1;j<6;j++)ctx.lineTo(...path(clamp(f-.085+j*.017+.023*v),v));
      }
      ctx.stroke();
      // A silvery thread traces the selected capability along its own fibres.
      if(glow>.03 && !reduced.matches && !paused){
        ctx.strokeStyle=part.beam;
        ctx.globalAlpha*=glow*.86;
        ctx.lineWidth=1/size;
        ctx.beginPath();
        for(let n=0;n<3;n++){
          const v=.1+.4*n,pos=(time*.49+i*.2+n*.335)%1;
          const span=.065*sin(PI*pos);
          ctx.moveTo(...path(pos-span,v));
          for(let j=1;j<=8;j++)ctx.lineTo(...path(pos-span+j*span/8,v));
        }
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalAlpha=1;
  }
  let covered=!!document.querySelector('dialog[open]');
  const modalState=new MutationObserver(()=>{
    covered=!!document.querySelector('dialog[open]');
    if(!covered){prev=0;wake()}
  });
  document.querySelectorAll('dialog').forEach(d=>modalState.observe(d,{attributes:true,attributeFilter:['open']}));
  function frame(t){
    raf=0;
    if(!shown||covered||document.hidden)return;
    const dt=prev?min(42,t-prev):16;
    const settling=abs(lightLevel-+(active>=0))>.002 ||
       state.some((p,i)=>abs(p.level-+(active===i))>.002);
    // Respond on every available frame. Once settled, idle at half speed.
    if(!prev || dt>=31 || drag?.moving || split!==+open || active>=0 || settling || clock<860 ||
       abs(tx-x)+abs(ty-y)>.005){
      if(!paused&&!reduced.matches)clock+=dt;
      prev=t;
      draw(dt);
    }
    if(!reduced.matches && (!paused || (!drag?.moving && split!==+open) || settling))wake();
    else prev=0;
  }
  function wake(){
    if(!shown||covered||document.hidden)return;
    if(reduced.matches){draw(0,true);return}
    if(!raf)raf=requestAnimationFrame(frame);
  }
  function focus(i){
    if(i===active)return;
    active=i;
    links.forEach((l,n)=>l.classList.toggle('lit',n===i));
    compose(i<0?null:[keys[i]]);
    wake();
  }
  function reset(){tx=ty=0;focus(-1)}
  function unfold(value){
    open=value;
    reset();
    figure.classList.toggle('shifting',!reduced.matches&&split!==+open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'合成完整图形':'拆开六项能力');
    wake();
  }
  toggle.onclick=()=>unfold(!open);
  // Horizontal drags own only the graphic. Vertical pans stay native on phones.
  const stage=figure.querySelector('.sculpture');
  let swallow=0;
  stage.addEventListener('dragstart',e=>e.preventDefault());
  stage.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('.still-life')||reduced.matches)return;
    swallow=0;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,progress:split,moving:false,
      at:e.timeStamp,velocity:0};
  });
  stage.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moving){
      if(abs(dy)>9&&abs(dy)>abs(dx)){drag=null;return}
      if(abs(dx)<8)return;
      drag.moving=true;
      drag.progress=split;
      drag.sign=Math.sign(dx)*(split>=.5?-1:1);
      drag.x+=Math.sign(dx)*6;
      stage.setPointerCapture(e.pointerId);
      figure.classList.add('scrubbing');
      reset();
    }
    // Increment from the last sample so reversing at an endpoint has no dead zone.
    const delta=(e.clientX-drag.x)*drag.sign/(W*.39);
    drag.velocity=lerp(drag.velocity,delta/max(8,e.timeStamp-drag.at),.65);
    drag.progress=clamp(drag.progress+delta);
    drag.x=e.clientX;
    drag.at=e.timeStamp;
    wake();
  },true);
  function releaseDrag(e){
    if(!drag||drag.id!==e.pointerId)return;
    const {moving,progress,velocity,at}=drag;drag=null;
    if(!moving)return;
    swallow=performance.now()+400;
    figure.classList.remove('scrubbing');
    const glide=e.timeStamp-at<70?min(.14,max(-.14,velocity*60)):0;
    unfold(e.type==='pointerup'?progress+glide>=.5:open);
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>stage.addEventListener(type,releaseDrag,true));
  stage.addEventListener('click',e=>{
    if(swallow>performance.now()&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
  },true);
  function hit(e,rect=surface.getBoundingClientRect()){
    const dx=e.clientX-rect.left-W/2,dy=e.clientY-rect.top-H/2;
    if(split>=.5) {
      const col=Math.floor((dx+W/2)*3/W),row=dy<H*-.04?0:1;
      return col<0||col>2||dy>H*.414?-1:col+row*3;
    }
    const r=hypot(dx,dy)/S;
    return r<43||r>238?-1:(Math.round((Math.atan2(dy,dx)+PI/2)*3/PI)+6)%6;
  }
  surface.addEventListener('pointermove',e=>{
    if(drag?.moving||!hovering.matches||e.pointerType!=='mouse')return;
    const r=surface.getBoundingClientRect();
    tx=(e.clientX-r.left)/W*2-1;ty=(e.clientY-r.top)/H*2-1;
    focus(hit(e,r));surface.style.cursor=active<0?'default':'pointer';
  });
  surface.addEventListener('click',e=>{
    const i=hit(e);
    if(i>=0)links[i].click();
  });
  surface.addEventListener('pointerleave',reset);
  figure.addEventListener('keydown',e=>{if(open&&e.key==='Escape'){unfold(false);toggle.focus({preventScroll:true})}});
  links.forEach((l,i)=>{
    l.addEventListener('pointerenter',e=>{if(hovering.matches&&e.pointerType==='mouse')focus(i)});
    l.addEventListener('pointerleave',reset);
    l.addEventListener('focus',()=>focus(i));l.addEventListener('blur',reset);
  });
  document.querySelectorAll('.highlights a,.intro-copy [data-axis],#letters [data-axis]').forEach(a=>{
    const preview=()=>focus(keys.indexOf(a.dataset.axis));
    a.addEventListener('pointerenter',e=>{if(hovering.matches&&e.pointerType==='mouse')preview()});
    a.addEventListener('focus',preview);
    a.addEventListener('pointerleave',reset);a.addEventListener('blur',reset);
  });
  // The masthead is a small, persistent view of the same six pieces.
  const blades=[...document.querySelectorAll('.tracked-mark use')];
  const title=document.querySelector('.reader .place');
  const signal=document.createElement('span');
  signal.className='trace-key';signal.setAttribute('aria-hidden','true');
  title.append(signal);
  const captions=links.map(l=>{
    const name=document.createElement('i');
    name.textContent=l.querySelector('span').lastChild.textContent;
    name.style.color=l.style.getPropertyValue('--tint');
    signal.append(name);return name;
  });
  function compose(selected,caption=false){
    if(!selected)selected=keys;
    blades.forEach((b,i)=>{
      const use=selected.includes(keys[i]);
      b.classList.toggle('faint',!use);
      captions[i].hidden=!use;
    });
    signal.classList.toggle('listening',caption);
  }
  const connections=document.querySelectorAll('.work-item,.years a,[data-axis],.part,.evidence-stage');
  let over=null;
  function light(el){
    over=el;
    if(!el){compose();return}
    const chosen=el.dataset.axis || el.dataset.part || el.dataset.career ||
       el.querySelector('.case-mark')?.dataset.pieces ||
       el.querySelector('[data-active="true"] [data-pieces]')?.dataset.pieces;
    compose(chosen?.split(' '),el.matches('.work-item,.years a'));
  }
  connections.forEach(item=>{
    item.addEventListener('pointerenter',e=>{if(hovering.matches&&e.pointerType==='mouse')light(item)});
    item.addEventListener('pointerleave',()=>{if(item===over)light(null)});
    item.addEventListener('focusin',()=>light(item));
    item.addEventListener('focusout',e=>{if(!item.contains(e.relatedTarget))light(null)});
  });
  const skills=document.getElementById('skills');
  for(const name of ['axischange','modechange'])skills.addEventListener(name,()=>{
    if(over?.classList.contains('evidence-stage'))light(over);
  });
  const rise=new IntersectionObserver(events=>{
    events.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      rise.unobserve(target);
      const owner=target.closest('details');
      if(reduced.matches||paused||compact.matches||owner.open||covered)return;
      const t0=performance.now();
      const c=target.getContext('2d'),n=target.width;
      const group=target.dataset.pieces.split(' ');
      function settle(t){
        const stage=clamp((t-t0)/770);
        if(owner.open)return;
        if(stage===1||reduced.matches||paused||covered||compact.matches){glyph(target);return}
        c.clearRect(0,0,n,n);
        keys.forEach((k,i)=>{
          const q=ease(clamp((stage-i*.044)/.78)),a=rad(i);
          c.globalAlpha=(group.includes(k)?1:.19)*(.14+.86*q);
          star(c,i,n/2+cos(a)*n*(1-q)*.35,n/2+sin(a)*n*(1-q)*.35,n/474,a-(1-q)*.6);
        });
        requestAnimationFrame(settle);
      }
      requestAnimationFrame(settle);
    });
  },{threshold:.22});
  document.querySelectorAll('.work-row .case-mark').forEach(m=>rise.observe(m));
  const pause=figure.querySelector('.still-life');
  pause.onclick=()=>{
    paused=!paused;
    pause.setAttribute('aria-pressed',String(paused));
    pause.setAttribute('aria-label',paused?'继续动效':'暂停动效');wake();
  };
  toggle.hidden=false;pause.hidden=false;
  measure();
  figure.classList.add('loaded');
  new ResizeObserver(measure).observe(figure);
  new IntersectionObserver(([r])=>{
    shown=r.isIntersecting;prev=0;wake();
  }).observe(figure);
  document.addEventListener('visibilitychange',wake);
  reduced.addEventListener('change',()=>{
    drag=null;
    figure.classList.remove('scrubbing');
    reset();wake();
  });
})();
