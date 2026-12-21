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
