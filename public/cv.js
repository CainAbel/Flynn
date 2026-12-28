(() => {
  const all = [...document.querySelectorAll('.record-detail')];
  const toggle = document.getElementById('expand-all');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const compact = matchMedia('screen and (max-width:900px)');
  const base = document.body.dataset.url;
  async function copy(button, link) {
    try {
      await navigator.clipboard.writeText(link);
      const label = button.getAttribute("aria-label");
      button.textContent = "已复制 ✓";
      setTimeout(() => { button.textContent = label; }, 1600);
    } catch { window.prompt("复制链接",link); }
  }
  function sync() {
    const expanded = all.every(node => node.open);
    toggle.textContent = expanded ? '全部收起 −' : '全部展开 ＋';
    toggle.setAttribute("aria-expanded",String(expanded));
  }
  function openLink(event) {
    // Keep the previous reading position even if a case opened above it.
    const spot = event?.type === 'hashchange' && compact.matches && history.state?.cvSpot;
    const origin = spot && document.getElementById(spot.id);
    if (origin) {
      requestAnimationFrame(() => scrollBy({
        top:origin.getBoundingClientRect().top - spot.top, behavior:'instant'
      }));
      return;
    }
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches('.record,.scope-line')) return;
    const record = target.closest('.record');
    record.querySelector("details").open = true;
    requestAnimationFrame(() => {
      if (target!==record) target.focus({preventScroll:true});
      else if (compact.matches && event) record.querySelector('summary').focus({preventScroll:true});
      target.scrollIntoView({block:'start',behavior:'instant'});
    });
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
      } else if (article.contains(document.getElementById(location.hash.slice(1)))) history.replaceState(null,'',location.pathname);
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
    if (a?.hash && a.href === location.href && /^#(?:cv|result)-/.test(a.hash)) {
      e.preventDefault(); openLink();
    }
  });
  sync();
  const anchors = [...document.querySelectorAll('.cvindex a:not([href="#home"])')];
  const launch = document.querySelector('.reader a[href="#directory"]');
  const jobLabels = new Map(anchors.map(a => [a.hash,a.lastChild.textContent]));
  let previousJob;
  const current = () => {
    const active = anchors.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < innerHeight / 3).at(-1);
    if (active === previousJob) return;
    previousJob = active;
    const label = jobLabels.get(active?.hash);
    const text = label || '职业经历';
    if (launch && launch.textContent !== text) {
      launch.textContent = text;
      launch.setAttribute('aria-label',label ? '履历目录，当前为' + label : '履历目录');
    }
    for (const a of anchors) {
      if (a === active) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  };
  addEventListener("scroll",current,{passive:true});
  current();

  document.addEventListener('DOMContentLoaded', () => {
    if (!launch || !window.HTMLDialogElement?.prototype.showModal) return openLink();
    const records = all.map(item => item.closest('article'));
    const sheet = document.createElement('dialog');
    sheet.id = 'cv-map';
    sheet.setAttribute('aria-labelledby','map-title');
    sheet.innerHTML = `<div class="map-bar"><b id="map-title" tabindex="-1" autofocus>履历目录</b>
      <button type="button">关闭</button></div>
      <div class="map-body"><h3>Dealism 与创作工具</h3><div class="map-topics"></div>
      <h3>工作经历与个人作品</h3><div class="map-jobs"></div><a href="#home">回到履历开头</a></div>`;
    const subjects = sheet.querySelector('.map-topics');
    const jobs = sheet.querySelector('.map-jobs');
    document.querySelectorAll('#job-dealism .chapter-links a').forEach(a => subjects.append(a.cloneNode(true)));
    anchors.forEach(a => jobs.append(a.cloneNode(true)));
    const close = () => sheet.close();
    sheet.querySelector('button').onclick = close;
    sheet.onclick = e => {
      if (e.target === sheet || e.target.closest('a')) close();
    };
    function visibleRecord() {
      const y = Math.min(innerHeight / 3, 220);
      return records.find(el => {
        const rect = el.getBoundingClientRect();
        return rect.top <= y && rect.bottom > y;
      });
    }
    function browse(e) {
      if (!compact.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const item = e.currentTarget.closest('.record') || visibleRecord();
      const section = item ? '#' + item.closest('section').id : anchors.find(x=>x.hasAttribute('aria-current'))?.hash;
      const topic = item?.closest('#job-dealism') && [...subjects.children]
        .filter(a => records.indexOf(document.querySelector(a.hash)) <= records.indexOf(item)).at(-1);
      for (const a of sheet.querySelectorAll('a')) {
        if (a === topic || a.hash === section) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      }
      sheet.showModal();
      sheet.querySelector('.map-body').scrollTop = 0;
    }
    launch.addEventListener('click', browse);
    const mount = () => {
      if (!compact.matches) {
        if (sheet.open) close();
        launch.removeAttribute('aria-haspopup');
        return;
      }
      launch.setAttribute('aria-haspopup','dialog');
      if (sheet.isConnected) return;
      // Replace the two inline indices on phones only after the compact directory is ready.
      document.body.append(sheet);
      document.body.classList.add('cv-browse');
      const jump = document.createElement('button');
      jump.type = 'button';
      jump.className = 'browse-jobs';
      jump.textContent = '按经历查找';
      jump.setAttribute('aria-haspopup','dialog');
      jump.onclick = browse;
      toggle.before(jump);
      records.forEach((record,i) => {
        const next = records[i+1];
        const end = document.createElement('div');
        end.className = 'case-next';
        end.innerHTML = '<button type="button" aria-haspopup="dialog">履历目录</button><a></a>';
        end.querySelector('button').onclick = browse;
        const a = end.querySelector('a');
        a.href = next ? '#' + next.id : '#home';
        if (next) {
          const mirror = record.querySelector('.refs a[href="#' + next.id + '"]');
          if (mirror) mirror.classList.add('also-next');
          const section = next.closest('section');
          const prefix = section === record.closest('section') ? '下一篇' : jobLabels.get('#' + section.id);
          a.textContent = prefix + '　' + (mirror?.textContent || next.querySelector('.field').lastChild.textContent);
        } else a.textContent = '回到履历开头';
        record.querySelector('.detail-body').append(end);
      });
    };
    mount();
    openLink(); current();
    compact.addEventListener('change',mount);
    window.addEventListener('popstate', () => { if (sheet.open) close(); });
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!compact.matches || !a || e.defaultPrevented || a.hash === location.hash ||
          e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const item = visibleRecord() || document.querySelector('#directory');
      const cvSpot = {id:item.id, top:item.getBoundingClientRect().top};
      history.replaceState({...history.state,cvSpot},'');
    });
  });
  const printSections = [...all, ...document.querySelectorAll('.measure-note')];
  let previous = [];
  addEventListener('beforeprint', () => {
    previous = printSections.map(node => node.open);
    printSections.forEach(node => node.open = true);
  });
  addEventListener('afterprint', () => printSections.forEach((node,i) => node.open = previous[i]));
  document.getElementById("print-cv").onclick = () => window.print();
})();
