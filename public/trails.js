(() => {
  const cover=document.querySelector('.plate');
  const copy=document.querySelector('.copy-route');
  const articles=[...document.querySelectorAll('.trail-case')];
  let timer;
  copy.onclick=async()=>{
    const url=document.body.dataset.url;
    try {
      await navigator.clipboard.writeText(url);
      clearTimeout(timer);
      copy.textContent='已复制本组链接';
      timer=setTimeout(()=>copy.textContent='复制本组链接',1700);
    } catch {window.prompt('复制本组链接',url)}
  };
  function lift(i){
    cover.style.setProperty('--shift', (i+1)*17+'deg');
    cover.querySelectorAll('.phase').forEach((el,n)=>el.setAttribute('aria-hidden',String(n!==i)));
  }
  for(const [i,article] of articles.entries()){
    const detail=article.querySelector('details');
    const toggle=article.querySelector('button');
    detail.id='brief-'+i;
    toggle.setAttribute('aria-controls',detail.id);
    article.onpointerenter=()=>lift(i);
    article.onfocusin=()=>lift(i);
    function reflect(){
      toggle.textContent=detail.open?'收起这篇':'看判断与依据';
      toggle.setAttribute('aria-expanded',String(detail.open));
    }
    detail.addEventListener('toggle',reflect);
    function open(next){
      if(next)lift(i);
      detail.open=next;
      reflect();
      const pos=article.getBoundingClientRect();
      if(next || pos.top<60 || pos.bottom>innerHeight)
        article.scrollIntoView({block:'start',behavior:'instant'});
      history.replaceState(null,'',next?'#'+article.id:location.pathname);
      if(!next)detail.querySelector('summary').focus({preventScroll:true});
    }
    toggle.onclick=()=>open(!detail.open);
    detail.querySelector('summary').onclick=e=>{e.preventDefault();open(!detail.open)};
    detail.onkeydown=e=>{if(e.key==='Escape'&&detail.open)open(false)};
  }
  function locate(){
    const n=articles.findIndex(el=>'#'+el.id===location.hash);
    if(n<0)return;
    const current=articles[n];
    current.querySelector('details').open=true;
    lift(n);
    requestAnimationFrame(()=>current.scrollIntoView({block:'start',behavior:'instant'}));
  }
  addEventListener('hashchange',locate);
  locate();
})();
