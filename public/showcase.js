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
    ['商业化','包月给商家稳定预算，积分用来区分不同 AI 任务的消耗。临时高峰可以单独补量。复盘时我把新客首付、存量加购与原订阅续费分开统计。','credits','商家什么时候需要多付一笔钱？','山野露营 · 巴西门店的用量决策',
      [['日常订阅','按平时的工作量选套餐',
        ['日常需求','每天有顾客咨询租金、装备和取货方式'],
        ['订阅权益','每天获得可用积分，AI 接待时按任务消耗'],
        '预算可预期','商家能按平时的咨询量选择套餐。有了每日额度，日常接待无需逐笔下单。','查看活动用量'],
       ['按量计费','为什么同样一次操作，消耗不同？',
        ['一条回复','根据价目表回答顾客的租金问题'],
        ['一次分析','读取多段咨询，汇总顾客最关心的装备和日期'],
        '统一用积分','两种任务用到的计算量不同。任务明细让商家看清哪项工作用了额度，避免按消息条数一概计费。','活动期间额度用完'],
       ['临时加购','活动爆量，平时的套餐仍合适',
        ['店长','用 Pix 买一次加量包，继续接待'],
        ['支付确认','原订阅周期不变。重复通知只入账一次。'],
        '只补高峰','这次是加购。只有下一期订阅成功扣款才算续费。如果每周都超额，我会建议比较长期套餐成本。']]],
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
