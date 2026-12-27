(() => {
  const all = [...document.querySelectorAll('.record-detail')];
  const toggle = document.getElementById('expand-all');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const share = document.getElementById("share-cv");
  const base = document.body.dataset.url;
  async function copy(button, link) {
    try {
      await navigator.clipboard.writeText(link);
      const label = button.getAttribute("aria-label");
      button.textContent = "已复制 ✓";
      setTimeout(() => { button.textContent = label; }, 1600);
    } catch { window.prompt("复制链接",link); }
  }
  share.setAttribute("aria-label", share.textContent);
  share.onclick = () => copy(share,base);
  function sync() {
    const expanded = all.every(node => node.open);
    toggle.textContent = expanded ? '全部收起 −' : '全部展开 ＋';
    toggle.setAttribute("aria-expanded",String(expanded));
  }
  function openLink() {
    const record = document.getElementById(location.hash.slice(1));
    if (!record?.matches('.record')) return;
    record.querySelector("details").open = true;
    requestAnimationFrame(() => record.scrollIntoView({block:'start',behavior:'instant'}));
  }
  for (const item of all) {
    const article = item.closest('article');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-case';
    button.textContent = '复制案例链接';
    button.setAttribute('aria-label',button.textContent);
    button.onclick = () => copy(button,base + '#' + article.id);
    item.querySelector('.refs').append(button);
    item.addEventListener('toggle',sync);
    item.querySelector('summary').addEventListener('click', () => {
      if (!item.open) {
        history.replaceState(null,'','#' + article.id);
        if (!reduced.matches) item.querySelector('.detail-body').animate(
          [{opacity:.2,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],
          {duration:230,easing:'ease-out'});
      } else if (location.hash === '#' + article.id) history.replaceState(null,'',location.pathname);
    });
  }
  toggle.onclick = () => {
    const open = !all.every(d => d.open);
    all.forEach(d => d.open = open);
    if (!open) history.replaceState(null,'','#directory');
    sync();
  };
  window.addEventListener('hashchange',openLink);
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a?.hash && a.href === location.href && a.hash.startsWith('#cv-')) {
      e.preventDefault(); openLink();
    }
  });
  openLink(); sync();
  const anchors = [...document.querySelectorAll('.cvindex a:not([href="#home"])')];
  const current = () => {
    const active = anchors.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < innerHeight / 3).at(-1);
    for (const a of anchors) {
      if (a === active) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  };
  addEventListener("scroll",current,{passive:true});
  current();
  let previous = [];
  addEventListener('beforeprint', () => {
    previous = all.map(node => node.open);
    all.forEach(node => node.open = true);
  });
  addEventListener('afterprint', () => all.forEach((node,i) => node.open = previous[i]));
  document.getElementById("print-cv").onclick = () => window.print();
})();
