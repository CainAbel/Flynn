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
    ['Agent','顾客只问一句价格，销售还需要知道规格、时间和购买意向。我让商家先设目标和知识范围，再用试聊验证 AI 能否追问、推荐并适时交接。','agent'],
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
    ['商业化','涨价后新客付费回落。我追踪商家从接待顾客、查看价格到结账付款的全过程，判断降价能解决哪一段流失。','credits','付费回落，先查哪一步？','Dealism · 从经营问题到产品决策',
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
    ['Team','UGC 机构同时服务多个品牌。我独立交付 Team，让运营把同一套销售策略分发给多个达人，各自微调，再按账号和内容向品牌交付复盘。','agency','怎样把一次活动复制到多个达人账号？','山野露营 · 周末露营推广',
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
  const detail=document.querySelector('#module-detail');
  const evidence=document.querySelector('#module-evidence');
  const sources=[
    ['https://dealism.ai/products/ai-agent','销售 Agent 产品页'],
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
