"""Flynn's front page. Case details, links and films come from the existing archive."""
from textwrap import dedent


def render(host, icon, deck, gallery, films, card, cases):
    picks = [next(f for f in films if f[0] == k) for k in ('bus','key','station','buttons')]
    previews = ''.join(
        f'<video {tag} data-key="{k}" data-name="{title} · {dur}" '
        f'src="./media/loops/{k}.mp4" poster="./media/loops/{k}.jpg" '
        f'aria-label="《{title}》静音预览" muted playsinline loop preload="none"></video>'
        for (k,title,_,_,dur,_),tag in zip(picks, ['id="reel"', 'id="preview" hidden','class="peek" hidden']))
    deck = deck[:deck.index('<video')] + previews + deck[deck.index('<div class="glass"'):]
    deck = deck[:deck.index('<span id="channelName"')] + '''<button id="channelName" aria-live="polite" aria-haspopup="dialog">雨夜公交站 · 00:34</button>''' + deck[deck.index('<button aria-label="下一频道"'):]
    cinema = gallery[gallery.index('<dialog'):]
    bio = '我是左逸飞，做 AI 产品，也用代码拍短片。在这里看 Dealism 的产品决策、我独立开发的 Team、MakMok 样片、个人账号和我在做的 minip。'
    projects = [
      ('product/', 'Dealism', 'AI 销售产品', '从一句「多少钱」开始，帮商家问清需求、交给销售跟进。', '体验五个场景', 'M5 6h22v14H15l-8 6v-6H5zM11 12h1m4 0h1m4 0h1'),
      ('build/', 'Dealism Team', '独立开发', '机构一次配置多个达人账号，按帖子向品牌汇报私信与点击。', '看活动交付', 'M4 10l12-6 12 6-12 6zM4 16l12 6 12-6M4 22l12 6 12-6'),
      ('gov/', '数字浙江 · 工福科技', '政企服务', '从审查意见回到文件原句和法规依据，让审查人员逐项复核。', '看演示与报道', 'M18 28H6V4h15l4 4v5M11 10h7m-7 5h4m8 8 5 5M24 20a4 4 0 1 1-8 0 4 4 0 0 1 8 0'),
      ('video/', 'AIUGC · MakMok', '工具开发与样片制作', '我开发了 AIUGC 数字人工具和数据看板，为 MakMok 提供样片和制作工作流。', '看工作流与成片', 'M4 5h24v22H4zM4 10h24M4 22h24M9 5v5m7-5v5m7-5v5M9 22v5m7-5v5m7-5v5M14 13l5 3-5 3z')
    ]
    paths=[
        [('agent','销售 Agent'),('benchmark','评测'),('inbox','Inbox'),('credits','商业化'),('payments','海外支付'),('instagram','Automation')],
        [('agency','独立交付与使用'),('attribution','报表归因与付费')],
        [('review-ai','人大审查'),('supervision','法治监督'),('permissions','工会权限'),('delivery','两地移交')],
        [('studio','数字人工具'),('makmok','样片与工作流')]
    ]
    rows=''
    for (url,title,role,summary,cta,glyph),parts in zip(projects,paths):
        case_links=''.join(f'<a href="./resume/#cv-{key}">{label} ↗</a>' for key,label in parts)
        rows+=f"""<div class="index-line"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="{glyph}"/></svg>
        <div><a href="./{url}"><b>{title}</b><small>{role}</small></a></div><p>{summary}</p>
        <a class="topic-link" href="./{url}"><span>{cta} <i>↗</i></span></a>
        <div class="case-trail">{case_links}</div></div>"""
    notes = [
        ('team','规则发给达人后，<br>下周还有谁在用？','我独立完成 Team 的设计、开发和推广。把每次下发和后续执行对起来，我看到约 69% 的接收账号跑通过一次，约 56% 连续两周跑通同一条规则。一个人也能管多个账号，所以我另外核对了成员协作。','resume/#cv-agency','看 Team 使用数据'),
        ('agent','任务建好了，<br>就算做对了吗？','一次老客跟进评测里，系统给了通过。我复核时发现，收件人还没确定。于是把收件人、内容、时间和授权逐项核对，把这条用例改判为失败。','resume/#cv-evaluation','看复测记录与验收标准'),
        ('billing','为什么我没建议<br>给所有商家降价？','有的商家只是导入了历史对话，就已经用完额度。对他们，先要知道 AI 有没有接到过真实顾客。对只想自动接待的商家，我测算了接待、分析和跟进的成本，建议把基础接待拆出来单卖。','resume/#cv-credits','读商业化复盘')
    ]
    notebook=''.join(f'<div data-note="{k}"{"" if n==0 else " hidden"}><h2>{heading}</h2><p>{body}</p><a class="line-link" href="./{url}">{label} ↗</a></div>' for n,(k,heading,body,url,label) in enumerate(notes))
    return dedent(f'''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>Flynn 左逸飞 — AI 产品、独立开发与短片</title>
<meta name="description" content="{bio}"/><meta name="theme-color" content="#f7f7f2"/>
<meta property="og:title" content="Flynn 左逸飞 — 产品与作品"/><meta property="og:description" content="{bio}"/>
<meta property="og:image" content="{host}media/loops/bus.jpg"/><meta property="og:url" content="{host}"/>
<meta name="referrer" content="no-referrer"/><link rel="icon" href="./mark.svg"/>
<link rel="stylesheet" href="./style.css"/><link rel="stylesheet" href="./portfolio.css"/>
<link rel="stylesheet" href="./cover.css"/><link rel="stylesheet" href="./signal.css"/><link rel="stylesheet" href="./studio.css"/>
<script defer src="./vendor/anime.min.js"></script><script defer src="./app.js"></script>
<script defer src="./reader.js"></script><script defer src="./studio.js"></script><script defer src="./cover.js"></script></head>
<body data-view="studio" data-base="./" data-url="{host}" id="home">{icon}
<header class="frame mast"><a class="brand" href="#home"><img src="./mark.svg" width="33" height="31" alt=""/>左逸飞</a>
<nav aria-label="个人主页"><a href="#projects">作品</a><a href="#films">放映室</a><a href="#channel">个人账号</a><a href="#minip">minip<sup></sup></a><a href="#about">关于我</a></nav>
<div class="here"><span>杭州 <time id="local-time"></time></span><button id="share-page" aria-label="复制当前链接" title="复制当前链接"><svg><use href="#out"/></svg></button></div>
</header>
<main>
<section class="frame opening"><div class="hello">
<div class="eyeline"><span></span>AI 产品经理　/　独立开发者</div>
<h1>Flynn<svg class="spark" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 1v98M1 50h98M16 16l68 68M16 84l68-68"/></svg></h1>
<h2>做 AI 产品，也用代码拍短片。</h2>
<p>八年产品经验。在 <a href="./product/">Dealism</a> 做销售 Agent、自动化和商业化，独立开发并推广机构版 <a href="./build/">Team</a>。我也运营三个内容账号，正在做创作工具 <a href="#minip">minip</a>。</p>
<div class="highlights" role="group" aria-label="代表成果，点击查看案例与统计范围">
<a href="./resume/#cv-benchmark"><span>AI 客服离线评测通过率</span><strong>约 60% → 78%</strong><i>↗</i></a>
<a href="./resume/#cv-instagram"><span>评论自动化首周激活率</span><strong>提高约 14 个百分点</strong><i>↗</i></a>
<a href="./resume/#cv-agency"><span>Team 同一规则跨周执行率</span><strong>约 56%</strong><i>↗</i></a>
</div>
<div class="enter"><a class="primary" href="./resume/">全部 28 个案例 <span>↗</span></a><a class="line-link" href="#projects">看作品与演示 ↓</a></div>
</div>
<div class="machine"><svg viewBox="0 0 640 430" class="wire" aria-hidden="true"><path d="M321 225C558 195 539 105 600 93C660 81 681 197 601 188C545 181 625 18 778 36"/></svg>
{deck}</div></section>
<section id="projects" class="frame block"><div class="chapter"><h2>精选作品</h2><small>SELECTED WORK</small><a href="#notes">产品手记 ↓</a></div>
{rows}</section>
<section id="notes" class="dark"><div class="frame notes"><div class="margin-note">
<div class="eyeline"><span></span>产品手记　/　DEALISM</div>{notebook}
</div>{cases}</div></section>
<section id="films" class="frame block"><div class="chapter"><h2>放映室</h2><small>MAKMOK　/　CODE TO VIDEO</small><a href="./video/#films">全部 {len(films)} 支 ↗</a></div>
<p class="intro-line">我为 MakMok 提供 Code to Video 样片和配套制作工作流。在《雨夜公交站》里，我用代码把雨声、车灯和脚步声排在同一条时间轴上。</p>
<div class="picks">{''.join(card(i,t) for i,t in enumerate(picks))}</div>
</section>{cinema}
<section id="channel" class="frame block">
<div class="chapter"><h2>我运营的账号</h2><small>OFF THE CLOCK</small><a href="./video/#channel">看代表作与数据 ↗</a></div>
<div class="socials">
<article><small>哔哩哔哩</small><h3>日常解剖室</h3><p>改变一个前提，沿着时间线往下推演。《假如 1945 年日本拒绝投降》播放超过 6 万。</p>
<div><a href="https://www.bilibili.com/video/BV1KkC9zxEcV/" target="_blank" rel="noopener noreferrer">看代表作 ↗</a><a href="https://space.bilibili.com/18729120" target="_blank" rel="noopener noreferrer">主页 ↗</a><a href="./resume/#cv-bilibili">选题复盘 ↗</a></div></article>
<article><small>小红书</small><h3>小红看综艺</h3><p>用综艺片段试选题和封面。30 天曝光超 70 万、观看约 10 万，封面点击率约 14%。</p>
<div><a href="https://xhslink.com/o/AQJWA6J5LSS" target="_blank" rel="noopener noreferrer">小红书主页 ↗</a><a href="./resume/#cv-social">看数据复盘 ↗</a></div></article>
<article><small>微信视频号</small><h3>梦梦茶话会</h3><p>我在这里拆解选题、编排脚本，试验自动化制作。微信视频号内搜索「梦梦茶话会」。</p>
<div><button id="copy-name">复制视频号名称</button></div></article></div>
<p class="asof">个人账号数据取自 2026 年 12 月的平台记录。小红书统计期为 11 月 20 日至 12 月 19 日。</p></section>
<section id="minip"><div class="frame desk">
<div class="m-intro"><div class="eyeline"><span></span>我的个人项目　/　开发中</div>
<h2>minip</h2><h3>同一个故事，能拆出哪些选题？</h3>
<p>自己做账号时，我常在选题和改稿之间反复切换。我在做一个创作工具，先整理有出处的素材，按账号定位拆出选题。方向由我选，稿件放进看板，再逐条审、逐镜改。</p>
<a href="./resume/#cv-minip" class="line-link">看设计思路 ↗</a>　<button data-share="minip" class="line-link">复制项目链接 ↗</button></div>
<div class="draftbook">
<div class="m-top"><b>夜班邮局</b><small>虚构素材 · 交互示意</small></div>
<p>邮差收工前收到一封信。收件人是自己，邮戳上的日期却是明天。</p>
<div class="angle" role="group" aria-label="选择栏目，切换待审稿"><button aria-pressed="true">故事推演</button><button aria-pressed="false">细节解读</button><button aria-pressed="false">互动提问</button></div>
<div class="draft" aria-live="polite"><small>待审稿　/　开场</small><h3>假如他退回了这封信</h3><p>他在信封上写下「查无此人」。第二天上班，他发现自己的工牌刷不开门了。</p></div>
</div></div></section>
<section class="frame block" id="about"><div class="chapter"><h2>关于我</h2><small>HANGZHOU, CHINA</small><a href="./resume/#directory">全部 28 个案例 ↗</a></div>
<div class="bio"><div><h3>左逸飞 / Flynn</h3><p>我喜欢把产品做出来，自己演示给第一批用户看，再回头查他们用到了哪一步。</p>
<small>日常工具　Figma · SQL · Codex · Claude · Blender · Remotion · FFmpeg</small></div>
<div class="years">
<a href="./resume/#job-dealism"><time>2025 — 至今</time><div><b>有赞 ZanAI → 交易哲学</b><p>从企微销售助手和内部 SDR 自动接待，到面向海外商家的 Dealism。项目独立后，我也开始自己写代码交付产品。</p></div><i>↗</i></a>
<a href="./resume/#job-zhejiang"><time>2022 — 2025</time><div><b>工福科技 → 数字浙江</b><p>在工会业务里做组织和审批，在省级法治项目里做智能审查、监督线索和培训交付。</p></div><i>↗</i></a>
<a href="./resume/#job-weishi"><time>2018 — 2022</time><div><b>科大讯飞 → 高途微师 → 有赞教育</b><p>我做过彩铃订购、教育商家增长和教务激活。微师作业从内测走到 7 万以上用户，次周留存超过 25%。</p></div><i>↗</i></a>
</div></div><div class="earlier"><a href="./resume/#cv-reception">ZanAI · 首轮接待 ↗</a><a href="./resume/#cv-review-ai">数字浙江 · 审查依据 ↗</a><a href="./resume/#cv-permissions">工福 · 组织权限 ↗</a><a href="./resume/#cv-schools">有赞教育 · 机构激活 ↗</a><a href="./resume/#cv-homework">微师作业 · 次周留存 ↗</a><a href="./resume/#cv-ring">酷音 · 订购转化 ↗</a></div></section>
</main>
<footer class="colophon"><div class="frame"><a href="#home">Flynn <span>✳</span></a><a href="https://github.com/CainAbel/Flynn" target="_blank" rel="noopener noreferrer">本站源码 ↗</a><a href="#home">回到顶部 ↑</a></div></footer>
<div id="announce" role="status" hidden></div></body></html>''')
