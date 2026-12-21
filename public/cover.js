(() => {
  const tabs = [...document.querySelectorAll('.file-tabs button')];
  if(!tabs.length) return;
  // Preserve links shared before the home page and product demos were separated.
  function route(){
    if(/^#(?:module-(agent|inbox|billing|team|automation)|agent)$/.test(location.hash)){
      location.replace('./product/'+location.hash);
      return;
    }
    const index=tabs.findIndex(el=>location.hash==='#'+el.getAttribute('aria-controls'));
    if(index>=0 || !location.hash) show(Math.max(index,0));
  }
  function show(index) {
    tabs.forEach((btn,n)=>{
      const panel=document.getElementById(btn.getAttribute('aria-controls'));
      panel.hidden=n!==index;
      btn.setAttribute('aria-pressed',String(n===index));
      if(!panel.hidden&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
        panel.animate([{opacity:.7,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:210});
    });
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>{
      show(i);
      history.replaceState(null,'','#'+tab.getAttribute('aria-controls'));
    };
    tab.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next=tabs[(i+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length];
      next.focus();next.click();
    };
  });
  addEventListener('hashchange',route);
  route();
})();
