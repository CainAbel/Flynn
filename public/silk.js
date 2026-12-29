// Draw one continuous family of filaments, then bend it into the three work icons.
// No images, tracking or continuous animation when the composition is at rest.
(() => {
  const time=document.getElementById('local-time');
  const clock=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function tick(){time.textContent=clock.format(new Date())}
  tick();
  setInterval(tick,30000);
  const button=document.querySelector('.silk');
  const canvas=button.querySelector('canvas'), g=canvas.getContext('2d');
  if(!g)return;
  const links=[...document.querySelectorAll('[data-form]')];
  const calm=matchMedia('(prefers-reduced-motion:reduce)');
  const {PI,sin,cos,pow,min,max,abs,exp}=Math;
  const tau=PI*2, smooth=x=>x*x*(3-2*x);
  const layers=120, steps=216;
  const sample=(p,x,y)=>{p.push(x,y)};
  // All forms use the same vertex order and winding. The folds can come apart
  // midway through a gesture without requiring a separate transition image.
  function lattice(section) {
    const coords=[];
    for(let j=0;j<layers;j++){
      const u=j/(layers-1),v=u-.5,band=j%3-1;
      const p=[];
      for(let k=0;k<=steps;k++){
        const a=tau*k/steps-PI/2;
        if(!section){
          const b=6*a+3.4*v+.3;
          const r=128+33*cos(b)+84*v+9*sin(a*3-1.2);
          const angle=a+.15*sin(b+1.3)+v*.21+.23*cos(a*2+u*1.6);
          const x=r*cos(angle),y=r*sin(angle);
          sample(p,x+.10*y,y*.96-7*sin(3*a+u*4));
        }else if(section===1){
          const corner=1/(pow(abs(cos(a)),2.6)+pow(abs(sin(a)),2.6))**(1/2.6);
          const t=(1-abs(a-2.25)/.32);
          const tail=max(0,t)**1.38;
          const r=corner*(1+.23*v*(1+.8*cos(a*3+v*3)));
          sample(p,155*r*cos(a)-27*tail,127*r*sin(a)+52*tail-9+8*sin(a*2+u));
        }else if(section===2){
          const c=cos(a),s=sin(a);
          const r=1/(abs(c)+abs(s)+.035);
          const bend=14*v*cos(a*2+u*1.3);
          sample(p,c*r*(184+46*v),s*r*(84+v*29)+band*64+bend);
        }else{
          const c=cos(a),s=sin(a);
          const tilt=.07*v;
          const edge=pow(pow(1-c,10)+pow(1-cos(a+tau/3),10)+pow(1-cos(a-tau/3),10),.1)-1;
          const r=103*(1+.32*v+.07*sin(a*3+v*2))/edge;
          sample(p,r*(c+tilt*s)-33,r*(s-tilt*c));
        }
      }
      coords.push(new Float32Array(p));
    }
    return coords;
  }
  const shapes=[0,1,2,3].map(lattice);
  const swatches=[
    ['#ffae7f','#ffdeba','#bcacfb','#8eaeff','#99efff'],
    ['#7a75ff','#aea2ff','#64cefd','#a0f6ed','#e6ffff'],
    ['#9481fb','#ad8fff','#edb7fc','#f5ccfa','#78c7ff'],
    ['#ff7456','#ff9268','#ffbd80','#ffddbc','#fdf9e0']
  ];
  let layersInk=[];
  let x=0,y=0,tx=0,ty=0,spin=0,rot=0;
  let frame=0,last=0,mode=0,start=0,visible=false;
  if(!calm.matches){spin=-.34;tx=0;x=.72;y=-.72}
  const current=shapes[0].map(p=>p.slice()),from=shapes[0].map(p=>p.slice());
  function size(){
    const w=canvas.clientWidth;
    if(!w)return;
    const side=Math.round(w*min(2.5,max(devicePixelRatio,1.55)));
    canvas.width=canvas.height=side;
    const scale=side/500;
    g.setTransform(scale,0,0,scale,side/2,side/2);
    layersInk=swatches.map(stops=>{
      const grad=g.createLinearGradient(-130,150,118,-136);
      stops.forEach((stop,k)=>grad.addColorStop(k/4,stop));
      return grad;
    });
    request();
  }
  function draw(now){
    frame=0;
    if(!visible||document.hidden)return;
    const dt=min(60,now-last||16); last=now;
    const ease=calm.matches?1:1-exp(-dt/155);
    x+=(tx-x)*ease; y+=(ty-y)*ease; spin+=(rot-spin)*ease;
    const progress=start&&!calm.matches?min(1,(now-start)/670):1;
    const change=smooth(max(0,progress));
    const drift=sin(change*PI);
    g.clearRect(-250,-250,500,500);
    g.save();
    g.rotate(spin);
    g.transform(1-.033*abs(x),y*.105,-x*.07,1-.046*abs(y),x*5,y*6);
    g.globalCompositeOperation='lighter';
    g.strokeStyle=layersInk[mode];
    g.lineJoin='round';
    for(let j=0;j<layers;j++){
      const u=j/(layers-1),v=u-.5,p=current[j],end=shapes[mode][j],a=from[j];
      const ridge=.52+.30*cos(tau*3*u)+.18*cos(tau*11*u);
      const w=change+.135*drift*v;
      const curl=drift*58*v, stretch=1+v*(x*.16-y*.10);
      g.lineWidth=j%17===0?.96:.62;
      g.globalAlpha=(j%17===0?.62:.09+.25*ridge*ridge+.064*sin(j*4)**2)*(1-.5*drift);
      g.beginPath();
      for(let i=0;i<p.length;i+=2){
        const xx=a[i]+(end[i]-a[i])*w,yy=a[i+1]+(end[i+1]-a[i+1])*w;
        p[i]=xx-yy*curl/130; p[i+1]=yy+xx*curl/130;
        g.lineTo(p[i]*stretch+y*v*10,p[i+1]/stretch+x*v*18);
      }
      g.stroke();
    }
    // Tiny points of light stay attached to fibres as they shift.
    g.fillStyle=layersInk[mode];g.globalAlpha=.68;
    for(let j=0;j<layers;j+=2){
      const p=current[j],v=j/(layers-1)-.5,stretch=1+v*(x*.16-y*.10);
      for(let n=1;n<14;n++){
        const idx=(j*41+n*37)%steps*2;
        const r=n%7===0?1.62:.78;
        g.fillRect(p[idx]*stretch+y*v*10,p[idx+1]/stretch+x*v*18,r,r);
      }
    }
    g.restore();
    if(progress>=1)start=0;
    if(start||abs(tx-x)+abs(ty-y)+abs(spin-rot)>.002)request();
  }
  function request(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
  function show(i){
    if(i===mode)return;
    current.forEach((p,j)=>from[j].set(p));
    start=performance.now();mode=i;
    links.forEach((a,j)=>a.classList.toggle('preview',j===mode-1));
    const name=i?links[i-1].querySelector('strong').textContent:'Flynn';
    button.setAttribute('aria-label',name+' 图形，轻触切换');
    request();
  }
  links.forEach((link,i)=>{
    link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(i+1)});
    link.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(0)});
    link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))show(i+1)});
    link.addEventListener('blur',()=>show(0));
  });
  button.addEventListener('click',()=>show((mode+1)%4));
  button.addEventListener('pointermove',e=>{
    if(calm.matches)return;
    const box=button.getBoundingClientRect();
    tx=(e.clientX-box.left)/box.width*2-1;
    ty=(e.clientY-box.top)/box.height*2-1;
    rot=tx*.18+ty*.04;request();
  });
  function rest(){tx=ty=rot=0;request()}
  button.addEventListener('pointerleave',rest);
  button.addEventListener('pointercancel',rest);
  calm.addEventListener('change',rest);
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(canvas);
  document.addEventListener('visibilitychange',request);
  button.disabled=false;
  size();
})();
