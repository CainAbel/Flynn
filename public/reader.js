// One navigation model for every URL. Share what the reader is viewing.
(() => {
  const {url,view}=document.body.dataset;
  const home=view==='studio';
  const cv=document.body.classList.contains('cvpage');
  const bar=document.querySelector('.reader');
  const share=bar.querySelector('.link-here');
  const feedback=bar.querySelector('.copy-feedback');
  const crumb=bar.querySelector('.place span');
  const library=document.querySelector('#library');
  const toggle=bar.querySelector('.library-switch');
  const sections=[...document.querySelectorAll('main section[id],main article[id],#skills,#walkthrough,#supervision,#union')];
  const small=matchMedia('(max-width:760px)');
  const chapters=[...library.querySelectorAll('.library-chapter')];
  const context={skills:'能力地图',industries:'业务领域',projects:'代表项目',films:'短片放映室',notes:'决策手记',channel:'个人账号',minip:'minip',about:'职业经历'};
  function locationKey(){
    if(home&&scrollY<32&&!['#skills','#industries'].includes(location.hash))return '';
    const line=Math.min(240,innerHeight*.38);
    const visible=sections.filter(el=>{
      if(el.classList.contains('work-item')&&!el.querySelector('details[open]'))return false;
      const box=el.getBoundingClientRect();
      return box.height && box.top<=line && box.bottom>50;
    });
    const wanted=location.hash.slice(1).replace(/^channel-.+$/,'channel');
    // At the end of a short page, the selected section may not reach the reading line.
    if(['walkthrough','supervision','union'].includes(wanted)){
      const rect=document.getElementById(wanted)?.getBoundingClientRect();
      if(rect && rect.top<innerHeight-25 && rect.bottom>64)return wanted;
    }
    // The creator stack and minip sit side by side on a wide screen.
    const current=visible.find(el=>el.id===wanted&&['channel','minip'].includes(wanted))||visible.at(-1);
    if(view==='product'){
      const metrics=document.querySelector('#metrics').getBoundingClientRect();
      if(metrics.top<innerHeight*.52 && metrics.bottom>100)
        return document.querySelector('[data-slice][aria-pressed=true]')?.dataset.slice||'metrics';
      if(current?.id==='projects'){
        const selected=document.querySelector('.case button[aria-expanded=true]');
        if(selected)return selected.id;
      }
      if(!current && (scrollY>100 || location.hash.startsWith('#module-') || location.hash==='#agent'))
        return location.hash==='#agent'?'agent':document.querySelector('.module-picks [aria-current]')?.hash.slice(1);
    }
    if(!current)return '';
    if(home && current.id==='skills' && document.querySelector('.mode a[href="#industries"][aria-current]'))return 'industries';
    if(home && current.id==='channel')return 'channel-'+document.querySelector('.oh-tabs [aria-pressed=true]').getAttribute('aria-controls').slice(3);
    if(home && current.id==='notes')return current.querySelector('article:not([hidden])').id;
    return current.id;
  }
  let timer;
  share.onclick=async()=>{
    const key=locationKey();
    const link=url+(key?'#'+key:'');
    try{
      await navigator.clipboard.writeText(link);
      feedback.hidden=false;
      clearTimeout(timer);
      timer=setTimeout(()=>feedback.hidden=true,1650);
    }catch{window.prompt('复制链接',link)}
  };
  let raf=0;
  function update(){
    raf=0;
    if(!home)return;
    const key=locationKey();
    const label=key.startsWith('work-')?'产品项目':key.startsWith('file-')?'决策手记':key.startsWith('channel-')?'个人账号':context[key]||'左逸飞';
    if(crumb.textContent!==label)crumb.textContent=label;
    bar.style.setProperty('--read',Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(update)}
  ['scroll','hashchange','resize','pageshow'].forEach(t=>addEventListener(t,schedule,{passive:true}));
  document.addEventListener('click',schedule);
  update();
  function setGroup(active){
    chapters.forEach(ch=>{
      const btn=ch.querySelector('button');
      const open=!small.matches||ch===active;
      btn.setAttribute('aria-expanded',String(open));
      btn.disabled=!small.matches;
      ch.querySelector('.library-list').hidden=!open;
    });
  }
  function position(){
    const k=locationKey();
    const name=cv?'career':view==='video'?'creative':!home?'project':
      k==='about'?'career':k==='films'||k.startsWith('channel')?'creative':k==='skills'||k==='industries'?'ability':'project';
    const node=chapters.find(ch=>ch.dataset.section===name);
    setGroup(node);
    const target=location.pathname+(k?'#'+k:'');
    for(const link of library.querySelectorAll('a')){
      if(link.pathname+link.hash===target)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    library.querySelector('nav').scrollTop=0;
  }
  for(const chapter of chapters){
    chapter.querySelector('button').onclick=()=>{
      const opening=chapter.querySelector('.library-list').hidden;
      setGroup(opening?chapter:null);
      if(!opening)return;
      const scroll=library.querySelector('nav');
      const top=Math.max(0,scroll.scrollTop+chapter.getBoundingClientRect().top-scroll.getBoundingClientRect().top);
      scroll.scrollTop=top;
    };
  }
  toggle.onclick=()=>{
    position();
    library.showModal();
    toggle.setAttribute('aria-expanded','true');
    if(typeof sync==='function')sync();
  };
  toggle.disabled=false;
  share.disabled=false;
  small.addEventListener('change',()=>{if(library.open)position()});
  library.querySelector('.library-top button').onclick=()=>library.close();
  library.addEventListener('click',e=>{
    if(e.target===library||e.target.closest('a'))library.close();
  },true);
  library.addEventListener('close',()=>{
    toggle.setAttribute('aria-expanded','false');
    if(typeof sync==='function')sync();
  });
  window.addEventListener('popstate',()=>{if(library.open)library.close()});
})();
