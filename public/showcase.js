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
    ['Inbox','我把顾客要求人工和销售主动接手分开验收。销售已经回复时，AI 只拟稿，避免同一条咨询收到两个答案。','inbox','一条咨询，谁有发送权？','接待模式',
      [['Autopilot','自动接待','周六可以约外景拍摄吗？','想拍个人照还是家庭照？','AI 可自动回复','先确认服务需求。实时档期仍需销售核实。'],
       ['转人工','等待销售','能保证日落前一定拍完吗？','我请摄影顾问确认档期和拍摄安排。','AI 暂停发送','告知顾客后，暂停后续自动回复，保留原会话。'],
       ['人工接手','Copilot 拟稿','我想先和摄影师聊。','建议回复　我来帮您确认摄影师的时间。','等待人工确认','销售已介入。建议稿可编辑，只有人能决定是否发送。']]],
    ['商业化','我接手积分计费改造，参与编写回复计费公式和测试，负责 Stripe、dLocal 接入，让巴西商家可以用 Pix 付款。','credits','为什么有订单，额度还没到？','计费与支付',
      [['任务明细','使用记录','整理顾客本周询问的问题','对话分析　／　已完成','查看用量','分清套餐权益、消耗任务和计量单位，方便商家核对。'],
       ['Pix 结账','等待付款','已选择积分加量包','Pix　／　订单已创建','待支付确认','下单与到账分开。等待支付结果，不能提前增加余额。'],
       ['到账','权益已更新','支付渠道已确认成功','用量明细　／　加量包入账','已核对','同一笔订单重复通知时只记账一次。示意不发起交易。']]],
    ['Automation','我把去重范围从整条规则缩到单个帖子。复盘发现，授权后创建规则的改善最明显，但首次实付率没有同步上升。','instagram','同一个人又评论了，还回吗？','触发规则',
      [['首次问价','匹配开场','海边写真怎么收费？','命中关键词「收费」','开启私信','商家设置首条私信和按钮，顾客决定是否继续。'],
       ['同帖再问','同一篇帖子','这套写真多少钱？','本帖已有一次开场记录','跳过重复','还在同一条咨询里，不再用开场私信打扰顾客。'],
       ['新帖再问','不同的帖子','夜景写真也有套餐吗？','新作品　／　独立判断','再次匹配','顾客对另一项服务有新意图。按当前帖子的规则判断。']]],
    ['Team','我独立设计、开发并推广机构版。授权和注册分开后，运营能看清接入卡点。上线后我验证了多账号跨周使用。','agency','成员加入了，怎么还接不到咨询？','项目工作台',
      [['注册','海岸影像工作室','品牌运营已加入项目','Instagram　／　尚未授权','发送授权邀请','加入项目只建立成员关系，接待仍需渠道授权。'],
       ['分发','账号已连接','选择品牌共用的问价模板','已分发　／　等待启用','核对再启用','把通用配置与具体账号分开，避免把其他品牌的帖子带入。'],
       ['报表','只读分享','品牌方想查看咨询来源','归因数据　／　最近同步状态','查看报表','分享项目范围内的结果，保留更新时间，避免把同步延迟看成流量下跌。']]]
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
      stage.innerHTML='<div class="instrument"><span>FLYNN　/　0'+(i+1)+'</span><b>'+name+'</b><span>交互示意</span></div><div class="instrument-inner"><small>'+sub+'</small><h3>'+title+'</h3><div class="mode-pick">'+states.map((s,j)=>'<button data-step="'+j+'">'+s[0]+'</button>').join('')+'</div><div class="view-box" aria-live="polite"></div><button class="advance">切换情境 →</button></div>';
      stage.querySelectorAll('[data-step]').forEach((b,j)=>b.onclick=()=>paint(i,j));
      stage.querySelector('.advance').onclick=()=>paint(cur,(ix+1)%3);
    }
    const [,status,question,answer,badge,why]=states[step];
    stage.querySelectorAll('[data-step]').forEach((b,j)=>b.setAttribute('aria-pressed',j===step));
    const box=stage.querySelector('.view-box');
    box.innerHTML='<div class="instrument-log"><span>'+status+'</span><div>'+question+'</div><div>'+answer+'</div></div><div class="instrument-note"><strong>'+badge+'</strong><p>'+why+'</p></div>';
    stage.querySelector('.advance').textContent=(step===2?'回到起点':'下一步')+'　'+states[(step+1)%3][0]+' →';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)box.animate([{transform:'translateY(8px)',opacity:.65},{transform:'none',opacity:1}],{duration:290});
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
