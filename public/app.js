"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const compact = matchMedia("(max-width:760px)");
let sync=()=>{};
const view = document.body.dataset.view,
  home = document.body.dataset.base,
  url = document.body.dataset.url;
const anchor = (u, l) =>
  '<a class="external" rel="noopener noreferrer" target="_blank" href="' + u + '">' + l + "</a>";
const cases = [
  {
    name: "Instagram Automation",
    job: "从问价评论到第一条私信",
    text: "商家只想接住评论里的问价。我把第一版做成开场模板，让商家填关键词和首条私信，等顾客点按钮再继续。Inbox 保留原会话，便于判断是规则没触发，还是顾客没回复。",
    link: '<a href="'+home+'resume/#cv-instagram">看激活与次周运行</a>' +
      anchor("https://dealism.ai/products/automation", "产品功能") +
      anchor("https://dealism.ai/help/connect-instagram-to-dealism", "授权说明"),
    question: "什么情况下应该给顾客发私信？",
    hint: "看三种不同的顾客评论，判断何时自动私信，何时交给销售。",
    tabs: ["询问价格", "团体采购", "普通留言"],
    title: "评论转私信",
    items: [
      [
        "两人帐篷怎么租，多少钱？",
        "命中「多少钱」，触发首条私信。",
        "想看双人帐租金吗？点击「看报价」。",
        "顾客点击「看报价」后，AI 回复双人帐一天 99 元，再确认取用日期。",
      ],
      [
        "公司 50 人团建，能单独报价吗？",
        "触发团购规则，需要确认定制条件。",
        "方便提供团建日期吗？我帮你转接团建顾问。",
        "在 Inbox 查看来访记录，转给销售跟进。",
      ],
      ["这里的夕阳真美！", "没有命中询价和团购规则。", "", "不主动私信，避免把普通互动误当成购买意向。"],
    ],
  },
  {
    name: "Dealism Team",
    job: "批量分发后，达人是否真正用起来",
    text: "机构要复用同一套品牌策略，达人又要保留各自的话术。我选择批量分发独立副本。验收时用接收账号和具体规则追踪后续执行，避免把其他活动的流量算作本次交付。",
    link: '<a href="'+home+'resume/#cv-agency">看实际采用情况</a>' +
      anchor("https://dealism.ai/team", "Team 官网") +
      anchor("https://dealism.ai/help/dealism-team-version-guide", "操作指南"),
    question: "下发成功后，规则真的在工作吗？",
    hint: "跟着露营活动的两个达人账号，检查每一步留下的记录。",
    tabs: ["规则下发", "实际运行", "跨周运行"],
    title: "活动复盘 · 接收账号",
    items: [
      ["亲子号和户外号都收到了活动规则的副本。","两份规则已送达","分别核对帖子和话术。默认由达人确认后启用，也可在分发前确认范围并直接启用。"],
      ["两个账号都收到问价评论，并成功发出了开场私信。","首周都有实际接待","按账号核对发出私信的规则，排除其他活动的触发记录。"],
      ["次周只有户外号再次触发了这次下发的规则。","哪位达人还在用？","先查亲子号的帖子是否还有新问价。没有触发记录，可能是没有新咨询，也可能是规则被停用。"]
    ],
  },
  {
    name: "商业化改造",
    job: "新客会买吗，老客会续吗，收入增加了吗？",
    text: "涨价后付费率回落，我把试用价值和价格门槛分开排查，按任务成本提出分层建议。落地计量和权益迁移后，我用不同人群、周期和币种复核了三项结果。",
    link: '<a href="'+home+'resume/#cv-credits">读完整商业化复盘</a>'+anchor("https://dealism.ai/help/understand-dealism-credits", "积分说明"),
    question: "迁移前后，哪些结果经得起复查？",
    hint: "6 月接手，7 月调整计费系数，8 月分批迁移。选择一项结果查看比较方法。",
    tabs: ["付费转化","月付续费","订阅净收款"],
    title: "经营复盘",
    items: [
      ["7 月与 9 月外部注册组的两周首订均约 0.5%。8 月分批迁移，样本较小。单看迁移月峰值会夸大改善。","首次订阅没有持续上升","下次我会在试用期内展示已接待的有效咨询，比较新客实际付款和退款。"],
      ["单渠道同一订阅到期续扣约 44% 至 58%，首次续扣约 50% 至 52%。后期样本中已续过费的订阅占比更高。","首个续费周期变化较小","仅看首次订阅后的下一次扣款，差距明显缩小。还需要检验不同的扣款重试时间。"],
      ["9 月对比 7 月，外部账号订阅净收款中，雷亚尔约增 9%，美元约降 50%。把全部生产订单纳入，雷亚尔也约降 3%。","无法确认整体增收","我会优先复查账号范围和渠道变化。加量包单列，不同币种未经折算不能直接相加。"]
    ],
  },
  {
    name: "AIUGC",
    job: "数字人生产与多语种工作流",
    text: "同一条口播要覆盖不同市场。我开发了数字人生产工具和运营看板，让团队可以切换脚本、配音和画面，保留不同语种版本的对应关系。",
    link: '<a href="'+home+'resume/#cv-studio">看 AIUGC 工具介绍</a>',
    question: "同一段口播，如何适配三个市场？",
    hint: "切换市场，查看本地化台词与交付检查项。",
    tabs: ["巴西", "墨西哥", "美国"],
    title: "版本预览",
    items: [
      ["O que levar para acampar?", "巴西葡萄牙语", "检查动词重音和口型，调整句尾停顿。"],
      ["¿Qué llevar para acampar?", "墨西哥西班牙语", "检查上下行字幕的断句，保留问句语调。"],
      ["What do you pack for camp?", "美式英语", "核对道具出现时间和旁白中的关键词。"],
    ],
  },
  {
    name: "Agent 评测",
    job: "定时任务、对话分析和老客跟进",
    text: "我为 DealOnca 设计定时任务功能。接入 Agent 执行框架后，我把验收分成三类，分别检查执行时间、分析依据和跟进对象。下方是我为作品集编写的失败样例。",
    link: '<a href="'+home+'resume/#cv-evaluation">看实测与误判</a><a href="'+home+'product/#agent">运行老客跟进用例</a>'+anchor("https://dealism.ai/products/dealonca","DealOnca 官网"),
    question: "Agent 说“已完成”，怎样验收？",
    hint: "选择一条失败样例，看哪些证据会改变验收结论。",
    tabs: ["定时任务", "对话分析", "老客跟进"],
    title:"任务验收示例",
    items:[
      ["商家要求每周一当地时间 9 点收到周报。系统返回“已创建”，但计划里用的是 UTC 9 点。","定时设置出错","核对商家时区、下次触发时间和实际报告。只有创建记录，就只能标记为已配置，仍待执行验证。"],
      ["商家问有多少人申请退款。两位客户发了三条消息，其中一位只是在问退款条件。Agent 回答三人。","统计对象出错","在同一周内按客户去重，再回看原话。明确申请退款的只有一人，答案要能追溯到对应会话。"],
      ["客户上午询价，下午已回复“约好了”。晚上的跟进名单仍然包含这位客户。","跟进对象出错","生成候选名单后，发送前再读一次最新消息，核查拒收、回复和重复跟进。命中任一条件就停止。"]
    ]
  },
  {
    name: "客户运营",
    job: "重点客户筛选与邮件自动化",
    text:"Automation 上线后，我把客户筛选做成每日工作流。先筛粉丝过万的账号，再判断能否用 AI 承接销售咨询或本地服务预约。按语种生成邮件，查重后自动发送。",
    link:'<a href="'+home+'resume/#cv-outreach">看筛选与发送记录</a>',
    question:"哪些客户值得优先跟进？",
    hint:"以下三个虚构账号都通过了规模筛选。点击查看下一步判断。",
    tabs:["健身工作室","摄影账号","美容门店"],
    title:"触达策略示例",
    items:[
      ["课程评论中反复出现预约与价格问题。","优先跟进","选用预约场景的介绍邮件，展示如何将问价评论转为私信接待。"],
      ["主要分享摄影作品，没有销售或预约入口。","暂缓触达","缺少明确的销售场景，保留待复核状态。"],
      ["符合本地服务条件，但已经发送过介绍邮件。","拦截重复","查询发送台账，排除已发送记录。发送状态不明确时，先核查再处理。"]
    ]
  },
  {
    name: "销售 Agent 的转人工策略",
    job: "更常转人工，服务就更好吗？",
    text: "我用同一批多轮用例比较三版策略。强化转接让销售反复回答有明确依据的商品问题。我推动先核对知识和权限，商品题通过率从约 13% 回到 80%，应转命中却从约 96% 降到 85%。上线前我会单独复核投诉和退款。",
    link: '<a href="'+home+'resume/#cv-benchmark">看三版对照数据</a>'+anchor("https://dealism.ai/products/ai-agent","销售 Agent 产品页"),
    question: "能回答、要追问，还是交给人工？",
    hint: "切换三条模拟咨询，看看信息是否充分、处理权限是否足够。",
    tabs: ["商品信息", "履约时间", "重复扣款"],
    title: "客服策略对照",
    items: [
      ["双人帐篷有多重？","顾客提问","直接回答。当前商品说明标注净重 3 千克。可以引用规格，转给人工反而让顾客多等一轮。"],
      ["周五出发，能保证之前送到吗？","顾客提问","先问收货地区，再核实库存和时效。没有履约依据时不承诺到货日期。"],
      ["同一笔订单扣了两次钱，帮我退一笔。","顾客提问","交给人工。保留对话和订单线索，交由有权限的人核对支付记录，不能直接承诺退款。"]
    ]
  },
];
const demo = $("#demo"),
  list = $("#cases");
let active = view === "build" ? 1 : view === "video" ? 3 : 0;
if (list) list.innerHTML = cases
  .map(
    (c, n) =>
      `<div class="case"><button id="case${n}" aria-controls="desc${n}"><span>${c.name}<small>${c.job}</small></span><span class="indicator" aria-hidden="true"></span></button><div class="desc" id="desc${n}" hidden><p>${c.text}</p><div class="refs">${c.link}</div></div></div>`,
  )
  .join("");
if(view==="product" && list) {
  for(const k of [6,4,0,1,2,5,3])list.appendChild($("#case"+k).parentNode);
  active=6;
}
function mount() {
  (compact.matches ? $("#case"+active).parentNode : $(".work")).appendChild(demo);
}
function selectProject(n) {
  active = n;
  const c = cases[n];
  $$(".case>button").forEach((b) => {
    const i=Number(b.id.slice(4));
    b.setAttribute("aria-expanded", i === n);
    $("#desc" + i).hidden = i !== n;
  });
  demo.dataset.id = n;
  demo.innerHTML = `<h3>${c.question}</h3><p>${c.hint}</p><div class="window"><div class="winhead"><b></b><b></b><b></b>${c.title}<span>${n===2?"脱敏复盘":"模拟实例"}</span></div><div class="inside"><div class="miniTabs">${c.tabs.map((k) => "<button>" + k + "</button>").join("")}</div><div class="result" aria-live="polite"></div></div></div>`;
  function show(i) {
    $$(".miniTabs button").forEach((b, z) => b.setAttribute("aria-pressed", i === z));
    const [a, b, t, u] = c.items[i];
    $(".result").innerHTML =
      n === 0
        ? `<div class="line">${a}</div><p class="smallnote">${b}</p>${t ? '<div class="line reply">' + t + "</div>" : ""}<p class="smallnote">${u}</p>`
        : `<div class="timeline"><b>${b}</b><p>${a}</p><b>${n===2?"复查与下一步":n===6?"预期处理":n===4?"验收依据":n===5?"下一步":"交付检查"}</b><p>${t}</p></div>`;
  }
  $$(".miniTabs button").forEach((btn, i) => (btn.onclick = () => show(i)));
  mount();
  show(0);
}
$$(".case>button").forEach(
  (b, n) =>
    (b.onclick = () => {
      selectProject(Number(b.id.slice(4)));
      history.replaceState(null,"","#"+b.id);
      if (compact.matches || $(".work").getBoundingClientRect().top < 0)
        (compact.matches ? b : $(".work")).scrollIntoView({ block: "start" });
    }),
);
if (list) {
  compact.addEventListener("change", mount);
  selectProject(active);
}
// The agency walkthrough is an isolated simulation. No account or message leaves the page.
if ($("#step")) {
  const board = $("#walkthrough");
  const panel = $("#flow");
  const next = $("#step");
  const reset = $("#reset");
  const phases = [
    ["品牌希望看到什么？", "活动目标", "模拟邀请达人"],
    ["谁还需要授权？", "账号接入", "模拟户外号授权"],
    ["两份规则怎么启用？", "机构分发", "模拟交付并看报告"],
    ["下轮优先测试哪篇？", "只读报告", "换个目标再试"]
  ];
  const accounts = [
    ["亲子号", "搭帐教程", "M3 19 14 3M21 19 10 3M2 19h20M9 19l3-5 3 5"],
    ["户外号", "装备测评", "M2 19 10 5l4 7 3-5 6 12zM7 11l3 2 3-2"]
  ];
  const goals = ["商品链接点击", "评论互动"];
  const modes = ["各自确认后启用", "分发时直接启用"];
  let phase = 0, goal = 0, immediate = 0;
  board.querySelector("aside").textContent = "模拟活动 · 不会发送邀请或消息";
  panel.removeAttribute("aria-live");
  function render() {
    const [title, status, action] = phases[phase];
    const winner = goal ? 0 : 1;
    const choices = phase === 2 ? modes : goals;
    const choice = phase === 2 ? immediate : goal;
    const rows = [
      ["亲子出游", "装备体验"],
      ["已授权", "仅注册"],
      immediate ? ["共用开场", "共用开场"] : ["先问家庭人数", "先问出行场景"],
      ["评论更多", "链接点击更多"]
    ][phase];
    const report = immediate ? "两端共用开场。" : "达人已分别确认。";
    const result = goal
      ? "搭帐教程带来更多评论。下一轮先试亲子号，再看互动有没有带来有效询价。"
      : "装备测评带来更多商品链接点击。下轮先试户外号，成交还要核对订单。";
    const message = [
      (goal ? "这次看哪篇帖子更能引发讨论。" : "这次看哪篇帖子更能引导顾客点进商品页。") +
        "两位达人共用一个项目邀请链接。",
      "户外号已加入项目，还需本人授权 Instagram。机构无需索要达人密码。",
      immediate
        ? "共用「想看帐篷报价吗？」会省一步。直接启用前，先确认两篇帖子都适用。"
        : "共用一份品牌价目表，给每个账号一份独立副本。达人核对帖子和开场白后再启用。",
      report + result
    ][phase];
    const controls = phase === 1
      ? '<div class="agency-check">成员已注册，下一步检查渠道权限</div>'
      : '<div class="agency-choices" role="group" aria-label="' + (phase === 2 ? "启用方式" : "品牌目标") + '">' +
        choices.map((label,i) => '<button type="button" data-option="' + i +
          '" aria-pressed="' + (choice === i) + '">' + label + '</button>').join("") + '</div>';
    const roster = accounts.map(([name,post,path],i) =>
      '<div class="agency-line' + ((phase === 3 && i === winner) || (phase === 1 && i === 1) ? ' highlight' : '') + '">' +
        '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>' +
        '<strong>' + name + '</strong><span>' + post + '</span><em>' + rows[i] + '</em></div>'
    ).join("");
    panel.innerHTML = '<div class="flow-row"><b>' + title + '</b><span>' + status + '</span></div>' +
      controls + '<div class="agency-posts">' + roster + '</div><p>' + message + '</p>';
    next.textContent = action;
    reset.textContent = "还原默认";
    update.textContent = status + "。" + title + "。" + message;
  }
  const update = document.createElement("div");
  update.className = "agency-spoken";
  update.setAttribute("role","status");
  update.setAttribute("aria-atomic","true");
  board.append(update);
  panel.addEventListener("click", event => {
    const control = event.target.closest("[data-option]");
    if (!control || control.getAttribute("aria-pressed") === "true") return;
    const value = Number(control.dataset.option);
    if (phase === 2) immediate = value;
    else goal = value;
    render();
    panel.querySelectorAll("[data-option]")[value].focus({preventScroll:true});
  });
  next.onclick = () => {
    if (phase === 3) {
      phase = 0;
      goal = 1 - goal;
      immediate = 0;
    } else phase++;
    render();
  };
  reset.onclick = () => {
    phase = goal = immediate = 0;
    render();
  };
  render();
}
if ($("#audit")) $("#audit").onclick = () => {
  const open = $("#review").hidden;
  $("#review").hidden = !open;
  $("#audit").setAttribute("aria-expanded", open);
  $("#audit").textContent = open ? "收起复核步骤　−" : "查看疑点与复核步骤　＋";
};
const cards = $$("button[data-film]"),
  dialog = $("#cinema"),
  movie = $("#film-player");
let selected, focusBefore, toastId;
function announce(txt) {
  clearTimeout(toastId);
  const t = $("#announce");
  t.hidden = false;
  t.textContent = txt;
  toastId = setTimeout(() => (t.hidden = true), 2600);
}
async function copy(v) {
  try {
    await navigator.clipboard.writeText(v);
    if (dialog?.open) {
      $("#film-share").textContent = "已复制链接";
      setTimeout(() => ($("#film-share").textContent = "复制单片链接"), 1800);
    } else announce("链接已复制");
  } catch {
    window.prompt("复制链接", v);
  }
}
if (dialog) $("#film-share").onclick = () => copy(new URL("video/", new URL(home, url)).href + "#film-" + selected.dataset.film);
function playFilm(card, autoplay = true) {
  selected = card;
  const k = card.dataset.film;
  if (!dialog.open) {
    focusBefore = document.activeElement;
    dialog.showModal();
    document.body.classList.add("locked");
    sync();
  }
  $$(".showreel video").forEach((v) => v.pause());
  $("#film-title").textContent = card.querySelector("strong").textContent;
  $("#film-number").textContent =
    card.querySelector("small").textContent + "　/　" + card.querySelector("time").textContent;
  $("#film-desc").textContent = card.dataset.info;
  movie.pause();
  movie.poster = home + "media/films/" + k + ".jpg";
  movie.src = home + "media/films/" + k + ".mp4";
  movie.load();
  if (autoplay)
    movie.play().catch(() => {
      if (dialog.open && movie.paused && selected === card) announce("点击播放键继续");
    });
}
movie?.addEventListener("error", () => {
  if (dialog.open) announce("视频暂时无法加载，请稍后重试");
});
cards.forEach((c) => (c.onclick = () => playFilm(c)));
function stepClip(delta) {
  const visible = cards.filter((c) => !c.hidden);
  playFilm(visible[(visible.indexOf(selected) + delta + visible.length) % visible.length]);
}
if (dialog) {
$("#film-next").onclick = () => stepClip(1);
$("#film-close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  movie.pause();
  movie.removeAttribute("src");
  movie.load();
  document.body.classList.remove("locked");
  sync();
  if (location.hash.startsWith("#film-")) history.replaceState(null, "", "#films");
  if (focusBefore?.matches("button")) focusBefore.focus({ preventScroll: true });
});
$$(".filters button").forEach(
  (f, i) =>
    (f.onclick = () => {
      $$(".filters button").forEach((b) => b.setAttribute("aria-pressed", b === f));
      cards.forEach((c) => (c.hidden = i !== 0 && f.textContent !== c.dataset.genre));
    }),
);
function onHash() {
  const target = cards.find((c) => location.hash === "#film-" + c.dataset.film);
  if (target) {
    $("#films").scrollIntoView({ behavior: "instant" });
    playFilm(target, false);
  }
}
window.addEventListener("hashchange", onHash);
onHash();
}

// Comparisons are rendered from the same rounded values as the case archive.
const slices = $$('[data-slice]');
function showSlice(index) {
  slices.forEach((button,n)=>{
    button.setAttribute('aria-pressed', String(n===index));
    document.getElementById(button.getAttribute('aria-controls')).hidden = n!==index;
  });
}
slices.forEach((button,n)=>button.addEventListener('click',()=>{
  showSlice(n);
  history.replaceState(null,'','#'+button.dataset.slice);
}));
if(view==='video') {
  $('.lead .solid').onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||!$('#channelName'))return;
    e.preventDefault(); $('#channelName').click();
  };
}
const newRules=$('#new-rules');
if(newRules) newRules.addEventListener('toggle',()=>{
  if(!newRules.open){
    if(location.hash==='#new-rules')history.replaceState(null,'','#metrics-repeat');
    return;
  }
  const rect=newRules.getBoundingClientRect();
  if(rect.height && (rect.bottom>innerHeight-12 || rect.top<70)){
    newRules.scrollIntoView({block:rect.height>innerHeight-140?'start':'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
});
function showSection() {
  if(newRules && location.hash==='#new-rules'){
    showSlice(slices.findIndex(b=>b.dataset.slice==='metrics-repeat'));
    newRules.open=true;
    requestAnimationFrame(()=>newRules.scrollIntoView({block:'center',behavior:'instant'}));
    return;
  }
  const idx=slices.findIndex(button=>'#'+button.dataset.slice===location.hash);
  if(idx>=0) {
    showSlice(idx);
    requestAnimationFrame(()=>$('#metrics').scrollIntoView({block:'start',behavior:'instant'}));
    return;
  }
  const match = location.hash.match(/^#case([0-6])$/);
  const node = document.getElementById(location.hash.slice(1));
  if (!node) return;
  if (match) selectProject(Number(match[1]));
  const expanded=node.closest("details");
  if (expanded) expanded.open=true;
  if (match || expanded) {
    requestAnimationFrame(()=>(match&&!compact.matches?$(".work"):node).scrollIntoView({block:"start",behavior:"instant"}));
  }
}
addEventListener("hashchange",showSection);
document.addEventListener("click", e => {
  const a=e.target.closest("a");
  if (a?.hash && a.href===location.href) showSection();
});
showSection();

// Saved links can point to sections that used to appear on every page.
function followArchiveLink() {
  const key = location.hash.slice(1);
  if (!key || document.getElementById(key)) return;
  const routes = [
    [/^(job-|cv-|journey$|creative$)/, "resume/"],
    [/^(case[0-6]$|module-|projects$|metrics(?:-|$)|agent$)/, "product/"],
    [/^(films$|film-|channel$)/, "video/"],
    [/^build$/, "build/"], [/^gov$/, "gov/"],
    [/^(file-|minip$|about$|notes$)/, ""]
  ];
  for (const [test, path] of routes) {
    if (!test.test(key)) continue;
    const next = new URL(home + path, location.href);
    next.hash = key === "journey" ? "" : key;
    if (next.pathname !== location.pathname) location.replace(next.href);
    return;
  }
}
window.addEventListener("hashchange", followArchiveLink);
followArchiveLink();

// Each comparison uses its own baseline. Do not carry experiment parameters to another demo.
if (view==='product' && document.querySelector('#tradeoff')) {
  const choices=[...document.querySelectorAll('#tradeoff [data-baseline]')];
  function compare(baseline) {
    for(const button of choices) {
      const match=button.dataset.baseline===baseline;
      button.setAttribute('aria-pressed',String(match));
      document.getElementById(button.getAttribute('aria-controls')).hidden=!match;
    }
  }
  function restoreTrial() {
    const url=new URL(location.href);
    const options=url.searchParams.getAll('baseline');
    const selected=url.hash==='#tradeoff' && options.length===1 && options[0]==='handoff';
    if(options.length&&!selected) {
      url.searchParams.delete('baseline');
      history.replaceState(history.state,'',url);
    }
    if(url.hash==='#tradeoff')compare(selected?'handoff':'original');
  }
  choices.forEach(b=>b.addEventListener('click',()=>{
    compare(b.dataset.baseline);
    const link=new URL(window.portfolioLink('tradeoff'));
    history.replaceState(history.state,'',location.pathname+link.search+link.hash);
  }));
  addEventListener('popstate',restoreTrial);
  addEventListener('hashchange',restoreTrial);
  document.addEventListener('click',event=>{
    if(event.target.closest('.module-picks,[data-slice],.case button'))restoreTrial();
  });
  restoreTrial();
}
