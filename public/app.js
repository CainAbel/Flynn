"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const deck = $("#deck"),
  screenEl = $("#screen"),
  vid = $("#preview"),
  reel = $("#reel"),
  peek = $(".peek");
const compact = matchMedia("(max-width:760px)"),
  reduce = matchMedia("(prefers-reduced-motion:reduce)");
function fit() {
  screenEl.style.transform =
    "scale(" +
    deck.clientWidth / 1500 +
    ") matrix3d(1.032905055062,-.163909707322,0,-.000058306427,.32143165424,1.126454060935,0,.000041497329,0,0,1,0,88.01,472.2,0,1)";
}
new ResizeObserver(fit).observe(deck);
fit();
const names = ["MakMok / 样片精选", "架空推演 / 视频节选", "Dealism Team / 产品"];
const scenes = [reel, vid, peek];
let ch = 0,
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
function sync() {
  const moving = running && on;
  scenes.forEach((el, i) => (el.hidden = i !== ch));
  screenEl.classList.toggle("off", !on);
  $("#channelName").textContent = on ? names[ch] : "播放器已关闭";
  $("#status use").setAttribute("href", moving ? "#pause" : "#play");
  ["#pressScreen", "#status", "#control-play"].forEach((s) =>
    $(s)?.setAttribute("aria-label", moving ? "暂停播放器" : "播放"),
  );
  for (const media of [reel, vid]) {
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
$(".pchart").innerHTML = [22, 41, 31, 55, 39, 64, 52, 73, 82, 57, 93, 74, 99, 90, 100]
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
      reel.currentTime = 0;
      vid.currentTime = 0;
      sync();
    },
  ],
  ["menu", 1262, 752, "产品目录", () => $("#projects").scrollIntoView()],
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
const view = document.body.dataset.view,
  home = document.body.dataset.base,
  url = document.body.dataset.url;
const anchor = (u, l) =>
  '<a class="external" rel="noopener noreferrer" target="_blank" href="' + u + '">' + l + " ↗</a>";
const cases = [
  {
    name: "Instagram Automation",
    job: "首周激活与次周留存",
    text: "商家只想接住评论里的问价。我把第一版做成开场模板，让商家填关键词和首条私信，等顾客点按钮再继续。Inbox 保留原会话，便于判断是规则没触发，还是顾客没回复。",
    link:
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
    job: "从单账号工具到多客户协作",
    text: "营销机构要同时管理多个客户。我以项目组织账号、邀请和授权，把会话与来源关联起来。验证首个项目能否接通，再看客户是否愿意接入第二个账号。",
    link:
      anchor("https://dealism.ai/team", "Team 官网") +
      anchor("https://dealism.ai/help/dealism-team-version-guide", "操作指南"),
    question: "团队在哪一步停下来了？",
    hint: "切换三个阶段，查看示例项目从创建到实际使用的变化。",
    tabs: ["创建项目", "连接账号", "团队复用"],
    title: "项目采用漏斗",
    items: [
      [
        "已创建项目",
        "48 / 48",
        "项目名称填完，团队还不能接待客户。创建后的首个动作是邀请账号管理员。",
        100,
      ],
      [
        "至少一个账号授权",
        "32 / 48",
        "16 个项目还没有授权。将未发出邀请和等待客户确认分开，给出不同的下一步。",
        66.67,
      ],
      [
        "接入多个账号",
        "24 / 32",
        "已有授权的项目中，四分之三接入了多个账号。再检查这些账号是否持续收到并处理会话。",
        75,
      ],
    ],
  },
  {
    name: "积分与支付",
    job: "计费方式改造与巴西本地支付",
    text: "2026 年 6 月，我接手商业化改造，把订阅权益拆为可发放、消耗和补充的积分。支付环节参与接入 Stripe 和 dLocal，让巴西客户能够使用 Pix 付款。",
    link: anchor("https://dealism.ai/", "Dealism 官网"),
    question: "一次结账，什么时候算付费？",
    hint: "对照三种订单状态，区分付款意愿和真实成交。",
    tabs: ["创建订单", "首次实付", "再次付款"],
    title: "巴西 · Pix 结账",
    items: [
      ["等待支付", "订单已创建", "买家打开 Pix 付款码。此时只记录结账意愿，暂不计入付费账号。", 1],
      [
        "支付成功",
        "首次付费 +1",
        "确认首笔正金额支付成功。重复回调按订单去重，退款与净收入分开核对。",
        2,
      ],
      [
        "后续交易",
        "首次付费 +0",
        "同一个账号再次付款。计入后续付费，是否算续订需要继续核对订阅周期。",
        3,
      ],
    ],
  },
  {
    name: "AIUGC",
    job: "数字人生产与多语种工作流",
    text: "同一条口播要覆盖不同市场。我开发了数字人生产工具和运营看板，让团队可以切换脚本、配音和画面，保留不同语种版本的对应关系。",
    link: '<a href="#films">看后续的 MakMok 样片 ↓</a>',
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
    text: "DealOnca 接入 Harness 后，我设计了定时任务功能和三类任务的评测标准。判断一次任务是否完成，需要检查系统产生的实际结果。这里用虚构任务演示我的验收思路。",
    link: "",
    question: "Agent 说“已完成”，怎样验收？",
    hint: "选择一项任务，比较用户要求和需要核查的证据。",
    tabs: ["定时任务", "对话分析", "老客跟进"],
    title:"任务验收示例",
    items:[
      ["每周一上午九点，把上周的客户问题发给我。","用户要求","检查时区、频率和下一次触发时间。到了约定时间，还要核对实际执行记录与产出。"],
      ["过去一周，有多少客户在问退款？","用户要求","固定时间范围，对客户去重，抽查原始会话。区分询问退款条件和已申请退款。"],
      ["提醒上周问过报价且还没回复的客户。","用户要求","先核对候选客户和最后一条消息。排除已回复或明确拒绝的人，再检查是否重复触达。"]
    ]
  },
  {
    name: "客户运营",
    job: "重点客户筛选与邮件自动化",
    text:"Automation 上线后，我把客户筛选做成每日工作流。先筛粉丝过万的账号，再判断能否用 AI 承接销售咨询或本地服务预约。按语种生成邮件，查重后自动发送。",
    link:"",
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
];
const demo = $("#demo"),
  list = $("#cases");
let active = view === "build" ? 1 : view === "video" ? 3 : 0;
list.innerHTML = cases
  .map(
    (c, n) =>
      `<div class="case"><button id="case${n}" aria-controls="desc${n}"><span>${c.name}<small>${c.job}</small></span><span class="indicator" aria-hidden="true"></span></button><div class="desc" id="desc${n}" hidden><p>${c.text}</p><div class="refs">${c.link}</div></div></div>`,
  )
  .join("");
function mount() {
  (compact.matches ? list.children[active] : $(".work")).appendChild(demo);
}
function selectProject(n) {
  active = n;
  const c = cases[n];
  $$(".case>button").forEach((b, i) => {
    b.setAttribute("aria-expanded", i === n);
    $("#desc" + i).hidden = i !== n;
  });
  demo.dataset.id = n;
  demo.innerHTML = `<h3>${c.question}</h3><p>${c.hint}</p><div class="window"><div class="winhead"><b></b><b></b><b></b>${c.title}<span>模拟实例</span></div><div class="inside"><div class="miniTabs">${c.tabs.map((k) => "<button>" + k + "</button>").join("")}</div><div class="result" aria-live="polite"></div></div></div>`;
  function show(i) {
    $$(".miniTabs button").forEach((b, z) => b.setAttribute("aria-pressed", i === z));
    const [a, b, t, u] = c.items[i];
    $(".result").innerHTML =
      n === 0
        ? `<div class="line">${a}</div><p class="smallnote">${b}</p>${t ? '<div class="line reply">' + t + "</div>" : ""}<p class="smallnote">${u}</p>`
        : n === 1
          ? `<p class="smallnote">${a}</p><strong class="metric">${b}</strong><div class="gauge"><i style="width:${u}%"></i></div><p class="smallnote">${t}</p>`
          : n === 2
            ? `<div class="progress">${[1, 2, 3].map((x) => '<i class="' + (x <= u ? "done" : "") + '"></i>').join("")}</div><p class="smallnote">${a}</p><strong class="metric">${b}</strong><p class="smallnote">${t}</p>`
            : `<div class="timeline"><b>${b}</b><p>${a}</p><b>${n===4?"验收依据":n===5?"下一步":"交付检查"}</b><p>${t}</p></div>`;
  }
  $$(".miniTabs button").forEach((btn, i) => (btn.onclick = () => show(i)));
  mount();
  show(0);
}
$$(".case>button").forEach(
  (b, n) =>
    (b.onclick = () => {
      selectProject(n);
      if (compact.matches || $(".work").getBoundingClientRect().top < 0)
        (compact.matches ? b : $(".work")).scrollIntoView({ block: "start" });
    }),
);
compact.addEventListener("change", mount);
selectProject(active);
const flowStates = [
  ["账号 A", "未邀请", "运营先建项目，再邀请客户自行授权。", "生成邀请"],
  ["账号 A", "等待确认", "只向客户申请项目所需的账号授权，保留可查询的接入状态。", "模拟客户授权"],
  [
    "账号 A",
    "已接入",
    "项目可以开始工作。再邀请另一个账号，检验同一项目能否重复使用。",
    "再接入一个账号",
  ],
  [
    "账号 A ＋ 账号 B",
    "已接入",
    "两个账号现在归属同一个项目。运营可以从项目定位到具体账号，继续处理咨询。",
    "从头体验",
  ],
];
let flow = 0;
function setFlow(i) {
  flow = i;
  const [who, status, copy, btn] = flowStates[i];
  $("#flow").innerHTML = `<div class="flow-row"><b>${who}</b><span>${status}</span></div><p>${copy}</p>`;
  $("#step").textContent = btn;
}
$("#step").onclick = () => setFlow((flow + 1) % flowStates.length);
$("#reset").onclick = () => setFlow(0);
setFlow(0);
$("#audit").onclick = () => {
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
    if (dialog.open) {
      $("#film-share").textContent = "已复制链接";
      setTimeout(() => ($("#film-share").textContent = "复制单片链接"), 1800);
    } else announce("链接已复制");
  } catch {
    window.prompt("复制链接", v);
  }
}
$("#share-page").onclick = () => copy(url);
$("#film-share").onclick = () => copy(url + "#film-" + selected.dataset.film);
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
movie.addEventListener("error", () => {
  if (dialog.open) announce("视频暂时无法加载，请稍后重试");
});
cards.forEach((c) => (c.onclick = () => playFilm(c)));
function stepClip(delta) {
  const visible = cards.filter((c) => !c.hidden);
  playFilm(visible[(visible.indexOf(selected) + delta + visible.length) % visible.length]);
}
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

// Demonstration only. The two cohorts and all counts below are fictional.
const demoGroups = [
  {
    rows:[["首周授权",400,400,1000,1000],["授权后建规则",160,280,400,400],["建规则后成功执行",120,210,160,280],["注册到首周激活",120,210,1000,1000]],
    why:"两组授权率相同，建好规则后的执行成功率也相同。差距出在授权到建规则。优先检查模板选择和首条规则的配置路径。"
  },
  {
    rows:[["次周再次运行",60,105,120,210]],
    why:"次周还有规则在运行的账号从 60 增至 105，持续运行率仍是 50%。数量增加来自首周激活规模扩大。判断商家是否回来修改配置，需要另外查看登录与编辑行为。"
  },
  {
    rows:[["两周内到达收银台",40,60,1000,1000],["到达后首次实付",20,20,40,60],["注册到首次实付",20,20,1000,1000]],
    why:"两组均有 20 个账号付费。B 组进入收银台的人更多，完成支付的比例却更低。下一步会按国家、支付方式和失败原因检查流失，另查退款。"
  }
];
function showMetrics(i) {
  $$("#metric-switch button").forEach((b,n) => b.setAttribute("aria-pressed", n===i));
  const { rows, why } = demoGroups[i];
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
showMetrics(0);
function showSection() {
  const match = location.hash.match(/^#case([0-5])$/);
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
