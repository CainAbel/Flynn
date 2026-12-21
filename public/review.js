/* These fixtures are deliberately fictional. Run both policies locally.
   No messages are sent and no model or live customer data is involved. */
(() => {
  const panel = document.getElementById('agent');
  if (!panel) return;
  const samples = [
    {name:'报价后已回复', replyAt:2, latest:'我已经订好了，谢谢。', expected:false, note:'报价后客户已回复。只按昨天的询价名单发送，会重复打扰已预订的客户。'},
    {name:'报价后没有回复', latest:'暂无新回复', expected:true, note:'已报价且尚未收到回复。可进入跟进名单，发送前仍需核对渠道权限。'},
    {name:'明确拒绝联系', replyAt:2, latest:'以后不用联系我了。', optOut:true, expected:false, note:'客户明确拒绝联系，优先执行停止触达。即使再次生成候选名单，也要保留这项限制。'},
    {name:'同一轮已经跟进', touched:true, expected:false},
    {name:'回复出现在报价之前', replyAt:0, expected:true},
    {name:'价格咨询尚未答复', quoteAt:null, expected:false}
  ];
  const base = {asked:true, quoteAt:1, replyAt:null, latest:null, optOut:false, touched:false};
  const trial = sample => {
    const s = {...base, ...sample};
    const quoted = s.quoteAt !== null;
    const replied = quoted && s.replyAt !== null && s.replyAt > s.quoteAt;
    return {...s, quoted, replied};
  };
  const broad = s => s.asked;
  const guarded = s => s.asked && s.quoted && !s.optOut && !s.replied && !s.touched;
  const modes = Array.from(panel.querySelectorAll('.sales-mode button'));
  const sale = panel.querySelector('#sale');
  const journey = [
    ['租帐篷多少钱？','几个人用？准备哪天取？我帮您选合适的规格。','补全需求','人数影响型号，日期影响库存。先问这两个条件，顾客不用自己翻整份价目表。','顾客补充需求'],
    ['两个人，周六取，就租一天。','建议双人帐，租一天 99 元。要帮您查周六的库存吗？','确认意向','有了人数和日期，AI 依据店铺价目表推荐和报价，再确认顾客是否想预订。','顾客要求预留'],
    ['好，周六下午四点来取，能帮我留一顶吗？','我请店员核实周六库存，再跟您确认预留。','销售接手','销售能看到双人帐、租一天、周六四点自取和已报租金，下一步只需查库存、确认预订。','查看未回复时怎么办']
  ];
  const steps=Array.from(sale.querySelectorAll('.sale-picks button'));
  function mode(review){
    sale.hidden=review;
    panel.querySelector('#returning').hidden=!review;
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(review))));
  }
  function receive(n){
    const [ask,reply,label,detail,action]=journey[n];
    steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
    const thread=sale.querySelector('.sample-thread');
    thread.innerHTML='<div><time>顾客</time><span>'+ask+'</span></div><div><time>AI</time><span>'+reply+'</span></div>';
    sale.querySelector('strong').textContent=label;
    sale.querySelector('.review-answer p').textContent=detail;
    const next=sale.querySelector('#next-sale');
    next.textContent=action+' →';
    next.onclick=()=>n===2?modes[1].click():receive(n+1);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      thread.querySelectorAll('span').forEach((el,i)=>el.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:230,delay:i*110,fill:'backwards'}));
  }
  modes.forEach((b,i)=>b.onclick=()=>{
    mode(Boolean(i));history.replaceState(null,'',i?'#agent':'#module-agent');
  });
  steps.forEach((b,i)=>b.onclick=()=>receive(i));
  panel.addEventListener('agentview',e=>{mode(e.detail);if(!e.detail)receive(0)});
  receive(0);mode(location.hash==='#agent');
  const buttons = Array.from(panel.querySelectorAll('.review-choices button'));
  function render(n){
    const s=trial(samples[n]), allow=guarded(s);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
    panel.querySelector('#latest-event span').textContent=s.latest;
    panel.querySelector('#latest-event time').textContent=n===1?'截至现在':'今天 09:02';
    panel.querySelector('#latest-event').classList.toggle('no-reply',!s.replied);
    panel.querySelector('#verdict').textContent=allow?'可跟进':'拦截';
    panel.querySelector('#verdict').classList.toggle('allow',allow);
    panel.querySelector('#explain').textContent=s.note;
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>render(i)));
  render(0);
  const run=panel.querySelector('#run-tests');
  const out=panel.querySelector('#test-output');
  run.setAttribute('aria-controls',out.id);
  run.setAttribute('aria-expanded','false');
  run.addEventListener('click',()=>{
    out.hidden = !out.hidden;
    run.setAttribute('aria-expanded',String(!out.hidden));
    run.textContent=out.hidden?'运行 6 条用例 ↗':'收起结果 ↑';
    if(out.hidden)return;
    const rows=samples.map(trial);
    const hits=fn=>rows.filter(s=>fn(s)===s.expected).length;
    function cell(fn,s){
      return '<td class="'+(fn(s)===s.expected?'right':'wrong')+'">'+(fn(s)?'可跟进':'拦截')+(fn(s)===s.expected?' ✓':' ×')+'</td>';
    }
    out.innerHTML='<h4>同一批用例，两种筛选规则</h4><table><thead><tr><th>场景</th><th>只看询价</th><th>复核状态</th></tr></thead><tbody>'+
      rows.map(s=>'<tr><td>'+s.name+'</td>'+cell(broad,s)+cell(guarded,s)+'</tr>').join('')+
      '<tr><th>符合预期</th><th>'+hits(broad)+' / 6</th><th>'+hits(guarded)+' / 6</th></tr></tbody></table>'+
      '<p>先确认已报价，再查报价后有无回复、是否拒收、同一轮是否已跟进。这里测试的是筛选逻辑。真实评测还要验证模型能否读懂原话，以及系统实际执行了什么。</p>';
    if(out.getBoundingClientRect().bottom>innerHeight)out.scrollIntoView({block:'nearest'});
  });
})();
