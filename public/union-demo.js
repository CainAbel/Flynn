(() => {
  const root = document.querySelector('.union-demo');
  if (!root) return;
  const group = root.querySelector('.union-list');
  const options = [...group.querySelectorAll('button')];
  const panels = options.map(b => document.getElementById(b.getAttribute('aria-controls')));
  const select = index => {
    options.forEach((b,i) => {
      b.setAttribute('aria-pressed', String(i === index));
      panels[i].hidden = i !== index;
    });
  };
  // Keep the selector and the receipt together when the original #union
  // fragment is still being positioned on a small screen.
  function reveal() {
    const rect = root.getBoundingClientRect();
    if (rect.height + 78 <= innerHeight && (rect.bottom > innerHeight || rect.top < 56)) {
      root.scrollIntoView({block:'center', behavior:'instant'});
    }
  }
  function choose(index) {
    select(index);
    history.replaceState(history.state,'',location.pathname+'#'+panels[index].id);
    reveal();
    requestAnimationFrame(reveal);
  }
  function restore(){
    const index=panels.findIndex(panel=>'#'+panel.id===location.hash);
    if(index>=0){
      select(index);
      requestAnimationFrame(()=>root.scrollIntoView({block:'center',behavior:'instant'}));
    }else if(location.hash==='#membership') select(0);
  }
  addEventListener('hashchange',restore);
  options.forEach((b,i) => {
    b.addEventListener('click', () => choose(i));
    b.addEventListener('keydown', e => {
      if(e.ctrlKey || e.altKey || e.metaKey) return;
      const n = options.length;
      const next = {
        ArrowRight: (i+1)%n, ArrowLeft: (i+n-1)%n,
        ArrowDown: (i+2)%n, ArrowUp: (i+n-2)%n,
        Home: 0, End: n-1
      }[e.key];
      if(typeof next !== 'number') return;
      e.preventDefault();
      options[next].focus();
      choose(next);
    });
  });
  select(0);
  group.hidden = false;
  restore();
})();
