"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const deck = $("#deck"),
  screenEl = $("#screen"),
  vid = $("#preview"),
  lakeCanvas = $("#lake"),
  peek = $(".peek"),
  paint = lake(lakeCanvas);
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
const names = ["杭州日落 / 像素动画", "架空推演 / 视频节选", "Dealism Team / 产品"];
const scenes = [lakeCanvas, vid, peek];
let ch = 0,
  on = true,
  running = !reduce.matches,
  clock = 0,
  rate = 1,
  last = 0,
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
  if (moving && ch === 1 && vis) {
    vid.playbackRate = rate;
    vid.play().catch(() => {
      if (!vid.hidden && vid.paused && vis && running) {
        running = false;
        sync();
      }
    });
  } else vid.pause();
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
      clock = 0;
      paint(0);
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
let nextFrame;
function loop(t) {
  if (!vis) return;
  if (t - last > 40) {
    if (ch === 0 && on && running) {
      clock += Math.min(t - last, 80) * rate;
      paint(clock);
    }
    last = t;
  }
  nextFrame = requestAnimationFrame(loop);
}
paint(0);
sync();
new IntersectionObserver(([e]) => {
  vis = e.isIntersecting;
  cancelAnimationFrame(nextFrame);
  if (vis) nextFrame = requestAnimationFrame(loop);
  sync();
}).observe(deck);
const data = [
  [
    "Dealism Team",
    "独立设计与开发",
    "一家营销机构同时管理多个品牌和创作者。哪条视频引来了咨询？哪个账号还没授权？我把项目、账号、单条内容和收件箱连起来，运营可以从看板追到具体对话。",
    "同一个项目，哪个账号更值得跟进？",
    "切换账号，比较播放量和咨询率，再查看带来咨询的作品。",
    "项目看板",
  ],
  [
    "Dealism",
    "对话 Agent 与商业化",
    "顾客在评论区问价，商家希望及时回复，也要知道什么时候由销售接手。我负责对话 Agent、Inbox、Automation 和支付设计，参与 Stripe 和 dLocal 接入，支持巴西 Pix 支付。",
    "从评论区到收件箱",
    "选一条评论，试试什么情况下触发私信，什么情况下请销售跟进。",
    "销售接待",
  ],
  [
    "AIUGC",
    "内部工具开发",
    "同一条口播要做成多种语言的视频。团队需要知道用哪个数字人、哪一版声音，以及发布后的表现。我开发了数字人生产工具和内容数据看板。",
    "一段口播的制作与复盘",
    "切换目标市场，查看同一条创意如何调整口播、声音和复盘指标。",
    "数字人工作台",
  ],
  [
    "MakMok",
    "Code to Video 样片与工作流",
    "我独立负责样片和制作流程。从热门视频里拆出节奏和镜头，再用代码控制建模、动画、配音与合成。把可变的参数留出来，下一集就能沿用。",
    "改一个参数，画面会怎样？",
    "为本站编写的像素动画示例。切换时间和天气，观察同一套场景如何生成不同版本。",
    "代码动画演示",
  ],
];
const demo = $("#demo"),
  list = $("#cases");
let active = 0,
  choice = 0,
  detailsOpen = false,
  fx = 0;
list.innerHTML = data
  .map(
    ([name, role, desc], i) =>
      '<div class="case"><button id="case' +
      i +
      '" aria-controls="desc' +
      i +
      '"><span>' +
      name +
      "<small>" +
      role +
      '</small></span><span class="indicator" aria-hidden="true"></span></button><div id="desc' +
      i +
      '" class="desc" hidden><p>' +
      desc +
      "</p>" +
      (i === 1
        ? '<a href="https://dealism.ai/" target="_blank" rel="noopener noreferrer">访问产品官网</a>'
        : "") +
      "</div></div>",
  )
  .join("");
function mount() {
  if (compact.matches) list.children[active].appendChild(demo);
  else $(".work").appendChild(demo);
}
function selectProject(n) {
  active = n;
  choice = 0;
  detailsOpen = false;
  $$(".case>button").forEach((b, i) => {
    b.setAttribute("aria-expanded", i === n);
    $("#desc" + i).hidden = i !== n;
  });
  demo.dataset.id = n;
  const d = data[n];
  demo.innerHTML =
    "<h3>" +
    d[3] +
    "</h3><p>" +
    d[4] +
    '</p><div class="window"><div class="winhead"><b></b><b></b><b></b>' +
    d[5] +
    '<span>交互示例</span></div><div class="inside"><div class="miniTabs"></div><div class="result" aria-live="polite"></div></div></div>';
  const variants = [
    ["项目总览", "骑行日记", "湖边周末"],
    ["询问价格", "申请团购", "普通留言"],
    ["巴西", "墨西哥", "美国"],
    ["日落", "夜幕", "雨天"],
  ][n];
  $(".miniTabs").innerHTML = variants.map((v) => "<button>" + v + "</button>").join("");
  $$(".miniTabs button").forEach(
    (b, i) =>
      (b.onclick = () => {
        choice = i;
        detailsOpen = false;
        renderDemo();
      }),
  );
  mount();
  renderDemo();
}
$$(".case>button").forEach(
  (btn, i) =>
    (btn.onclick = () => {
      selectProject(i);
      if (compact.matches) btn.scrollIntoView({ block: "start" });
      else if ($(".work").getBoundingClientRect().top < 0) $(".work").scrollIntoView({ block: "start" });
    }),
);
compact.addEventListener("change", mount);
function renderDemo() {
  cancelAnimationFrame(fx);
  $$(".miniTabs button").forEach((b, i) => b.setAttribute("aria-pressed", i === choice));
  let html = "";
  const i = choice;
  if (active === 0) {
    let [views, dms, ratio, nums, copy] = [
      [
        "30,000",
        120,
        "0.40%",
        [6, 10, 5, 9, 12, 8, 7, 11, 5, 8, 14, 8, 10, 7],
        "两周共收到 120 条咨询。点选账号，比较同样播放量能带来多少咨询。",
      ],
      [
        "20,000",
        40,
        "0.20%",
        [3, 4, 2, 3, 4, 2, 1, 3, 1, 4, 5, 3, 3, 2],
        "《周末骑行路线》带来 18 条咨询，观众集中询问路线和装备。",
      ],
      [
        "10,000",
        80,
        "0.80%",
        [3, 6, 3, 6, 8, 6, 6, 8, 4, 4, 9, 5, 7, 5],
        "《湖边露营清单》带来 46 条咨询。这个账号播放更少，咨询率却是骑行日记的 4 倍。",
      ],
    ][i];
    html =
      '<div class="kpis"><span>播放量<strong>' +
      views +
      "</strong></span><span>咨询数<strong>" +
      dms +
      "</strong></span><span>咨询率<strong>" +
      ratio +
      '</strong></span></div><div class="spark" role="img" aria-label="过去十四天的咨询数，' +
      nums.join("、") +
      '">' +
      nums
        .map(
          (n) =>
            '<i class="' +
            (n === Math.max(...nums) ? "peak" : "") +
            '" style="height:' +
            (n / 15) * 100 +
            '%"></i>',
        )
        .join("") +
      '</div><p class="smallnote">' +
      copy +
      "</p>";
    if (i !== 0)
      html +=
        '<button class="nextStep">' +
        (detailsOpen ? "收起对话" : "看一条咨询") +
        "</button>" +
        (detailsOpen
          ? '<div class="line">' +
            (i === 1 ? "新手第一次骑，租车有头盔吗？" : "周末还能租到双人帐篷吗？") +
            '</div><div class="line reply">' +
            (i === 1 ? "含头盔和车锁。你打算骑半天还是全天？" : "周日还有两顶。要帮你查一下营位吗？") +
            "</div>"
          : "");
  } else if (active === 1) {
    const [msg, rule, reply] = [
      [
        "这套露营装备多少钱？",
        "命中价格关键词，自动发送私信。",
        "双人套装每天 128 元，含帐篷和睡垫。计划哪天来？",
      ],
      [
        "公司想组织 50 人团建，能单独报价吗？",
        "涉及定制报价，交给销售跟进。",
        "我会把人数和需求转给团建顾问。方便告诉我大致日期吗？",
      ],
      ["这里的夕阳真美！", "没有命中销售规则，保留评论，不主动私信。", ""],
    ][i];
    html =
      '<div class="smallnote">视频评论</div><div class="line">' +
      msg +
      '</div><p class="smallnote">' +
      rule +
      "</p>" +
      (reply ? '<div class="line reply">' + reply + "</div>" : "") +
      '<p class="smallnote">' +
      ["收件箱状态　等待顾客回复", "收件箱状态　待人工跟进", "本次未创建销售会话"][i] +
      "</p>";
  } else if (active === 2) {
    const [speech, voice, rate, stop] = [
      ["O que levar para acampar?", "巴西葡语", "43%", "观众在装备介绍前离开，下一版先展示搭好的帐篷。"],
      ["¿Qué llevar para acampar?", "墨西哥西语", "59%", "保留开头，测试清单放在画面左侧或底部。"],
      ["What do you pack for camp?", "美式英语", "51%", "把装备的价格移到前五秒，再对比观众停留。"],
    ][i];
    html =
      '<div class="timeline"><b>本地化台词</b><p>' +
      speech +
      "</p><b>数字人配音</b><p>" +
      voice +
      "，匹配人声与口型</p><b>发布复盘　完播率 " +
      rate +
      "</b><p>" +
      stop +
      "</p></div>";
  } else
    html =
      '<canvas id="art" aria-label="可切换天气和光线的杭州像素动画"></canvas><p class="smallnote">' +
      [
        "暖色天空和水面倒影共用一条时间轴。",
        "天空转蓝，楼阁的灯光衬出山的轮廓。",
        "降低饱和度，叠加按时间计算的雨线。",
      ][i] +
      "</p>";
  $(".result").innerHTML = html;
  if ($(".nextStep"))
    $(".nextStep").onclick = () => {
      detailsOpen = !detailsOpen;
      renderDemo();
      $(".nextStep").focus({ preventScroll: true });
    };
  if (active === 3) {
    const art = $("#art"),
      draw = lake(art),
      g = art.getContext("2d");
    let prev = -100;
    function frame(t) {
      if (t - prev > 50) {
        prev = t;
        draw(t);
        if (i === 1) {
          g.fillStyle = "#112d96a0";
          g.fillRect(0, 0, 400, 250);
          g.fillStyle = "#ffd673";
          for (let k = 0; k < 5; k++)
            for (let j = 0; j < 4; j++) g.fillRect(91 + j * 5, 108 - k * 11, 2, 3);
        }
        if (i === 2) {
          g.fillStyle = "#516a89aa";
          g.fillRect(0, 0, 400, 250);
          g.fillStyle = "#cadaefba";
          for (let j = 0; j < 160; j++) {
            let a = (j * 137 - t * 0.025 + 4e7) % 400,
              b = (j * 71 + t * 0.14) % 250;
            g.fillRect(a, b, 1, 4);
            g.fillRect(a - 1, b + 4, 1, 4);
          }
        }
      }
      if (!reduce.matches) fx = requestAnimationFrame(frame);
    }
    frame(0);
  }
}
selectProject(0);
