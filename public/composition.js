// Six fan-shaped bundles of light. The same six plates supply the identity,
// the expanded index, project combinations and individual case marks.
(() => {
  const figure=document.querySelector('.composition');
  if(!figure)return;
  const surface=figure.querySelector('#kinetic'), ctx=surface.getContext('2d');
  if(!ctx)return;
  const links=Array.from(figure.querySelectorAll('.part'));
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
      glyph(mark,key);
      if(!reduced.matches) mark.animate([{transform:'scale(.84)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:440,easing:'ease-out'});
    }
    const panel=host.querySelector('.facet-copy');
    if(!reduced.matches)panel.animate([{opacity:.34,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:230});
  });
  document.querySelectorAll('.work-item details').forEach(d=>d.addEventListener('toggle',()=>{
    const chosen=d.querySelector('[data-facet][aria-pressed=true]');
    glyph(d.querySelector('.case-mark'),d.open&&chosen!==d.querySelector('[data-facet]')?chosen.dataset.facet:'');
  }));
  // The mobile project sheet can already be open on a deep link.
  const thumb=document.querySelector('#project-sheet .sheet-trace canvas');
  if(thumb)glyph(thumb);
  const motes=keys.map((_,i)=>Array.from({length:48},()=>({
    offset:random(),v:random(),rate:.047+random()*.09,s:.35+random()*.76
  })));
  const state=keys.map(()=>({level:0}));
  let active=-1,shown=false,open=false,split=0,x=0,y=0,tx=0,ty=0;
  let W,H,S,raf,prev=0,clock=0,start=0,paused=false;
  const ease=t=>t*t*(3-2*t);
  const clamp=t=>max(0,min(1,t));
  const lerp=(a,b,k)=>a+(b-a)*k;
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
    const damping=snap?1:1-exp(-dt*.009);
    const old=split;
    split=snap?+open:clamp(split+(open?1:-1)*dt/760);
    if(old!==split && split===+open)figure.classList.remove('shifting');
    x=lerp(x,tx,damping);y=lerp(y,ty,damping);
    const time=clock/1000, small=W<440;
    ctx.clearRect(0,0,W,H);
    const intro=snap||!start?1:ease(clamp(clock/970));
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
      ctx.globalAlpha=active<0?1:lerp(.39+u*.23,1,glow);
      star(ctx,i,mx,my,size,rot);
      if(glow>.02||u>.01){
        ctx.save();ctx.globalAlpha=.32*glow+.21*u*ctx.globalAlpha;star(ctx,i,mx,my,size,rot);ctx.restore();
      }
      ctx.save();
      ctx.translate(mx,my);ctx.rotate(rot);ctx.scale(size,size);
      for(const particle of motes[i]){
        const q=(particle.offset+time*particle.rate)%1;
        const loc=path(q,particle.v),k=sin(PI*q);
        ctx.fillStyle=ink(i,k*.85,45*k);
        const sz=particle.s*(glow+.92)*(small?1.32:1);
        ctx.fillRect(loc[0],loc[1],sz,sz);
      }
      // A moving wave of light follows the same ruled surface.
      const f=(time*.105+i*.176)%1;
      ctx.lineWidth=.56;
      ctx.strokeStyle=ink(i,.20*sin(PI*f),2);
      for(let lane=0;lane<=36;lane++){
        const v=lane/36;
        ctx.beginPath();
        for(let j=0;j<6;j++)ctx.lineTo(...path(clamp(f-.085+j*.017+.023*v),v));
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
    const dt=prev?min(75,t-prev):33;
    if(dt>=31){
      if(!paused&&!reduced.matches)clock+=dt;
      prev=t;
      draw(dt);
    }
    if(!reduced.matches && (!paused || abs(split-(+open))>.001 || state.some((p,i)=>abs(p.level-(active===i?1:0))>.01)))wake();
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
    figure.classList.toggle('unfolded',open);
    figure.classList.toggle('shifting',!reduced.matches);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'合成完整图形':'拆开六项能力');
    toggle.querySelector('span').textContent=open?'合拢':'拆开';
    wake();
  }
  toggle.onclick=()=>unfold(!open);
  function hit(e){
    const rect=surface.getBoundingClientRect();
    const dx=e.clientX-rect.left-W/2,dy=e.clientY-rect.top-H/2;
    if(open) {
      const col=Math.floor((dx+W/2)*3/W),row=dy<H*-.04?0:1;
      return col<0||col>2||dy>H*.414?-1:col+row*3;
    }
    const r=hypot(dx,dy)/S;
    return r<43||r>238?-1:(Math.round((Math.atan2(dy,dx)+PI/2)*3/PI)+6)%6;
  }
  surface.addEventListener('pointermove',e=>{
    if(!hovering.matches||e.pointerType!=='mouse')return;
    const r=surface.getBoundingClientRect();
    tx=(e.clientX-r.left)/W*2-1;ty=(e.clientY-r.top)/H*2-1;
    focus(hit(e));surface.style.cursor=active<0?'default':'pointer';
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
  document.querySelectorAll('.highlights a').forEach(a=>{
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
  start=1;
  new ResizeObserver(measure).observe(figure);
  new IntersectionObserver(([r])=>{
    shown=r.isIntersecting;prev=0;wake();
  }).observe(figure);
  document.addEventListener('visibilitychange',wake);
  reduced.addEventListener('change',()=>{reset();wake()});
})();
