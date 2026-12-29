(() => {
  const base = new URL(document.body.dataset.base, location.href);
  const dialog = document.createElement('dialog');
  dialog.id = 'finder';
  dialog.setAttribute('aria-label','搜索作品与经历');
  dialog.innerHTML = `<div class="find-bar"><i aria-hidden="true">/</i>
    <input type="text" role="combobox" aria-label="搜索作品与经历" aria-autocomplete="list" aria-expanded="true" aria-controls="find-results" autocomplete="off" spellcheck="false" autocapitalize="off" maxlength="100" enterkeyhint="go" placeholder="搜项目，或问「为什么改计费？」" autofocus>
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
  const clean = s => s.normalize('NFKC').toLowerCase().replace(/[\s·/、，.,。?!！？「」“”‘’（）()_-]+/g,'');
  const clear = dialog.querySelector('.clear-query');
  const tips = dialog.querySelector('.find-tips');
  const routes = {
    '续费':'product/#metrics-renew','续费率':'product/#metrics-renew','续扣':'product/#metrics-renew',
    '首订':'product/#metrics-paid','付费率':'product/#metrics-paid','积分':'resume/#cv-credits','计费':'#work-billing',
    '独立交付':'build/','团队版':'#work-team','独立负责':'build/','邮件':'resume/#cv-outreach',
    '历史经历':'journey/','工作经历':'resume/','简历':'resume/','小红书':'#channel-red','视频号':'#channel-wx',
    '个人项目':'#minip','个人账号':'#channel','ai落地':'#skill-ai','独立':'build/','政务':'gov/',
    '矩阵号':'#minip','矩阵账号':'#minip','ip主号':'#minip','开新号':'#minip','代发布':'#minip','两期复盘':'resume/#cv-minip',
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
  // A long question often joins a project with a decision or an outcome.
  // Give each of those questions a direct destination, then rank other matches.
  const decisions = [
    [/minip|矩阵号|矩阵账号|代发|ip主号/, /签审|排期|发布|回执|回访|复盘|验收|测试|开发|工作流/, 'resume/#cv-minip'],
    [/minip|矩阵|ip主号|开新号|另开账号|原号/, /账号|分工|拆解|栏目|试做|判断|需要|值得|选题|下一题|观众|体验|看板|素材|制作/, '#minip'],
    [/team|机构|团队|agency/, /付费|实付|采购|协作|归因|付钱|收款/, 'resume/#cv-attribution'],
    [/team|机构|团队|agency/, /独立|开发|演示|推广|交付|前后端|自己/, 'resume/#cv-agency'],
    [/team|机构|团队|agency/, /运行|复用|留存|跨周|规则/, '#work-team'],
    [/积分|订阅|计费|收费|商业化|改造/, /首次付费|首订|付费转化|付费率|付费情况/, 'product/#metrics-paid'],
    [/积分|订阅|计费|收费|商业化|改造/, /续费|续订|续扣/, 'product/#metrics-renew'],
    [/积分|订阅|计费|收费|商业化|改造/, /营收|收入|收款/, 'product/#metrics-net'],
    [/积分|计费|收费|商业化|订阅/, /为什么|为何|怎么改|原因|策略|改造|取舍/, '#work-billing'],
    [/定时|老客|followup|对话分析|harness|dealonca/, /评测|标准|评估|验收|失败|跟进/, 'resume/#cv-evaluation'],
    [/评测|对照|比较|漏转|漏掉|版本/, /转人工|转接|商品|命中|三版/, 'product/#tradeoff'],
    [/agent|ai|客服|对话/, /评测|测试集|评估/, 'resume/#cv-benchmark'],
    [/接手|接管|收件箱|销售|inbox/, /谁|发言|草稿|回复|消息|接管/, 'resume/#cv-inbox'],
    [/instagram|ins|ig|自动化|automation|规则/, /持续|留存|新增规则|复用|四周|次周/, 'product/#metrics-repeat'],
    [/instagram|ins|ig|自动化|automation|规则/, /激活|建规则|首次使用|漏斗/, 'product/#metrics'],
    [/评论|关键词|帖子|跨帖|私信/, /匹配|去重|重复|触发|跟进|回复|规则/, 'resume/#cv-instagram'],
    [/巴西|pix|stripe|dlocal/, /支付|付款|接入|接通|退款/, 'resume/#cv-payments'],
    [/账户|账号|运营|推广|筛选|工作流|商家|自动化/, /邮件|万粉|发信|筛客/, 'resume/#cv-outreach'],
    [/makmok|视频|样片|短片|多语/, /工作流|制作|职责|负责|开发/, 'resume/#cv-makmok'],
    [/浙|工会|会员/, /权限|组织|入会|转会|审批/, 'gov/#membership']
  ];
  const vocabulary = /独立开发|独立交付|独立负责|商业化|巴西支付|转人工|评测集|知识库|定时任务|跟进|激活|转化|付费|留存|支付|续费|样片|短片|评测|增长|收入|落地|自动化|数据|协作|开发|产品设计|试用|推广|订阅|积分|私信|审核|企微|小红书|视频号|个人账号|工作流|dealism|automation|instagram|agent|team|inbox|pix|stripe|dlocal|makmok|aiugc|minip|邮件|关键词|品牌|达人|接管|教育|有赞|数字浙江|高途|微师|科大讯飞|工会|省人大|法规|备案|老客|定时|续扣|首订|简历|作品|收款|获客|转接|归因|定价|计费|漏斗|复用|跨周|规则|独立|个人项目|课程|教务|动画|多语种|数字人|工具|审批|政务|政企|评估|b站|哔哩哔哩|微信|zanai|sdr|harness|dealonca/gi;
  function rank(parts,destinations=[]) {
    const hits=[];
    for (const row of rows) {
      const [name,description,answer,kind,tags]=row.terms;
      let score=0;
      for (const part of parts) {
        if (name===part) score+=16;
        else if (name.startsWith(part)) score+=10;
        else if (name.includes(part)) score+=8;
        else if (description.includes(part)) score+=6;
        else if (answer.includes(part)) score+=4;
        else if (kind.includes(part)) score+=3;
        else if (tags.includes(part)) score+=1;
        else {score=-1;break}
      }
      const priority=destinations.indexOf(row.path);
      if (priority!==-1) score=1000-priority;
      if (score>=0) hits.push({row,score});
    }
    return hits.sort((a,b)=>b.score-a.score);
  }
  function search(parts) {
    const raw=parts.join('');
    const term=raw.replace(/deal(si|sim|ismm|isn|izm|im)\b/g,'dealism')
      .replace(/automaiton|automtion/g,'automation').replace(/strpie/g,'stripe')
      .replace(/续废|续非/g,'续费').replace(/留纯/g,'留存');
    const exact=rows.find(r=>r.kind==='短片' && r.terms[0]===term);
    if(exact) return {hits:[{row:exact}],terms:parts};
    const direct=Object.hasOwn(routes,term)?routes[term]:null;
    const related=decisions.filter(([topic,goal])=>topic.test(term) && goal.test(term)).map(rule=>rule[2]);
    const destinations=direct?[direct]:[...new Set(related)];
    const terms=term===raw?parts:[term];
    let hits=rank(terms,destinations);
    if (!hits.length || related.length) {
      const keys=[...new Set(term.match(vocabulary)||[])];
      if (keys.length) {
        const more=rank(keys,destinations.length?destinations:[routes[keys.join('')]]);
        if(more.length){
          const found=new Set(more.map(h=>h.row));
          return {hits:[...more,...hits.filter(h=>!found.has(h.row))],terms:keys};
        }
      }
    }
    return {hits,terms};
  }
  // Only matched archive text is painted. The visitor's query never becomes HTML.
  function emphasize(node,value,terms) {
    const lower=value.toLowerCase();
    let pos=0;
    while(pos<value.length) {
      const first=terms.map(t=>({at:lower.indexOf(t,pos),size:t.length}))
        .filter(m=>m.at>=pos).sort((a,b)=>a.at-b.at||b.size-a.size)[0];
      if (!first){node.append(value.slice(pos));break}
      const mark=document.createElement('mark');
      mark.textContent=value.slice(first.at,first.at+first.size);
      node.append(value.slice(pos,first.at),mark);
      pos=first.at+first.size;
    }
  }
  let rows, active = -1, loading = false, options=[];
  function select(index, scroll=true) {
    if (!options.length) return;
    options[active]?.setAttribute('aria-selected','false');
    active = (index + options.length) % options.length;
    const target = options[active];
    target.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',target.id);
    if (scroll) {
      if(active===0) list.scrollTop=0;
      else target.scrollIntoView({block:'nearest',behavior:'instant'});
    }
  }
  function render() {
    const parts=input.value.trim().split(/\s+/).map(clean).filter(Boolean);
    clear.hidden=!input.value.length;
    if(!rows)return;
    const browse=!parts.length;
    const {hits,terms}=browse?{hits:rows.filter(r=>r.start)
      .sort((a,b)=>a.start.order-b.start.order).map(row=>({row})),terms:[]}:search(parts);
    tips.hidden=!browse && !!hits.length;
    active=-1;
    options=[];
    input.removeAttribute('aria-activedescendant');
    list.replaceChildren();
    status.textContent=browse?'从一个问题开始':!hits.length?'没有找到作品，试试上面的关键词':hits.length+' 个结果';
    let group=list;
    hits.forEach(({row},i) => {
      const link=document.createElement('a');
      if(browse && group.dataset.group!==row.start.group) {
        group=document.createElement('div');
        group.setAttribute('role','group');
        group.setAttribute('aria-label',row.start.group);
        group.dataset.group=row.start.group;
        list.append(group);
      }
      link.id='find-option-'+i;
      // Open creator profiles directly, including from the archive itself.
      const path = /^#channel(?:-|$)/.test(row.path) ? 'explore' + row.path : row.path;
      link.href=new URL(path,base).href;
      link.tabIndex=-1;
      link.setAttribute('role','option');
      link.setAttribute('aria-selected','false');
      const title=document.createElement('b'),desc=document.createElement('span'),kind=document.createElement('small');
      emphasize(title,browse?row.start.question:row.title,terms);
      const matches=s=>terms.some(t=>clean(s).includes(t));
      const snippet=row.preview && (row.kind==='数据复盘'||matches(row.preview)||!matches(row.subtitle))?row.preview:row.subtitle;
      emphasize(desc,browse?row.start.hint:snippet,terms);
      kind.textContent=browse?row.start.label:row.kind;
      link.append(title,desc,kind);
      link.onpointermove=e=>{if(e.pointerType==='mouse' && i!==active)select(i,false)};
      link.onclick=()=>dialog.close();
      options.push(link);
      group.append(link);
    });
    list.scrollTop=0;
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
      rows = (await res.json()).map(r => ({...r,terms:[r.title,r.subtitle,r.preview||'',r.kind,r.keywords].map(clean)}));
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
        if (e.key==='Enter') options[active]?.click();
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
