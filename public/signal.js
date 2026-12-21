/* A procedural routing diagram. Bundles split for Team, converge for Inbox and
   pulse in discrete intervals for metering. All signals are abstract. */
(() => {
  const canvas=document.querySelector('#signals');
  const ctx=canvas?.getContext('2d',{alpha:true});
  if (!ctx) return;
  const intro=canvas.parentNode, motion=matchMedia('(prefers-reduced-motion:reduce)');
  const stop=document.querySelector('#freeze'), hero=intro.querySelector('.hero');
  const casefile=hero.querySelector('.casefile'), links=hero.querySelector('.module-picks');
  const scene=()=>casefile?.querySelector('article:not([hidden])')?.id.slice(5) ||
    links?.querySelector('[aria-current]')?.hash.slice(8) || document.body.dataset.view;
  // spread, twist, phase, two accent hues
  const shapes={
    team:[1,1.1,.1,225,172],build:[1,1.1,.1,225,172],agent:[.12,2.2,1.5,235,185],
    inbox:[.45,1.6,3,214,148],billing:[.04,3.1,3.8,262,207],
    automation:[.74,2.5,2.6,230,166],video:[.28,1.9,2.8,260,193],gov:[.26,.7,4,216,180]
  };
  let target=shapes[scene()]||shapes.agent, state=target.slice();
  let w,h,dpr,paused=false,visible=true,raf=0,last=0,time=0,kick=0;
  let mx=0,my=0,tx=0,ty=0;
  const {sin,cos,PI}=Math;
  function render(){
    const small=w<765, strands=small?39:69, steps=small?64:104;
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    const [spread,twist,phase,hue,tint]=state;
    const swirl=time*.52;
    // Bundles cross the gap between the name and the work samples.
    const px=new Float32Array(steps+1),py=new Float32Array(steps+1);
    for(let i=0;i<=steps;i++){
      const u=i/steps;
      px[i]=w*(u*1.12-.06)+mx*(small?10:52)*sin(u*PI);
      const bend=sin(PI*2.8*u+swirl*.42+phase*.35);
      py[i]=h*(small?.3:.57)-h*(small?.165:.43)*Math.tanh((u-(small?.78:.462))*(small?10:13))
        +h*(.065*bend+my*.095+.05*cos(swirl+u*8));
    }
    for(let i=0;i<strands;i++){
      const group=i%3-1,o=(Math.floor(i/3)/(strands/3-1)-.5)*2;
      const pts=[];
      const seed=group*.85+o*.64;
      const alpha=(.37+.33*(o*.5+.5))*(i%4===0?1:.75);
      for(let j=0;j<=steps;j++){
        const u=j/steps, angle=u*PI*2*twist+swirl+phase+seed*.6;
        const split=group*spread*(.34+.6*sin(PI*u)**2);
        const delta=(o*.89+group*.23)*cos(angle*.76)+.66*sin(angle*.93)+split;
        pts.push([px[j]+(small?19:43)*(delta*sin(angle*.57)+sin(angle)*.54),
          py[j]+h*(small?.068:.128)*delta+kick*22*sin(u*9-3*time+seed)]);
      }
      const color=(i%3===0?tint:hue)+o*7;
      ctx.lineWidth=(small?.63:.88)*(i%7===1?1.6:1);
      ctx.strokeStyle='hsla('+color+',96%,'+(52+9*o)+'%,'+alpha+')';
      ctx.beginPath();ctx.moveTo(...pts[0]);
      for(let j=1;j<=steps;j++)ctx.lineTo(...pts[j]);
      ctx.stroke();
      const q=((time*(.058+(i%4)*.009)+i*.381966)%1)*steps;
      const j=Math.floor(q),m=q-j;
      const x=pts[j][0]*(1-m)+pts[j+1][0]*m,y=pts[j][1]*(1-m)+pts[j+1][1]*m;
      ctx.fillStyle='hsla('+color+',100%,82%,.93)';
      ctx.beginPath();ctx.arc(x,y,1+(i%5)*.29,0,2*PI);ctx.fill();
      ctx.strokeStyle='hsla('+color+',100%,68%,.51)';
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...pts[Math.max(0,j-1)]);ctx.stroke();
    }
  }
  function frame(now){
    raf=0;
    if(paused || motion.matches || document.hidden || !visible)return;
    if(now-last>=1000/30-1){
      const dt=Math.min(55,now-last)/1000;
      last=now;time+=dt*(1+kick*3);
      kick*=.91; mx+=(tx-mx)*.075;my+=(ty-my)*.075;
      state=state.map((n,i)=>n+(target[i]-n)*.125);
      render();
    }
    raf=requestAnimationFrame(frame);
  }
  function sync(){
    cancelAnimationFrame(raf);raf=0;
    stop.hidden=motion.matches;
    if(motion.matches){state=target.slice();mx=my=kick=0;render();return}
    if(!paused && visible && !document.hidden)raf=requestAnimationFrame(frame);
  }
  function resize(){
    w=intro.clientWidth;
    h=w<765 ? Math.max(435,hero.querySelector('.lead').offsetHeight+hero.offsetTop+40):intro.clientHeight;
    dpr=Math.min(devicePixelRatio,1.6);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);render();
  }
  function update(){
    target=shapes[scene()]||shapes.agent;
    if(!paused && !motion.matches)kick=1;
    if(motion.matches)sync();
  }
  intro.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    tx=2*e.clientX/w-1;ty=2*(e.clientY-intro.getBoundingClientRect().top)/h-1;
  },{passive:true});
  intro.addEventListener('pointerleave',()=>{tx=ty=0});
  intro.addEventListener('click',e=>{if(e.target.closest('button,a')&&!paused)kick=.9;});
  document.addEventListener('scenechange',update);
  if(links)new MutationObserver(update).observe(links,{attributes:true,subtree:true,attributeFilter:['aria-current']});
  stop.onclick=()=>{
    paused=!paused;
    stop.querySelector('path').setAttribute('d',paused?'M6 4L15 10L6 16Z':'M7 5v10M13 5v10');
    stop.querySelector('span').textContent=paused?'恢复动画':'暂停动画';
    stop.setAttribute('aria-label',paused?'恢复背景动画':'暂停背景动画');
    sync();
  };
  motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  new ResizeObserver(resize).observe(intro);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
  resize();sync();
})();
