(() => {
  const base = new URL(document.body.dataset.base, location.href);
  const dialog = document.createElement('dialog');
  dialog.id = 'finder';
  dialog.setAttribute('aria-label','搜索作品与经历');
  dialog.innerHTML = `<div class="find-bar"><i aria-hidden="true">/</i>
    <input type="text" role="combobox" aria-label="搜索作品与经历" aria-autocomplete="list" aria-expanded="true" aria-controls="find-results" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="搜索案例、能力、短片…" autofocus>
    <button aria-label="关闭搜索" type="button">Esc</button></div>
    <div class="find-meta"><span role="status"></span><small>↑ ↓ 选择　Enter 打开</small></div>
    <div id="find-results" role="listbox" aria-label="搜索结果"></div>`;
  document.body.appendChild(dialog);
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('#find-results');
  const status = dialog.querySelector('[role=status]');
  const launcher = document.querySelector('.open-search');
  const clean = s => s.normalize('NFKC').toLowerCase().replace(/[\s·/、，.,_-]+/g,'');
  let rows, active = -1, loading = false;
  function select(index, scroll=true) {
    if (!list.children.length) return;
    list.children[active]?.setAttribute('aria-selected','false');
    active = (index + list.children.length) % list.children.length;
    const target = list.children[active];
    target.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',target.id);
    if (scroll) target.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function render() {
    if (!rows) return;
    const parts = input.value.trim().split(/\s+/).map(clean).filter(Boolean);
    const hits = [];
    for (const row of rows) {
      let score = 0;
      for (const part of parts) {
        const [title,subtitle,kind,tags] = row.terms;
        if (title === part) score += 12;
        else if (title.startsWith(part)) score += 8;
        else if (title.includes(part)) score += 6;
        else if (kind.includes(part) || subtitle.includes(part)) score += 3;
        else if (tags.includes(part)) score++;
        else { score = -1; break; }
      }
      if (score >= 0) hits.push({row,score});
    }
    hits.sort((a,b) => b.score - a.score);
    active = -1;
    input.removeAttribute('aria-activedescendant');
    list.replaceChildren();
    status.textContent = !parts.length ? '快速访问' : hits.length ? hits.length+' 个结果' : '没有匹配项，试试 Team 或评测';
    hits.forEach(({row},i) => {
      const link = document.createElement('a');
      link.id = 'find-option-'+i;
      link.href = new URL(row.path,base).href;
      link.tabIndex = -1;
      link.setAttribute('role','option');
      link.setAttribute('aria-selected','false');
      link.innerHTML = '<b></b><span></span><small></small>';
      [row.title,row.subtitle,row.kind].forEach((v,n)=>link.children[n].textContent=v);
      link.onpointermove = e => { if (e.pointerType==='mouse' && i!==active) select(i,false); };
      link.onclick = () => dialog.close();
      list.appendChild(link);
    });
    list.scrollTop = 0;
    select(0,false);
  }
  async function open() {
    if (document.querySelector('dialog[open]')) return;
    input.value = '';
    dialog.showModal();
    if (typeof sync === "function") sync();
    input.focus({preventScroll:true});
    if (rows) return render();
    if (loading) return;
    status.textContent = '正在读取作品索引…';
    loading = true;
    try {
      const res = await fetch(new URL('find.json',base),{mode:'same-origin'});
      if (!res.ok) throw Error();
      rows = (await res.json()).map(r => ({...r,terms:[r.title,r.subtitle,r.kind,r.keywords].map(clean)}));
      render();
    } catch {
      status.textContent = '索引暂时无法加载，请重新打开搜索';
    } finally { loading = false; }
  }
  dialog.addEventListener('close',()=>{if(typeof sync==='function')sync()});
  launcher?.addEventListener('click',open);
  for(const share of document.querySelectorAll('.reader>div>button,header.wrap>button')){
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='find-shortcut';
    btn.setAttribute('aria-label','搜索案例、能力与短片');
    btn.title='搜索  /';
    btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>';
    btn.onclick=open;
    if(share.closest('header')){
      const group=document.createElement('div');
      group.className='find-actions';
      share.before(group);
      group.append(btn,share);
    }else share.before(btn);
  }
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target===dialog) dialog.close(); };
  input.oninput = render;
  document.addEventListener('keydown',e => {
    if (e.isComposing || e.keyCode===229 || e.defaultPrevented) return;
    if (dialog.open) {
      if (e.key==='Escape') { e.preventDefault(); dialog.close(); }
      else if (e.target===input && ['ArrowDown','ArrowUp','Enter'].includes(e.key)) {
        e.preventDefault();
        if (e.key==='Enter') list.children[active]?.click();
        else select(active+(e.key==='ArrowDown'?1:-1));
      }
      return;
    }
    if (e.altKey || document.querySelector('dialog[open]')) return;
    const shortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k';
    const slash = e.key==='/' && !e.ctrlKey && !e.metaKey && !e.target.isContentEditable &&
      !e.target.closest('input,textarea,select,[role=textbox]');
    if (shortcut || slash) { e.preventDefault(); open(); }
  });
})();
