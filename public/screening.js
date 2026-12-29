(() => {
  const section = document.querySelector('.screening');
  if (!section) return;
  const get = selector => section.querySelector(selector);
  const frame = get('#screen');
  const films = [...frame.querySelectorAll('video')];
  const strip = get('.strip');
  const picks = [...strip.querySelectorAll('button')];
  const jump = get('.jump-cut');
  const motion = matchMedia('(prefers-reduced-motion:reduce)');
  const share = get('.share-cut');
  const moment = get('.see-shot');
  let current = -1, reset, pending;
  function cancelSeek(){
    pending?.abort();
    pending=null;
  }
  function playMoment(){
    const v=films[current];
    const at=Number(moment.dataset.at);
    cancelSeek();
    if(v.readyState>=1)v.currentTime=at;
    else{
      pending=new AbortController();
      v.addEventListener('loadedmetadata',()=>{if(films[current]===v)v.currentTime=at},
        {once:true,signal:pending.signal});
    }
    const box=frame.getBoundingClientRect();
    if(box.top<55||box.bottom>innerHeight)frame.scrollIntoView({block:'center',behavior:'instant'});
    if(v.paused)get('#status').click();
  }
  moment.onclick=playMoment;
  get('.show-example').onclick=()=>{
    select(films.findIndex(v=>v.dataset.key==='key'));
    playMoment();
  };
  function render() {
    const index = films.findIndex(f => !f.hidden);
    if (index < 0 || index === current) return;
    cancelSeek();
    const initial = current < 0;
    current = index;
    const pick = picks[index], v = films[index];
    const data = get('button[data-film="' + v.dataset.key + '"]').dataset;
    picks.forEach((node, i) => node.setAttribute('aria-pressed', String(i === index)));
    get('.cut-info h3').textContent = v.dataset.title;
    get('.take span').textContent = data.genre;
    get('.take span:nth-child(2)').textContent = pick.dataset.lang;
    get('.cut-info p').textContent = data.info;
    moment.dataset.at=data.second;
    const t=Number(data.second);
    moment.querySelector('time').textContent=[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':');
    moment.disabled=false;
    share.textContent = '复制本片链接';
    if (initial) return;
    const y = pick.offsetTop, x = pick.offsetLeft;
    if (y < strip.scrollTop || y + pick.offsetHeight > strip.scrollTop + strip.clientHeight ||
        x < strip.scrollLeft || x + pick.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({
        top: y + (pick.offsetHeight - strip.clientHeight)/2,
        left: x + (pick.offsetWidth - strip.clientWidth)/2,
        behavior: motion.matches ? 'instant' : 'smooth'
      });
    }
    if (!motion.matches) get('.cut-info').animate(
      [{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],
      {duration:210,easing:'ease-out'}
    );
  }
  function select(i) {
    if (i !== current) {
      jump.dataset.switch = String(i - current);
      jump.click();
      jump.dataset.switch = '0';
      render();
    }
    const v = films[i];
    if (v.paused && !v.error) get('#status').click();
  }
  picks.forEach((button,i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      const offset = {ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[event.key];
      if (!offset) return;
      event.preventDefault();
      const next = (i+offset+picks.length)%picks.length;
      picks[next].focus({preventScroll:true});
      select(next);
    });
  });
  get('#channelName').classList.add('watch-cut');
  share.onclick = async () => {
    const link = new URL('video/#film-' + films[current].dataset.key,
      new URL(document.body.dataset.base, document.body.dataset.url)).href;
    try {
      await navigator.clipboard.writeText(link);
      share.textContent = '已复制';
      clearTimeout(reset);
      reset = setTimeout(() => { share.textContent = '复制本片链接'; }, 1600);
    } catch { window.prompt('复制本片链接', link); }
  };
  const observer = new MutationObserver(render);
  for (const film of films) observer.observe(film, {attributes:true,attributeFilter:['hidden']});
  render();
  // A poster can arrive before the deferred player on a cold mobile connection.
  picks.forEach(button => {button.disabled = false});
})();
