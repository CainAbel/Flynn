// Two projections of the same portfolio. SVG nodes stay calibrated to the data.
// Perspective moves the mesh behind them, leaving links at stable screen positions.
(() => {
 const root=document.querySelector('#skills');
 const panels=[...root.querySelectorAll('.optics')];
 const anchors=panels.map(p=>[...p.querySelectorAll('.layers a')]);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const {sin,cos,PI,abs,exp}=Math;
 const geom=anchors[0].map((a,i)=>{
   const r=Number(panels[0].dataset.scale)*Number(a.dataset.count), t=i*PI/3;
   return [sin(t)*r,-cos(t)*r];
 });
 let visible=true,canvas,ctx,kind=0,frame=0,last=0,focus=2,bounds;
 const pointer=[0,0],target=[0,0],weights=[0,0,1,0,0,0];
 function wake(){
   if(!frame&&visible&&!document.hidden&&!document.querySelector('dialog[open]'))frame=requestAnimationFrame(paint);
 }
 function setup(){
   kind=panels[0].hidden?1:0;
   const area=panels[kind];
   canvas=area.querySelector('canvas');
   bounds=area.getBoundingClientRect();
   const px=Math.min(2.4,devicePixelRatio || 1);
   const w=Math.ceil(bounds.width*px);
   if(!w)return;
   if(canvas.width!==w||canvas.height!==Math.round(.9*w)){
      canvas.width=w;canvas.height=Math.round(.9*w);
   }
   ctx=canvas.getContext('2d');
   if(!ctx)return;
   ctx.setTransform(w/600,0,0,canvas.height/540,0,0);
   focus=anchors[kind].findIndex(a=>a.classList.contains('selected'));
   weights.forEach((v,i)=>weights[i]=+(i===focus));
   last=0;wake();
 }
 function path(pairs,ink,weight=1,fill=null){
   ctx.beginPath();
   for(let j=0;j<pairs.length;j++)ctx.lineTo(pairs[j][0],pairs[j][1]);
   if(fill){ctx.fillStyle=fill;ctx.fill()}
   if(ink){ctx.lineWidth=weight;ctx.strokeStyle=ink;ctx.stroke()}
 }
 function glow(x,y,r,rgba){
   const g=ctx.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,rgba);g.addColorStop(1,'rgba(225,103,19,0)');
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
 }
 const samples=Array.from({length:192},(_,n)=>{
   const i=n>>5, f=(n%32)/32, a=geom[i],b=geom[(i+1)%6];
   const t=n*PI/96;
   return {x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,
     u:sin(t),v:-cos(t),t,i,f};
 });
 function radar(t){
   ctx.save();ctx.translate(300,270);
   const [dx,dy]=pointer;
   const s=geom[focus];
   glow(s[0]*.88,s[1]*.88,114,'#ff792f47');
   // A stack of contour lines joins the circular base to the measured hexagon.
   // The front slice has zero displacement. Deeper slices have increasing parallax.
   const layers=36;
   const column=Array.from({length:24},()=>[]);
   const luma=ctx.createLinearGradient(-158+dx*57,-117+dy*58,150+dx*45,157+dy*41);
   [[0,'#839cbf'],[.24,'#e5efff'],[.45,'#ad8668'],[.65,'#ff7430'],[.82,'#ffa45b'],[1,'#ffe3b6']].forEach(([a,c])=>luma.addColorStop(a,c));
   const wave=samples.map(({t:a,i,f})=>
     sin(a*3-t*.82)*.18+sin(a*5+t*.65)*.08+weights[i]*(1-f)+weights[(i+1)%6]*f);
   for(let j=layers;j>=0;j--){
     const h=j/layers, twist=(.28+.05*sin(t*.32))*sin(h*PI),c=cos(twist),sn=sin(twist);
     const r=1-.45*h, trace=[];
     const pressure=sin(h*PI);
     for(let n=0;n<192;n++){
        const {x,y,u,v,t:a}=samples[n];
        const bevel=pressure*(13+12*sin(5*a+6*h+t*.43)+wave[n]*34);
        const z=52*h+pressure*wave[n]*27;
        const X=(x*c-y*sn)*r+u*bevel+z*dx*.48;
        const Y=(y*c+x*sn)*r+v*bevel+z*(.79+dy*.4);
        const q=[X,Y];trace.push(q);
        if(n%8===0)column[n/8].push(q);
     }
     ctx.globalAlpha=.11+.57*(1-h)**2+(j%6===0?.14:0);
     path([...trace,trace[0]],luma,j%6===0?1.28:.83);
     if(j%3===0){
       ctx.globalAlpha=.82-h*.45;ctx.fillStyle=luma;
       for(let n=j%6;n<192;n+=4)ctx.fillRect(trace[n][0]-.8,trace[n][1]-.8,1.6,1.6);
     }
   }
   ctx.globalAlpha=.17;column.forEach(col=>path(col,luma,.9));
   ctx.globalAlpha=1;
   for(let i=0;i<6;i++){
      const [x,y]=geom[i], [x1,y1]=geom[(i+1)%6];
      const h=weights[i], n=+anchors[0][i].dataset.count;
      glow(x,y,12+h*23,'rgba(255,150,63,'+(.23+.49*h)+')');
      ctx.fillStyle=h>.5?'#ffd3ac':'#9fa6af';
      for(let k=0;k<n;k++){
        const u=k-(n-1)/2, a=i*PI/3+u*.033;
        ctx.fillRect(188*sin(a)-1,-188*cos(a)-1,h>.4?3:2,h>.4?3:2);
      }
      const f=(t*.18+.2*i)%1;
      ctx.fillStyle='#ffefe2';ctx.fillRect(x+(x1-x)*f-1.5,y+(y1-y)*f-1.5,3,3);
   }
   ctx.restore();
 }
 // Axonometric circuit boards. Each lit contact stands for one indexed case.
 function rack(t){
   const [dx,dy]=pointer;
   const v=(i)=>48+74*(i+.5);
   const origin=167;
   ctx.setLineDash([2,5]);
   for(const x of [46,164,286])path([[x,61],[x,481]],'#8994a254');
   ctx.setLineDash([]);
   for(let i=0;i<6;i++){
     const f=weights[i],y=v(i);
     const x=origin+dx*(i-2)*4.8+18*f;
     const phase=i*1.57;
     const lift=dy*.03+.29;
     const P=(a,b,h=0)=>[x+(a-b)*.935+dx*(a+b)*.064,y+(a+b)*lift-h+dy*(i-3)*3-6*f];
     const rect=(a,b,w,d,h)=>[P(a,b,h),P(a+w,b,h),P(a+w,b+d,h),P(a,b+d,h),P(a,b,h)];
     const sides=(a,b,w,d,z,h,face,edge)=>{
       const base=rect(a,b,w,d,z),cap=rect(a,b,w,d,z+h);
       for(const k of [1,2])path([base[k],base[k+1],cap[k+1],cap[k],base[k]],edge,.9,k===1?'#25282d':'#111315');
       path(cap,edge,1.1,face);
     };
     const active=f>.48;
     const edge=active?'#ffb074':'#727c89',trace=active?'#ff914a':'#566376';
     if(f>.01)glow(x,y+2,151,'rgba(231,111,38,'+(.23*f)+')');
     const near=P(70,-70,0);
     path([near,[331,y],[360,y]],active?'#ff9851':'#525962',1.1);
     ctx.fillStyle=edge;ctx.fillRect(327,y-2,4,4);
     sides(-74,-74,148,148,-8,8,active?'#40271c':'#1b2028',edge);
     for(let k=-64;k<=64;k+=8){
        const reach=22+((k+64)/8+i*3)%5*4;
        for(const sign of [-1,1]){
          path([P(k,sign*69),P(k,sign*reach),P(k*.56,sign*14)],trace,.72);
          path([P(sign*70,k),P(sign*57,k),P(sign*40,k*.58)],trace,.72);
        }
        path([P(74,k,-2),P(74,k,-6)],edge,1.3);
        path([P(k,74,-2),P(k,74,-6)],edge,1.3);
     }
     sides(-30,-25,60,50,0,10,active?'#8d4724':'#303b4b',edge);
     for(let j=0;j<3;j++)sides(-61+j*19,-53,12,13,0,5,'#191a1f',edge);
     for(let j=0;j<5;j++)path([P(-22,-17+j*7,11),P(19,-17+j*7,11)],trace,1.2);
     const n=Number(anchors[1][i].dataset.count);
     for(let k=0;k<n;k++){
        const a=9*(k-(n-1)/2);
        const p=P(a,57,2);
        ctx.fillStyle=active?'#ffd1a2':'#a7bbd1';
        ctx.fillRect(p[0]-2,p[1]-1,4,3);
     }
     if(active){
       const a=-54+108*((t*.38+phase)%1);
       const glint=P(a,74,-4);
       glow(...glint,20,'#ffaa4dcc');
       ctx.fillStyle='#ffc686';
       path([P(a,74,-4),P(a+12,74,-4)],'#ffecdf',2.2);
     }
   }
 }
 function paint(stamp){
   frame=0;
   if(!ctx||!visible||document.hidden||document.querySelector('dialog[open]'))return;
   const dt=stamp-last;
   const moving=pointer.some((v,j)=>abs(v-target[j])>.003)||weights.some((v,i)=>abs(v-+(i===focus))>.003);
   if(!motion.matches&&last&&dt<(moving?15:41)){wake();return}
   const mix=motion.matches||!last?1:1-exp(-dt/86);
   last=stamp;
   pointer.forEach((v,j)=>pointer[j]+=(target[j]-v)*mix);
   weights.forEach((v,i)=>weights[i]+=(+(i===focus)-v)*mix);
   ctx.clearRect(0,0,600,540);
   (kind?rack:radar)(motion.matches?0:stamp*.001);
   if(!motion.matches)wake();
 }
 root.addEventListener('axischange',e=>{focus=e.detail;wake()});
 root.addEventListener('modechange',setup);
 root.addEventListener('pointerenter',()=>{bounds=canvas.getBoundingClientRect()});
 root.addEventListener('pointermove',e=>{
    if(motion.matches||e.pointerType!=='mouse'||!bounds?.width)return;
    target[0]=Math.min(1,Math.max(-1,(e.clientX-bounds.left)*2/bounds.width-1));
    target[1]=Math.min(1,Math.max(-1,(e.clientY-bounds.top)*2/bounds.height-1));
    wake();
 });
 root.addEventListener('pointerleave',()=>{target.fill(0);wake()});
 motion.addEventListener('change',()=>{target.fill(0);setup()});
 new ResizeObserver(setup).observe(root);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(root);
 document.addEventListener('visibilitychange',wake);
 document.addEventListener('close',wake,true);
 window.addEventListener('pageshow',setup);
 setup();
})();
