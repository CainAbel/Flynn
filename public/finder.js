(() => {
  const base = new URL(document.body.dataset.base, location.href);
  const dialog = document.createElement('dialog');
  dialog.id = 'finder';
  dialog.setAttribute('aria-label','搜索作品与经历');
  dialog.innerHTML = `<div class="find-bar"><i aria-hidden="true">/</i>
    <input type="text" role="combobox" aria-label="搜索作品与经历" aria-autocomplete="list" aria-expanded="true" aria-controls="find-results" autocomplete="off" spellcheck="false" autocapitalize="off" maxlength="100" enterkeyhint="go" placeholder="搜项目，或问「如何评测」" autofocus>
    <button class="clear-query" type="button" aria-label="清空搜索" hidden>×</button>
    <button class="close-find" aria-label="关闭搜索" type="button">关闭</button></div>
    <div class="find-tips" role="group" aria-label="搜索建议"></div>
    <div class="find-meta"><span role="status"></span><small>↑ ↓ 选择　Enter 打开</small></div>
    <div id="find-results" role="listbox" aria-label="搜索结果"></div>`;
  document.body.appendChild(dialog);
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('#find-results');
  const status = dialog.querySelector('[role=status]');
  const launcher = document.querySelector('.open-search');
  const clean = s => s.normalize('NFKC').toLowerCase().replace(/[\s·/、，.,_-]+/g,'');
  const clear = dialog.querySelector('.clear-query');
  const tips = dialog.querySelector('.find-tips');
  // Curated destinations are still links, so a visitor can open them in a new tab.
  const start = ['#work-agent','#work-billing','build/','product/#metrics-repeat','#films','resume/'];
  const routes = {
    '收入':'product/#metrics-net','净收款':'product/#metrics-net','商业化收入':'product/#metrics-net','营收':'product/#metrics-net',
    '自动化留存':'product/#metrics-repeat','留存':'product/#metrics-repeat','次周留存':'product/#metrics-repeat','留存率':'product/#metrics-repeat',
    '转人工':'resume/#cv-benchmark','评测':'resume/#cv-benchmark','评测集':'resume/#cv-benchmark',
    '样片':'#films','短片':'#films','巴西支付':'resume/#cv-payments',
    '商业化':'#work-billing','支付':'resume/#cv-payments','订阅':'resume/#cv-credits',
    '激活':'product/#metrics','付费':'product/#metrics-paid','付费转化':'product/#metrics-paid',
    'dealism':'product/','独立开发':'build/','team':'#work-team','agent':'#work-agent'
  };
  const topics = ['转人工','留存','续费','独立开发','样片'];
  for (const term of topics){
    const button = document.createElement('button');
    button.type='button';
    button.textContent=term;
    button.onclick=()=>query(term);
    tips.append(button);
  }
  function query(term){
    input.value=term;
    input.focus({preventScroll:true});
    render();
  }
  // Resolve known interview vocabulary only when literal matching has failed.
  const vocabulary = /独立开发|独立交付|独立负责|商业化|巴西支付|转人工|评测集|知识库|定时任务|跟进|激活|转化|付费|留存|支付|续费|样片|短片|评测|增长|收入|落地|自动化|数据|协作|开发|产品设计|试用|推广|订阅|积分|私信|审核|企微|小红书|视频号|个人账号|工作流|dealism|automation|instagram|agent|team|inbox|pix|stripe|dlocal|makmok|aiugc|minip/gi;
  function rank(parts) {
    const hits=[];
    const route=routes[parts.join('')];
    for(const row of rows){
      let score=0;
      const [name,description,kind,tags]=row.terms;
      for(const part of parts){
        if(name===part)score+=12;
        else if(name.startsWith(part))score+=8;
        else if(name.includes(part))score+=6;
        else if(description.includes(part))score+=4;
        else if(kind.includes(part))score+=3;
        else if(tags.includes(part))score+=1;
        else {score=-1;break}
      }
      if(row.path===route)score=100+Math.max(0,score);
      if(score>=0)hits.push({row,score});
    }
    return hits.sort((a,b)=>b.score-a.score);
  }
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
    const parts=input.value.trim().split(/\s+/).map(clean).filter(Boolean);
    const term=parts.join('');
    clear.hidden=!input.value.length;
    if(!rows)return;
    let hint='';
    let hits=term?rank(parts):start.map(path=>({row:rows.find(r=>r.path===path)})).filter(h=>h.row);
    if(term && !hits.length){
      const corrected=term.replace(/deal(si|sim|ismm|isn|izm|im)\b/g,'dealism')
        .replace(/automaiton|automtion/g,'automation').replace(/strpie/g,'stripe')
        .replace(/续废|续非/g,'续费').replace(/留纯/g,'留存');
      const keywords=[...new Set(corrected.match(vocabulary)||[])];
      if(corrected!==term)hits=rank([corrected]);
      if(!hits.length && keywords.length)hits=rank(keywords);
      if(hits.length)hint='相关结果 · '+(keywords.length?keywords.join(' / '):corrected);
    }
    tips.hidden=Boolean(term && hits.length);
    active=-1;
    input.removeAttribute('aria-activedescendant');
    list.replaceChildren();
    status.textContent=!term?'推荐阅读':!hits.length?'没有找到相关作品，试试上面的关键词':hint||hits.length+' 个结果';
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
    fit();
    if (typeof sync === "function") sync();
    input.focus({preventScroll:true});
    render();
    if (rows) return;
    if (loading) return;
    status.textContent = '正在读取作品索引…';
    loading = true;
    try {
      const res = await fetch(new URL(document.body.dataset.index || 'find.json',base),{mode:'same-origin'});
      if (!res.ok) throw Error();
      rows = (await res.json()).map(r => ({...r,terms:[r.title,r.subtitle,r.kind,r.keywords].map(clean)}));
      render();
    } catch {
      status.textContent = '索引暂时无法加载，请重新打开搜索';
    } finally { loading = false; }
  }
  dialog.addEventListener('close',()=>{if(typeof sync==='function')sync()});
  launcher?.addEventListener('click',open);
  if(launcher)launcher.disabled=false;
  clear.onclick=()=>query('');
  dialog.querySelector('.close-find').onclick=()=>dialog.close();
  // iOS can leave the layout viewport unchanged while the keyboard opens.
  const viewport=window.visualViewport;
  function fit(){
    if(!dialog.open||!viewport)return;
    dialog.style.setProperty('--visible-h',Math.floor(viewport.height)+'px');
    dialog.style.setProperty('--visible-top',Math.floor(viewport.offsetTop)+'px');
  }
  viewport?.addEventListener('resize',fit);
  viewport?.addEventListener('scroll',fit);
  dialog.onclick = e => { if (e.target===dialog) dialog.close(); };
  input.oninput = render;
  document.addEventListener('keydown',e => {
    if (e.isComposing || e.keyCode===229 || e.defaultPrevented) return;
    if (dialog.open) {
      if (e.key==='Escape') {
        e.preventDefault();
        dialog.close();
        launcher?.focus({preventScroll:true});
      }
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
      (!e.target.closest('input,textarea,select,[role=textbox]') || dialog.contains(e.target));
    if (shortcut || slash) { e.preventDefault(); open(); }
  });
})();
