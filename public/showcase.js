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
    ['Agent','我设计了 PC 和 App 的试聊流程。评测老客跟进时，除了看任务有没有创建，还要查清顾客是否已回复、是否允许发送。','agent'],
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
    ['商业化','我接手积分计费改造，参与编写回复计费公式和测试，负责 Stripe、dLocal 接入，让巴西商家可以用 Pix 付款。','credits','有了订单，为什么积分还没到账？','山野露营 · 模拟巴西门店加购积分',
      [['查用量','本期积分已用完',
        ['最近消耗','AI 完成了本周的顾客咨询分析'],
        ['可用积分','0 分'],
        '需要加购','店长从用量明细查到最后一笔消耗。为继续分析新咨询，她决定加购 100 积分。','店长选择 Pix 结账'],
       ['建订单','积分加量包 · 100 积分',
        ['店长','打开 Pix 付款码'],
        ['订单状态','已创建，等待支付确认'],
        '余额仍为 0','生成付款码只表示订单已创建。支付渠道确认收款后，系统才会增加积分。','模拟 Pix 付款成功'],
       ['确认到账','积分加量包 · 同一笔订单',
        ['支付渠道','已确认收款'],
        ['可用积分','0 分 → 100 分'],
        '到账 100 分','店长可以继续分析咨询。同一笔订单即使收到两次成功通知，也只入账一次。']]],
    ['Automation','我把重复评论的判断范围从整条规则缩小到单篇帖子。复盘时，我发现授权后创建规则的比例上升，但首次实付率没有同步上升。','instagram','同一个人又问价，要再发私信吗？','山野露营 · 两篇帖子都设置了关键词「多少钱」',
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
    ['Team','我独立设计、开发并推广机构版。把成员注册和品牌授权分开显示后，代运营团队能看出该邀请谁加入项目、该请谁连接账号。','agency','运营已加入，为什么收不到私信？','山野露营 · 品牌账号接入',
      [['成员注册','项目成员与账号权限',
        ['机构运营','小林通过邀请链接注册，加入山野露营项目'],
        ['品牌账号','Instagram 尚未连接'],
        '还缺账号授权','注册让小林进入了项目。要接收店铺私信，她还得向店主发出授权邀请。','店主同意授权'],
       ['品牌授权','店主收到授权邀请',
        ['店主','选择山野露营的 Instagram 账号并授权'],
        ['机构运营','小林看到项目中显示「已连接」'],
        '可以收私信','现在团队能看到发给山野露营的新私信。店主选择人工接待，AI 不会自动回复。','查看首条顾客私信'],
       ['收到问价','山野露营 · Instagram 收件箱',
        ['顾客 · 新私信','周六还有双人帐篷吗？租一天多少钱？','incoming'],
        ['接待状态','等待店员回复'],
        '尚未发送回复','小林在团队收件箱看到了这条问价。店员核对租金和周六库存后再答复。']]]
  ];
  let cur=0, ix=0;
  const detail=document.querySelector('#module-detail');
  const evidence=document.querySelector('#module-evidence');
  const sources=[
    ['https://dealism.ai/products/dealonca','DealOnca 产品页'],
    ['https://dealism.ai/products/unified-inbox','Inbox 产品页'],
    ['https://dealism.ai/help/understand-dealism-credits','积分说明'],
    ['https://dealism.ai/help/automation-instagram-comment-to-dm-safety','触达规则'],
    ['https://dealism.ai/help/dealism-team-version-guide','Team 指南']
  ];
  function paint(i, step=0) {
    cur=i; ix=step;
    const [name,description,slug,title,sub,states]=data[i];
    links.forEach((a,j)=>j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    lead.textContent=description;
    detail.setAttribute('href',base+'resume/#cv-'+slug);
    detail.textContent='读项目详情 ↗';
    evidence.href=sources[i][0];evidence.textContent=sources[i][1]+' ↗';
    agent.hidden=i!==0;stage.hidden=i===0;
    if(!i)return;
    if(stage.dataset.study!==String(i)){
      stage.dataset.study=i;
      stage.innerHTML=`<div class="instrument"><span>FLYNN　/　0${i+1}</span><b>${name}</b><span>模拟体验</span></div>
        <div class="instrument-inner">
          <small>${sub}</small><h3>${title}</h3>
          <div class="mode-pick" role="group" aria-label="查看步骤">
            ${states.map(([label],j)=>`<button type="button" data-step="${j}"><i aria-hidden="true">${j+1}</i>${label}</button>`).join('')}
          </div>
          <div class="view-box" aria-live="polite" aria-atomic="true"></div>
          <button type="button" class="advance"></button>
        </div>`;
      stage.querySelectorAll('[data-step]').forEach((b,j)=>b.onclick=()=>paint(i,j));
      stage.querySelector('.advance').onclick=()=>paint(cur,(ix+1)%states.length);
    }
    const [,status,first,second,badge,why,next]=states[step];
    stage.querySelectorAll('[data-step]').forEach((b,j)=>b.setAttribute('aria-pressed',j===step));
    const entry=([role,body,kind='record'])=>`<div class="${kind}"><b>${role}</b><p>${body}</p></div>`;
    stage.querySelector('.view-box').innerHTML=`
      <div class="instrument-log">
        <span>${status}</span>${entry(first)}${entry(second)}
      </div>
      <div class="instrument-note"><strong>${badge}</strong><p>${why}</p></div>`;
    stage.querySelector('.advance').textContent=next?'下一步　'+next+' →':'从头再看 ↺';

  }
  function route(scroll){
    let i=links.findIndex(x=>x.hash===location.hash);
    if(i<0&&location.hash==='#agent')i=0;
    if(i===-1)return;
    paint(i);
    if(scroll)requestAnimationFrame(()=>document.querySelector(matchMedia('(max-width:760px)').matches?'.module-picks':'.hero').scrollIntoView({block:'start'}));
  }
  links.forEach((a,i)=>{
    a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',a.hash);route(innerWidth<=760)};
    a.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const next=links[(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:4))%5];next.focus();next.click()};
  });
  paint(0);route(location.hash!=='#agent');window.addEventListener('hashchange',()=>route(true));
  let start;
  stage.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  stage.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)paint(cur,(ix+(dx<0?1:2))%3);start=null},{passive:true});
})();
