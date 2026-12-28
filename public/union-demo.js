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
  function choose(index) {
    select(index);
    const rect = root.getBoundingClientRect();
    // Only reveal the result when the whole example fits below the fixed header.
    if (rect.bottom > innerHeight && rect.height + 90 <= innerHeight) {
      root.scrollIntoView({block:'nearest', behavior:'instant'});
    }
  }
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
})();
