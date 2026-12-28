/* Fictional interface studies. All transitions run locally without user accounts. */
(() => {
  const nav = document.querySelector('.module-picks');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a')];
  const stage = document.getElementById('module-stage');
  const lead = document.getElementById('module-lead');
  const agent = document.getElementById('agent');
  const base = document.body.dataset.base;
  const data = [
    ['Agent','AI 把普通询价也转给了销售。我用多轮评测推动调整策略。能查到价格就答，缺少规格先追问，承诺库存前交给店员。','agent'],
    ['Inbox','我把顾客要求转人工和销售主动接手分开设计。顾客要求人工时，AI 先告知转接。销售已介入时，AI 只拟稿，避免两边同时回复。','inbox','顾客想找真人，谁来回下一句？','山野露营 · 开启 AI 接待后',
      [['自动接待','周六租帐篷',
        ['顾客','周六想租帐篷，怎么订？','incoming'],
        ['AI · 已发送','请问几个人住呢？','outgoing'],
        'AI 先问需求','店铺开启了自动接待。AI 先问清帐篷规格，当天库存由店员核实。','顾客要求转人工'],
       ['转人工','周六租帐篷 · 同一条咨询',
        ['顾客','双人帐。能转人工查一下周六的库存吗？','incoming'],
        ['AI · 已发送','好的，我请店员来帮您查。','outgoing'],
        '暂停自动回复','顾客明确要求人工。AI 发出转接提示后就停下，等待店员接手。','店员接手'],
       ['人工接手','店员已接手',
        ['店员 · 已发送','您好，我是阿晴。周六几点来取？','outgoing'],
        ['顾客','下午四点左右，还有双人帐吗？','incoming'],
        '店员决定发送','新消息仍交给阿晴。AI 只能为她拟稿，阿晴查过库存再回复。']]],
    ['商业化','涨价后新客付费回落，约七成耗尽额度的抽样账号没看过付费页。我拆算任务成本，提出基础接待单卖。实际保留订阅，按任务扣积分。','credits','付费回落，先查哪一步？','Dealism · 从经营问题到产品决策',
      [['查流失','用完额度的两类商家',
        ['没看价格','配置和导入消耗了额度，尚未看到有效咨询'],
        ['看过价格','已经接待顾客，在选择套餐时离开'],
        '分开查原因','没打开付费页的商家平均消耗反而更高。我先查他们有没有接待过顾客，再查套餐和支付。','对照两种选择'],
       ['做取舍','降价空间取决于商家需要的任务',
        ['基础接待','商家能直接看到询价和预约，单位成本较低'],
        ['分析和跟进','任务成本更高，商家还需要看到额外收益'],
        '分层建议','我提出基础接待可以单卖。实际落地的是按任务计量、用量明细和旧权益迁移，我还参与修改并测试回复计费公式。','看迁移前后'],
       ['验结果','试用消耗变多，经营结果呢？',
        ['新客付费','两周内首次订阅比例接近，导入资料也会增加消耗'],
        ['月付续费','单渠道整体续扣上升，限定首个续费周期后差距很小'],
        '订阅净收款','扣除退款后，按币种看有升有降。扩大统计范围后，原来的增长也消失了。下一步，验证展示接待成果能否带来实际付款。']]],
    ['Automation','我先用开场模板取代复杂的流程搭建，再按帖子判断重复留言。同帖追问不重复打扰，换帖问另一件商品可以重新接待。','instagram','同一个人又问价，要再发私信吗？','山野露营 · 两篇帖子都设置了关键词「多少钱」',
      [['首次问价','双人帐篷帖 · 第一次留言',
        ['顾客小夏 · 评论','双人帐租一天多少钱？','incoming'],
        ['店铺 · 开场私信','想看双人帐租金吗？点击「看报价」。','outgoing'],
        '发一次开场','小夏首次在本帖问价，命中「多少钱」。只有她点击「看报价」，店铺才会继续发报价。','小夏在原帖追问'],
       ['同帖追问','双人帐篷帖 · 第二次留言',
        ['顾客小夏 · 评论','那租两天多少钱？','incoming'],
        ['发送记录','这篇帖子已向小夏发过开场私信'],
        '不重复发送','这条评论也有「多少钱」，但顾客和帖子都没变。店铺只发一次开场私信。','小夏改问家庭帐篷'],
       ['新帖问价','家庭帐篷帖 · 第一次留言',
        ['顾客小夏 · 评论','这款家庭帐篷租一天多少钱？','incoming'],
        ['店铺 · 开场私信','想看家庭帐租金吗？点击「看报价」。','outgoing'],
        '发送新开场','小夏换了一篇帖子，第一次在这里问价。双人帐帖的发送记录不会挡住家庭帐帖的咨询。']]],
    ['Team','我独立设计、开发并推广 Team。机构一次下发品牌知识和规则，达人拿到可修改的副本，核对帖子后启用。品牌按帖查看私信与点击。','agency','怎样把一次活动复制到多个达人账号？','山野露营 · 周末露营推广',
      [['接入达人','机构按品牌建项目，邀请达人加入',
        ['亲子达人','已授权 Instagram，可以接收活动配置'],
        ['户外达人','已注册，仍需本人授权 Instagram'],
        '权限分开','加入项目不等于渠道已连接。运营知道该找谁补授权，无需接管达人的登录信息。','授权后批量分发'],
       ['分发方案','品牌话术与知识各保留独立副本',
        ['亲子达人','绑定搭帐教程，从家庭人数开始追问'],
        ['户外达人','绑定装备测评，从使用场景开始追问'],
        '共用又可调','一次分发自动化规则、销售 Agent 和品牌知识。每个账号核对自己的帖子和话术，改动互不影响。','对照活动表现'],
       ['交付复盘','对比同一活动里的两篇帖子',
        ['搭帐教程','评论更多，但进入商品页的链接点击较少'],
        ['装备测评','评论较少，商品链接点击更多'],
        '按目标决策','若目的是引导访问，下次优先测试测评内容。分享只读报告给品牌，点击不能直接当作成交。']]]
  ];
  let cur=0, ix=0;
  // Stable named steps keep shared links independent of the display copy.
  const studySteps = {
    'module-inbox': ['', 'handoff', 'manual'],
    'module-billing': ['', 'tradeoff', 'results'],
    'module-automation': ['', 'same-post', 'new-post'],
    'module-team': ['', 'distribute', 'report']
  };
  window.decorateStudyLink = (dest,key) => {
    if (!ix || key !== links[cur].hash.slice(1)) return;
    const value = studySteps[key]?.[ix];
    if (value) dest.searchParams.set('step',value);
  };
  function clearStep() {
    const url = new URL(location.href);
    if (!url.searchParams.has('step')) return;
    url.searchParams.delete('step');
    history.replaceState(history.state,'',url);
  }
  // A new step replaces this module's entry. Back still changes projects.
  function move(step) {
    paint(cur,step);
    const url = new URL(location.href);
    url.hash = links[cur].hash;
    url.searchParams.delete('step');
    window.decorateStudyLink(url,url.hash.slice(1));
    history.replaceState(history.state,'',url);
  }
  const detail=document.querySelector('#module-detail');
  const evidence=document.querySelector('#module-evidence');
  const sources=[
    ['https://dealism.ai/products/ai-agent','销售 Agent 产品页'],
    ['https://dealism.ai/products/unified-inbox','Inbox 产品页'],
    ['https://dealism.ai/help/understand-dealism-credits','积分说明'],
    ['https://dealism.ai/help/automation-instagram-comment-to-dm-safety','触达规则'],
    ['https://dealism.ai/help/dealism-team-version-guide','Team 指南']
  ];
  const summaries = [
    ['客服专项约 60% 至 78%', '同一批离线题，比较原版和调整版。', 'benchmark','看三版评测','配置与试聊'],
    ['两种接管路径', '同期新账号当日激活约 14% 至 20%，多项改动共同发生。','inbox','看交接验收','助手权限'],
    ['两周首订均约 0.5%', '同渠道月付首次续扣约 50% 至 52%，暂不能确认增收。','credits','看经营结果','本地支付'],
    ['首周激活约增 14 个百分点', '9 月与 11 月外部注册组。原规则次周复用约 40% 至 59%。','instagram','看激活与复用','客户运营'],
    ['约 56% 跨周运行', '同一规则连续两周有成功记录，按送达账号去重，含代建和测试。','agency','看采用与复盘','独立开发']
  ];
  const extra=['resume/#cv-agent','resume/#cv-assistant','resume/#cv-payments','resume/#cv-outreach','build/'];
  const cta=document.querySelector('.lead .solid');
  const outcome=document.querySelector('#module-outcome');
  const stacked=matchMedia('(max-width:760px)');
  const comparison=document.createElement('a');
  comparison.className='study-comparison';
  evidence.after(comparison);
  function align(el) {
    requestAnimationFrame(()=>el.scrollIntoView({block:'start',behavior:'instant'}));
  }
  const preview=document.createElement('button');
  preview.type='button';
  preview.className='study-preview';
  preview.textContent='看演示';
  preview.onclick=()=>align(cur ? stage : agent);
  cta.after(preview);
  const chooser=document.createElement('button');
  chooser.type='button';
  chooser.className='study-switch';
  chooser.textContent='切换项目';
  chooser.onclick=()=>{
    links[cur].focus({preventScroll:true});
    align(nav);
  };
  // Both study panels use the same return control on narrow screens.
  stage.after(chooser);
  function paint(i, step=0) {
    cur=i; ix=step;
    const [name,description,slug,title,sub,states]=data[i];
    links.forEach((a,j)=>j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    if (lead.textContent!==description) lead.textContent=description;
    const [metric,scope,key,label,more]=summaries[i];
    cta.href=base+'resume/#cv-'+key;
    cta.textContent=label;
    detail.href=base+extra[i];
    detail.textContent=more;
    if(outcome.dataset.panel!==String(i)){
      outcome.dataset.panel=i;
      outcome.innerHTML='<b>'+metric+'</b><span>'+scope+'</span>';
      preview.setAttribute('aria-controls',i ? stage.id : agent.id);
      comparison.hidden=i!==2 && i!==3;
      comparison.href=i===2 ? '#metrics-paid' : '#metrics';
      comparison.textContent=i===2 ? '首订与续扣' : '激活与复用图表';
    }
    evidence.href=sources[i][0];evidence.textContent=sources[i][1]+'';
    agent.hidden=i!==0;stage.hidden=i===0;
    if(!i){agent.dispatchEvent(new CustomEvent('agentview',{detail:location.hash==='#agent'}));return;}
    if(stage.dataset.study!==String(i)){
      stage.dataset.study=i;
      stage.innerHTML=`<div class="instrument"><span>FLYNN　/　0${i+1}</span><b>${name}</b><span>${i===2?"决策复盘 · 场景示意":"模拟体验"}</span></div>
        <div class="instrument-inner">
          <small>${sub}</small><h3>${title}</h3>
          <div class="mode-pick" role="group" aria-label="查看步骤">
            ${states.map(([label],j)=>`<button type="button" data-step="${j}"><i aria-hidden="true">${j+1}</i>${label}</button>`).join('')}
          </div>
          <div class="view-box" aria-live="polite" aria-atomic="true"></div>
          <button type="button" class="advance"></button>
        </div>`;
      stage.querySelectorAll('[data-step]').forEach((b,j)=>b.onclick=()=>move(j));
      stage.querySelector('.advance').onclick=()=>move((ix+1)%states.length);
    }
    const [,status,first,second,badge,why,next]=states[step];
    stage.querySelectorAll('[data-step]').forEach((b,j)=>b.setAttribute('aria-pressed',j===step));
    const entry=([role,body,kind='record'])=>`<div class="${kind}"><b>${role}</b><p>${body}</p></div>`;
    stage.querySelector('.view-box').innerHTML=`
      <div class="instrument-log">
        <span>${status}</span>${entry(first)}${entry(second)}
      </div>
      <div class="instrument-note"><strong>${badge}</strong><p>${why}</p></div>`;
    stage.querySelector('.advance').textContent=next?'下一步　'+next:'从头再看';

  }
  function route(scroll){
    let i=links.findIndex(x=>x.hash===location.hash);
    if(i<0&&location.hash==='#agent')i=0;
    const steps=new URL(location.href).searchParams.getAll('step');
    const step=i>0 && steps.length===1 ? studySteps[links[i].hash.slice(1)].indexOf(steps[0]) : 0;
    if(steps.length && step<=0)clearStep();
    if(i===-1)return;
    paint(i,Math.max(0,step));
    if(!scroll)return;
    if(step>0 && innerHeight<490)align(stage.querySelector('.mode-pick'));
    else if(step>0 && (stacked.matches || stage.offsetTop>nav.offsetTop+nav.offsetHeight))align(stage);
    else align(stacked.matches ? (location.hash==='#agent' ? agent : nav) : nav.closest('.hero'));
  }
  links.forEach((a,i)=>{
    a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      const url = new URL(location.href);
      url.searchParams.delete('step');
      url.hash = a.hash;
      if(location.hash!==a.hash) history.pushState(null,'',url);
      else history.replaceState(history.state,'',url);
      route(stacked.matches);
    };
    a.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const next=links[(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:4))%5];next.focus();next.click()};
  });
  paint(0);route(true);window.addEventListener('hashchange',()=>route(true));
  // WebKit may only fire popstate when both the query and fragment change.
  window.addEventListener('popstate',()=>route(true));
  // The metric and case pickers update the hash with replaceState (no hashchange).
  document.addEventListener('click',e=>{
    if(e.target.closest('#metrics [data-slice], .case button[id]')) clearStep();
  });
  // A step can be reached while only the end of the previous example is in view.
  stage.addEventListener('click',e=>{
    if(!stacked.matches || !e.target.closest('button'))return;
    const modes=stage.querySelector('.mode-pick');
    const {top}=modes.getBoundingClientRect();
    if(top<58 || top>innerHeight*.48) align(modes);
  });
  agent.addEventListener('click',e=>{
    if(!stacked.matches)return;
    if(e.target.closest('#run-tests'))
      align(agent.querySelector('#test-output').hidden ? agent : agent.querySelector('#returning .review-more'));
    else if(e.target.closest('#next-sale,.sales-mode') && agent.getBoundingClientRect().top<0)
      align(agent);
  });
  const metrics=document.getElementById('metrics');
  const slices=[...document.querySelectorAll('#metrics [data-slice]')];
  slices.forEach((button,i)=>{
    button.addEventListener('click',()=>{
      const y=button.getBoundingClientRect().top;
      if(stacked.matches && (y<58 || y>innerHeight*.4)) align(metrics);
    });
    button.addEventListener('keydown',e=>{
      if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
      e.preventDefault();
      const next=slices[(i+(e.key==='ArrowRight'?1:-1)+slices.length)%slices.length];
      next.focus({preventScroll:true});next.click();
    });
  });
  let start;
  stage.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  stage.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move((ix+(dx<0?1:2))%3);start=null},{passive:true});
})();
