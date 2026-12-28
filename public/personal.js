// The drawn bylines respond like stretched strings. No background animation.
(() => {
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  for(const link of document.querySelectorAll('.file-tabs button')){
    const drawing=link.querySelector('.weave'),lines=[...drawing.children];
    let position=0,target=0,raf=0;
    function frame(){
      raf=0;
      position=calm.matches?0:position+(target-position)*.18;
      if(Math.abs(position-target)<.003)position=target;
      lines.forEach((line,i)=>{
        const t=i/(lines.length-1);
        const r=position*Math.sin(t*Math.PI*1.3-1)*27;
        if(position)line.setAttribute('transform','rotate('+r+' 33 25)');
        else line.removeAttribute('transform');
      });
      if(position!==target&&!calm.matches)play();
    }
    function play(){if(!raf)raf=requestAnimationFrame(frame)}
    function rest(){target=0;play()}
    link.addEventListener('pointermove',e=>{
      if(calm.matches||e.pointerType!=='mouse')return;
      const r=link.getBoundingClientRect();
      target=(e.clientX-r.left)/r.width*2-1;
      play();
    });
    link.addEventListener('pointerleave',rest);
    calm.addEventListener('change',rest);
  }
})();
