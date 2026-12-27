"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const compact = matchMedia("(max-width:760px)");
let sync=()=>{};
if ($("#deck")) {
const deck = $("#deck"),
  screenEl = $("#screen"),
  vid = $("#preview"),
  reel = $("#reel"),
  peek = $(".peek");
const reduce = matchMedia("(prefers-reduced-motion:reduce)");
function fit() {
  screenEl.style.transform =
    "scale(" +
    deck.clientWidth / 1500 +
    ") matrix3d(1.032905055062,-.163909707322,0,-.000058306427,.32143165424,1.126454060935,0,.000041497329,0,0,1,0,88.01,472.2,0,1)";
}
new ResizeObserver(fit).observe(deck);
fit();

const scenes = [reel, vid, peek];
const videos = scenes.filter(el => el.tagName === "VIDEO");
const names = videos.length === 3 ? scenes.map(el => el.dataset.name)
  : ["MakMok / 样片精选", "架空推演 / 视频节选", "Dealism Team / 产品"];
if (videos.length === 3) {
  $("#channelName").onclick = () => {
    if (!on) return toggle();
    document.querySelector('[data-film="' + scenes[ch].dataset.key + '"]').click();
  };
}
let ch = document.body.dataset.view === "build" ? 2 : document.body.dataset.view === "gov" ? 1 : 0,
  on = true,
  running = !reduce.matches,
  rate = 1,
  vis = true,
  osdTimer;
function note(t) {
  clearTimeout(osdTimer);
  $("#osd").textContent = t;
  $("#osd").hidden = false;
  osdTimer = setTimeout(() => ($("#osd").hidden = true), 1100);
}
sync = function() {
  const moving = running && on;
  scenes.forEach((el, i) => (el.hidden = i !== ch));
  screenEl.classList.toggle("off", !on);
  $("#channelName").textContent = on ? names[ch] : "播放器已关闭";
  $("#status use").setAttribute("href", moving ? "#pause" : "#play");
  ["#pressScreen", "#status", "#control-play"].forEach((s) =>
    $(s)?.setAttribute("aria-label", moving ? "暂停播放器" : "播放"),
  );
  for (const media of videos) {
    if (moving && !media.hidden && vis && !document.hidden && !document.querySelector("#cinema[open]")) {
      media.playbackRate = rate;
      media.play().catch(() => {
        if (
          !media.hidden &&
          media.paused &&
          vis &&
          running &&
          !document.hidden &&
          !document.querySelector("#cinema[open]")
        ) {
          running = false;
          sync();
        }
      });
    } else media.pause();
  }
  $$(".pchart i").forEach((el) => (el.style.animationPlayState = moving ? "running" : "paused"));
}
function change(d) {
  ch = (ch + d + 3) % 3;
  on = true;
  running = !reduce.matches;
  sync();
}
function toggle() {
  running = !on || !running;
  on = true;
  sync();
}
function speed(x) {
  rate = Math.max(0.5, Math.min(2, rate + x));
  on = running = true;
  sync();
  note(rate + "×");
}
$("#pressScreen").onclick = toggle;
$("#status").onclick = toggle;
$$("[data-switch]").forEach((btn) => (btn.onclick = () => change(Number(btn.dataset.switch))));
if ($(".pchart")) $(".pchart").innerHTML = [22, 41, 31, 55, 39, 64, 52, 73, 82, 57, 93, 74, 99, 90, 100]
  .map((v, i) => '<i style="height:' + v + "%;animation-delay:-" + i * 123 + 'ms"></i>')
  .join("");
const keys = [
  ["play", 1174, 605, "播放", toggle, 112],
  ["prev", 1100, 611, "上一频道", () => change(-1)],
  ["next", 1254, 593, "下一频道", () => change(1)],
  ["faster", 1158, 525, "提高播放速度", () => speed(0.25)],
  ["slower", 1196, 679, "降低播放速度", () => speed(-0.25)],
  [
    "stop",
    1168,
    762,
    "停止播放",
    () => {
      running = false;
      videos.forEach(el => el.currentTime = 0);
      sync();
    },
  ],
  ["menu", 1262, 752, "作品目录", () => ($("#projects") || $("#films")).scrollIntoView()],
  [
    "power",
    1131,
    351,
    "开关电源",
    () => {
      on = !on;
      sync();
    },
    120,
  ],
];
for (const [key, x, y, title, fn, w = 77] of keys) {
  const btn = document.createElement("button");
  btn.style.cssText =
    "left:" +
    x / 15 +
    "%;top:" +
    y / 12.5 +
    "%;width:" +
    w / 15 +
    "%;height:" +
    (key === "power" ? 5 : w / 12.5) +
    "%";
  btn.setAttribute("aria-label", title);
  btn.title = title;
  btn.id = "control-" + key;
  btn.onclick = fn;
  $("#keys").appendChild(btn);
}
new IntersectionObserver(([e]) => {
  vis = e.isIntersecting;
  sync();
}).observe(deck);
document.addEventListener("visibilitychange", sync);
sync();
}
const view = document.body.dataset.view,
  home = document.body.dataset.base,
  url = document.body.dataset.url;
const anchor = (u, l) =>
  '<a class="external" rel="noopener noreferrer" target="_blank" href="' + u + '">' + l + " ↗</a>";
const cases = [
  {
    name: "Instagram Automation",
    job: "从问价评论到第一条私信",
    text: "商家只想接住评论里的问价。我把第一版做成开场模板，让商家填关键词和首条私信，等顾客点按钮再继续。Inbox 保留原会话，便于判断是规则没触发，还是顾客没回复。",
    link: '<a href="'+home+'resume/#cv-instagram">看激活与次周运行 →</a>' +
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
        "双人帐篷一天 128 元。需要看营地空位吗？",
        "顾客点击「查空位」后，Agent 继续确认入住日期。",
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
    link: '<a href="'+home+'resume/#cv-agency">看实际采用情况 →</a>' +
      anchor("https://dealism.ai/team", "Team 官网") +
      anchor("https://dealism.ai/help/dealism-team-version-guide", "操作指南"),
    question: "下发成功后，规则真的在工作吗？",
    hint: "跟着露营活动的两个达人账号，检查每一步留下的记录。",
    tabs: ["规则下发", "实际运行", "跨周运行"],
    title: "活动复盘 · 接收账号",
    items: [
      ["亲子号和户外号都收到了活动规则的副本。","两份规则已送达","分别核对帖子和话术。规则送到后，还要由达人启用。"],
      ["两个账号都收到问价评论，并成功发出了开场私信。","首周都有实际接待","按账号核对发出私信的规则，排除其他活动的触发记录。"],
      ["次周只有户外号再次触发了这次下发的规则。","哪位达人还在用？","先查亲子号的帖子是否还有新问价。没有触发记录，可能是没有新咨询，也可能是规则被停用。"]
    ],
  },
  {
    name: "商业化改造",
    job: "新客会买吗，老客会续吗，收入增加了吗？",
    text: "涨价后付费率回落，我把试用价值和价格门槛分开排查，按任务成本提出分层建议。落地计量和权益迁移后，我用不同人群、周期和币种复核了三项结果。",
    link: '<a href="'+home+'resume/#cv-credits">读完整商业化复盘 →</a>'+anchor("https://dealism.ai/help/understand-dealism-credits", "积分说明"),
    question: "迁移前后，哪些结果经得起复查？",
    hint: "6 月接手，7 月调整计费系数，8 月分批迁移。选择一项结果查看比较方法。",
    tabs: ["付费转化","月付续费","订阅净收款"],
    title: "经营复盘",
    items: [
      ["7 月与 9 月外部注册组的两周首订均约 0.5%。8 月分批迁移，样本较小。单看迁移月峰值会夸大改善。","首次订阅没有持续上升","下次我会在试用期内展示已接待的有效咨询，比较新客实际付款和退款。"],
      ["单渠道同一订阅到期续扣约 44% → 58%，首次续扣约 50% → 52%。后期样本中已续过费的订阅占比更高。","首个续费周期变化较小","仅看首次订阅后的下一次扣款，差距明显缩小。还需要检验不同的扣款重试时间。"],
      ["9 月对比 7 月，外部账号订阅净收款中，雷亚尔约增 9%，美元约降 50%。把全部生产订单纳入，雷亚尔也约降 3%。","无法确认整体增收","我会优先复查账号范围和渠道变化。加量包单列，不同币种未经折算不能直接相加。"]
    ],
  },
  {
    name: "AIUGC",
    job: "数字人生产与多语种工作流",
    text: "同一条口播要覆盖不同市场。我开发了数字人生产工具和运营看板，让团队可以切换脚本、配音和画面，保留不同语种版本的对应关系。",
    link: '<a href="'+home+'resume/#cv-studio">看 AIUGC 工具介绍 →</a>',
    question: "同一段口播，如何适配三个市场？",
    hint: "切换语种，查看台词、配音与交付前的检查项。",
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
    link: '<a href="'+home+'resume/#cv-evaluation">看实测与误判 →</a><a href="'+home+'product/#agent">运行老客跟进用例 →</a>'+anchor("https://dealism.ai/products/dealonca","DealOnca 官网"),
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
    link:'<a href="'+home+'resume/#cv-outreach">看筛选与发送记录 →</a>',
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
    job: "高分方案为什么没被选中？",
    text: "我用同一批多轮对话对比客服策略。积极转人工的版本平均分更高，却把有答案的商品问题也交给了销售。改为先查依据和权限后，商品问答表现回升，该转人工的场景却更容易被漏掉。我的放行条件是先单独复核投诉与退款等高风险场景。",
    link: '<a href="'+home+'resume/#cv-benchmark">看三版对照数据 →</a>'+anchor("https://dealism.ai/products/ai-agent","销售 Agent 产品页"),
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
const flowStates = [
  ["品牌活动","待接入","机构为山野露营建项目，把同一条邀请链接发给亲子达人和户外达人。","发出项目邀请"],
  ["亲子号与户外号","待授权","两位达人已注册，仍需各自授权 Instagram。机构无需索要账号密码。","模拟达人授权"],
  ["两个达人账号","已接入","机构分发统一的品牌知识和接待规则。达人核对帖子、改好各自的开场白后启用。","查看活动复盘"],
  ["品牌报告","只读分享","搭帐教程评论更多，装备测评的商品链接点击更多。下次若要引导访问，建议优先测试测评内容。","从头体验"]
];
let flow = 0;
function setFlow(i) {
  flow = i;
  const [who, status, copy, btn] = flowStates[i];
  $("#flow").innerHTML = `<div class="flow-row"><b>${who}</b><span>${status}</span></div><p>${copy}</p>`;
  $("#step").textContent = btn;
}
if ($("#step")) {
$("#step").onclick = () => setFlow((flow + 1) % flowStates.length);
$("#reset").onclick = () => setFlow(0);
setFlow(0);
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
$("#share-page").onclick = () => {
  const target = /^#(?:file-|module-|case[0-6]|job-|cv-|agent$|metrics$|about$|projects$|minip$|notes$|films$|channel$|build$|gov$)/.test(location.hash);
  copy(url + (target ? location.hash : ""));
};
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

// Demonstration only. The two cohorts and all counts below are fictional.
const demoGroups = [
  {
    rows:[["首周授权",400,400,1000,1000],["授权后建规则",160,280,400,400],["建规则后成功执行",120,210,160,280],["注册到首周激活",120,210,1000,1000]],
    why:"两组差距集中在授权后建规则。先检查模板选择和首条规则的配置路径。"
  },
  {
    rows:[["次周再次运行",60,105,120,210]],
    why:"次周运行的账号更多，持续运行率仍为 50%。增长来自首周激活规模扩大。"
  },
  {
    rows:[["两周内到达收银台",40,60,1000,1000],["到达后首次实付",20,20,40,60],["注册到首次实付",20,20,1000,1000]],
    why:"结账完成率从 50% 降到 33.3%。我会先按渠道和国家拆分，看相似客群的支付失败率是否也上升。"
  }
];
function showMetrics(i) {
  $$("#metric-switch button").forEach((b,n) => b.setAttribute("aria-pressed", n===i));
  const { rows, why } = demoGroups[i];
  if ($("#metric-note")) $("#metric-note").textContent = $$("#metric-switch button")[i].title;
  const intro = $(".labintro p");
  intro.textContent = ["授权比例一样，为什么有更多人跑通了第一条规则？","运行账号增加后，还要看原来的规则有没有继续工作。","在这组模拟数据里，到达收银台的账号变多，首次实付人数却持平。"][i];
  $("#chart").innerHTML = rows.map(([label,a,b,x,y])=>{
    const bar=(num,total)=> {
      const pct = Math.round(1000*num/total)/10;
      return '<div><i style="width:'+pct+'%"></i><b>'+pct+'%</b><small>'+num+' / '+total+'</small></div>';
    };
    return '<div class="barpair"><span>'+label+'</span>'+bar(a,x)+bar(b,y)+'</div>';
  }).join("");
  $("#inference").textContent=why;
}
$$("#metric-switch button").forEach((b,n)=>b.onclick=()=>showMetrics(n));
if ($("#chart")) showMetrics(2);
function showSection() {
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
    [/^(case[0-6]$|module-|projects$|metrics$|agent$)/, "product/"],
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
