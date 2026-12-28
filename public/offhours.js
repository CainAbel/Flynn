(() => {
  const root = document.querySelector('.offhours');
  if (!root) return;
  const tabs = [...root.querySelectorAll('.oh-tabs button')];
  const cards = [...root.querySelectorAll('.oh-print')];
  const panels = tabs.map(btn => document.getElementById(btn.getAttribute('aria-controls')));
  const names = panels.map(panel => panel.querySelector('h3').firstChild.textContent.trim());
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let selected = 0;
  function change(index,update=true) {
    const prev = selected;
    selected = (index + tabs.length) % tabs.length;
    tabs.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === selected));
      panels[i].hidden = i !== selected;
      cards[i].dataset.depth = String((i - selected + tabs.length) % tabs.length);
      cards[i].setAttribute('aria-label', i === selected
        ? names[i] + '，点击切换到' + names[(i+1)%tabs.length] : '查看' + names[i]);
    });
    if(update)history.replaceState(null,'','#channel-'+panels[selected].id.slice(3));
    if (!motion.matches && selected !== prev) {
      cards[selected].animate([{translate:'-10% -8%',rotate:'-4deg'},{translate:'0 0',rotate:'0deg'}],
        {duration:520,easing:'cubic-bezier(.22,.84,.3,1)'});
      panels[selected].animate([{opacity:.4,translate:'0 5px'},{opacity:1,translate:'none'}],
        {duration:260,easing:'ease-out'});
    }
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click', () => change(i));
    tab.addEventListener('keydown', e => {
      if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      change(i + (e.key === 'ArrowRight' ? 1 : -1));
      tabs[selected].focus();
    });
    cards[i].addEventListener('click', () => change(i === selected ? i+1 : i));
  });
  function restoreAccount(){
    const index=panels.findIndex(panel=>'#channel-'+panel.id.slice(3)===location.hash);
    if(index<0)return;
    change(index,false);
    requestAnimationFrame(()=>root.querySelector('#channel').scrollIntoView({block:'start',behavior:'instant'}));
  }
  addEventListener('hashchange',restoreAccount);
  restoreAccount();
  const stack = root.querySelector('.oh-stack');
  let start;
  stack.addEventListener('touchstart', e => {start=e.touches[0]}, {passive:true});
  stack.addEventListener('touchend', e => {
    if (!start) return;
    const end=e.changedTouches[0], dx=end.clientX-start.clientX, dy=end.clientY-start.clientY;
    start=null;
    if (Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.5) {
      if (e.cancelable) e.preventDefault();
      change(selected+(dx<0?1:-1));
    }
  }, {passive:false});
  const status=root.querySelector('.oh-status span');
  root.querySelectorAll('.angle button').forEach((button,i) => {
    button.addEventListener('click', () => {status.textContent='0'+(i+1)+' / 03'});
  });
})();
