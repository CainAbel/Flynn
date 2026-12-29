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
  const sections=[...document.querySelectorAll('main section[id],main article[id],#skills,#walkthrough,#supervision,#union,#membership')];
  const small=matchMedia('(max-width:760px)');
  const chapters=[...library.querySelectorAll('.library-chapter')];
  const context={path:'我的八年',letters:'产品随笔',skills:'通用能力',industries:'业务领域',projects:'代表项目',films:'短片放映室',notes:'交互演示',channel:'个人账号',minip:'minip',about:'职业经历'};
  function locationKey(){
    if(view==='writing')return document.querySelector('.essay:not([hidden])')?.id||'';
    if(document.body.classList.contains('trail')){
      if(scrollY<32 && !location.hash)return '';
      // A final expanded case can stop below the reading line on a tall tablet.
      const selected=document.getElementById(location.hash.slice(1));
      const box=selected?.getBoundingClientRect();
      if(selected?.matches('.trail-case') && selected.querySelector('details[open]') &&
         box.top<innerHeight-50 && box.bottom>70)return selected.id;
    }
    if(home && document.documentElement.dataset.shelf){
      const wanted=location.hash.slice(1),section=document.documentElement.dataset.shelf;
      if(section==='channel')return 'channel-'+document.querySelector('.oh-tabs [aria-pressed=true]').getAttribute('aria-controls').slice(3);
      if(section==='path')return document.getElementById('about').hidden?'path':'about';
      if(section==='projects'){
        if(/^(file-|notes$|letters$)/.test(wanted))return document.querySelector('#notes article:not([hidden])')?.id||'notes';
        return wanted.startsWith('work-')?wanted:'projects';
      }
      return section;
    }
    if(home && scrollY>32 && scrollY+innerHeight>=document.documentElement.scrollHeight-2 && document.getElementById('industries').getBoundingClientRect().top<innerHeight*.72)return 'industries';
    if(home&&scrollY<32&&!['#skills','#industries'].includes(location.hash))return '';
    const line=Math.min(240,innerHeight*.38);
    const visible=sections.filter(el=>{
      if(el.classList.contains('work-item')&&!el.querySelector('details[open]'))return false;
      const box=el.getBoundingClientRect();
      return box.height && box.top<=line && box.bottom>50;
    });
    const wanted=location.hash.slice(1).replace(/^channel-.+$/,'channel');
    if(view==='gov' && /^member-result-[1-4]$/.test(wanted)){
      const box=document.getElementById('membership')?.getBoundingClientRect();
      if(box && box.top<innerHeight-25 && box.bottom>64)return wanted;
    }
    // At the end of a short page, the selected section may not reach the reading line.
    if(['walkthrough','supervision','union','membership','tradeoff'].includes(wanted)){
      const rect=document.getElementById(wanted)?.getBoundingClientRect();
      if(rect && rect.top<innerHeight-25 && rect.bottom>64)return wanted;
    }
    // The creator stack and minip sit side by side on a wide screen.
    const current=visible.find(el=>el.id===wanted&&['channel','minip'].includes(wanted))||visible.at(-1);
    if(view==='product'){
      const rules=document.querySelector('#new-rules[open]')?.getBoundingClientRect();
      if(rules?.height && rules.top<innerHeight*.85 && rules.bottom>80)return 'new-rules';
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
    if(cv && wanted.startsWith('result-')){
      const section=document.getElementById(wanted);
      const area=section?.getBoundingClientRect();
      if(area?.height && area.top<line && area.bottom>line)return wanted;
    }
    if(home && current.id==='channel')return 'channel-'+document.querySelector('.oh-tabs [aria-pressed=true]').getAttribute('aria-controls').slice(3);
    if(home && current.id==='notes')return current.querySelector('article:not([hidden])')?.id||'notes';
    return current.id;
  }
  // The share URL contains only public case identifiers and selected, predefined views.
  window.portfolioLink=(key)=>{
    const dest=new URL(url);
    if(key)dest.hash=key;
    if(view==='product')window.decorateStudyLink?.(dest,key);
    if(key==='tradeoff' && document.querySelector('#tradeoff [data-baseline="handoff"][aria-pressed=true]'))dest.searchParams.set('baseline','handoff');
    if(view==='writing' && key && document.getElementById(key)?.querySelector('.basis button:last-child[aria-pressed="true"]'))dest.searchParams.set('detail',key);
    if(!home)return dest.href;
    const local=document.getElementById(key);
    if(key.startsWith('work-')){
      const panel=document.querySelector('#project-sheet[open]');
      const article=panel && location.hash==='#'+key ? panel : local;
      if(article?.querySelector('.trace [aria-checked="true"]'))dest.searchParams.set('compare',key.slice(5));
    }
    if(key.startsWith('skill-')){
      const chart=local?.querySelector('[data-chart][aria-pressed="true"]')?.dataset.chart;
      if(Number(chart)>0)dest.searchParams.set('chart',key.slice(6)+'-'+chart);
    }
    if(key==='minip')window.decorateMini?.(dest);
    if(key==='path')window.decoratePath?.(dest);
    return dest.href;
  };
  let timer;
  share.onclick=async()=>{
    const key=locationKey();
    const link=window.portfolioLink(key);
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
    const label=key.startsWith('work-')?'产品项目':key.startsWith('file-')?'交互演示':key.startsWith('channel-')?'个人账号':context[key]||'左逸飞';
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
    const name=cv||view==='journey'?'career':['video','creator'].includes(view)?'creative':!home?'project':
      (k==='about'||k==='path')?'career':k==='films'||k.startsWith('channel')?'creative':k==='skills'||k==='industries'?'ability':'project';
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
