"""Flynn's independent product studio. Reuse the evidence, prototypes and real films."""
from pathlib import Path
import abilities
import career
import screening

# name, subhead, direct link, measured result, scope, associated work
projects=[
 ('Sales Agent','销售接待与评测','product/#case6','78%','客服专项离线通过率，原版约 60%','同一批客服题复测。可查价就回答，缺少条件就追问，需承诺库存再交给销售。',[('agent','产品设计'),('knowledge','知识库'),('benchmark','评测对照'),('evaluation','跟进评测')]),
 ('Inbox','人机协同','product/#module-inbox','+6 个百分点','新账号当日激活率同期变化','我拆分接管状态与发送权限。外部注册组 9 月约 14%，11 月约 20%，同期开通路径也有变化。',[('inbox','接管策略'),('assistant','商家助手')]),
 ('Automation','Instagram 评论转私信','product/#module-automation','约 37%','带跟进的开场私信触发按钮的比例','11 月新建规则首 14 天内，点按钮触发的跟进约 96% 执行成功。按执行记录统计。',[('instagram','激活与跟进'),('outreach','获客推广')]),
 ('Team','独立开发与推广','build/','约 48%','接收账号中，同一规则两周运行至少 7 天','我把品牌配置分发给不同达人，允许独立调整话术。按成功送达账号去重，含代建及测试。',[('agency','开发与采用'),('attribution','效果归因')]),
 ('Billing','订阅、积分与海外支付','product/#module-billing','约 5 万','历史账号分批完成用量迁移','我设计任务计量与旧权益迁移。新客两周首订约 0.5% 持平，首次续扣约 50% 至 52%。',[('credits','改造复盘'),('payments','巴西支付')]),
 ('AIUGC','数字人生产与数据看板','video/','多语种','素材、音轨与成片版本可回查','我开发 AIUGC 的数字人工具和看板。另为 MakMok 提供 11 支样片及其制作工作流。',[('studio','工具开发'),('makmok','样片制作')]),
 ('Public Tech','数字浙江与工福科技','gov/','约 70%','一期达标事项范围内的审查精准率','把法规拆成可核查的事项，每条疑点附上原文与依据。另有监督应用初验和两地工会系统交付。',[('review-ai','智能审查'),('supervision','法治监督'),('permissions','审批权限'),('delivery','两地交付')])
]
# Project subjects are drawn directly on the same baseline as their names.
sketches = [
  ('顾客问价时，AI 该回答还是转人工？', 'M8 8 Q19 5 32 9 L34 25 12 27 6 32 7 25 5 10Z M13 14v3m12-4v3m-11 5q6 3 10-1 M19 7 19 3m-2 0 4 0'),
  ('人工接手后，怎样避免 AI 抢答？', 'M4 12 29 7 36 26 12 33Z M5 12 21 20 29 8 M11 31 16 19M23 18 34 25'),
  ('一条评论，怎样变成可跟进的私信？', 'M7 8Q19 5 29 7L27 20 16 22 10 27 11 22 6 22Z M14 12 22 11M13 16 19 15 M32 15 34 27 29 27 31 33 24 29 17 29'),
  ('一套品牌规则，怎样交给多个达人？', 'M20 4a5 5 0 1 0 1 0M17 14 10 22M23 14l6 8 M8 22a5 5 0 1 0 1 0M29 22a5 5 0 1 0 1 0M15 28h8'),
  ('试用额度用完了，商家为什么还没买？', 'M4 11 L31 5 Q34 6 36 26 L9 33Z M6 17 32 11M12 25l7-2 M27 20l4-1 1 4-4 1Z'),
  ('如何复用画面，批量制作多语种视频？', 'M7 13 28 14 27 30 5 28Z M28 18 36 14 35 29 28 24 M11 4a4 4 0 1 0 1 0 M23 3a5 5 0 1 0 1 0 M13 18 20 21 13 25Z'),
  ('审查人员如何追溯 AI 判断的法规依据？', 'M8 4 27 6 25 18 M17 32 5 30 8 4 M12 12l9 1M11 17l5 1 M23 16a7 7 0 1 0 1 0 M28 29l6 6')]

def works():
    rows=''
    for i,(title,role,href,value,metric,story,subs) in enumerate(projects):
        question, drawing = sketches[i]
        links=''.join(f'<a href="./resume/#cv-{k}">{name}</a>' for k,name in subs)
        rows+=f"""<article class="work-item" style="--i:{i}" data-slot="{i}">
        <div class="work-row"><a class="open-work" href="./{href}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="{drawing}"/></svg>
         <h3>{title}</h3><em>{question}</em><span>{role}</span></a><button class="reveal-work" aria-label="查看 {title} 成果与案例" aria-expanded="false" aria-controls="work-{i}"><i></i></button></div>
        <div class="work-detail" id="work-{i}" hidden><div><b>{value}</b><span>{metric}</span></div><p>{story}</p><div class="case-trail">{links}</div></div></article>"""
    return f"""<section id="projects" class="frame block">

    <div class="work-head"><h2>项目索引</h2><a href="#notes">体验 Dealism</a><a href="./resume/">全部 28 个案例</a></div>
    <div class="work-rail">{rows}
      <div class="work-cursor" aria-hidden="true"><div class="work-print">
        <small></small><b></b><span></span><em></em></div></div>
    </div></section>"""

def notes(cases):
    data=[
        ('team','一套规则，<br>怎么交给多个达人？','我把品牌的标准配置做成每个账号都能修改的副本。交付后沿同一条规则追踪，约 56% 的接收账号两周都有执行，约 48% 在两周内至少有 7 天成功处理评论。样本包含代建和测试账号。','agency','查看规则复用'),
        ('agent','顾客问价，<br>AI 该在哪一步停下？','和强化转接版相比，调整版商品问答通过率从约 13% 升至 80%，应转人工命中率却从约 96% 降至 85%。我会把投诉、退款和明确要求人工的场景单独复测。','benchmark','对照三个版本'),
        ('billing','额度用完了，<br>为什么没人买？','一周抽样里，约七成用完额度的账号没有打开过付费页。有的商家光是导入历史消息就会用完额度。我测算了基础接待、分析与跟进的成本，提出单卖基础接待，最终保留订阅周期，按任务计量。','credits','核对首订与续费')]
    left=''.join(f'<div data-note="{k}"{"" if n==0 else " hidden"}><h2>{heading}</h2><p>{body}</p><a href="./resume/#cv-{slug}">{label}</a></div>' for n,(k,heading,body,slug,label) in enumerate(data))
    return f'<section id="notes"><div class="frame notes"><div class="margin-note"><small>DEALISM　/　决策手记</small>{left}</div>{cases}</div></section>'

def about():
    past=[
       ('交易哲学','AI 销售产品与 Team 独立开发'),('有赞 ZanAI','企微助手与内部 SDR 首轮接待'),
       ('数字浙江','智能备案审查与法治监督'),('工福科技','工会平台、组织与审批权限'),
       ('有赞教育','线下课交易与履约'),('高途微师','商家增长、作业产品与内容风控'),('科大讯飞','彩铃订购与个性化推荐')]
    jobs=''.join(f'<a href="./resume/#job-{key}"><time>{date}</time><strong>{name}</strong><span>{scope}</span></a>' for (key,date,*_), (name,scope) in zip(career.jobs,past))
    return f"""<section class="frame block" id="about">
    <div class="partition"><b>经历</b><a href="./resume/">完整履历与作品</a></div>
    <div class="bio"><div><h2>Flynn<span>.</span></h2><h3>左逸飞 · 杭州</h3><p>从机构里的教务老师到海外店主，我习惯沿着一笔订单、一次询价，找到用户停下来的地方。现在我也自己写代码，把原型交给第一批用户试。</p><small>Figma · SQL · Codex · Claude<br>Blender · Remotion · FFmpeg</small></div>
    <div class="years">{jobs}</div></div></section>"""

def render(host, icon, deck, gallery, films, card, cases):
    bio = '我是 Flynn，做海外 AI 销售产品，独立设计、开发和推广 Dealism Team。这里有产品决策、使用结果、独立项目和短片作品。'
    cinema=gallery[gallery.index('<dialog'):]
    side=(Path(__file__).parent/'offhours.html').read_text()
    css=''.join(f'<link rel="stylesheet" href="./{f}.css"/>' for f in ['style','portfolio','cover','abilities','phone','studio','screening','offhours','terminal','finder'])
    js=''.join(f'<script defer src="./{f}.js"></script>' for f in ['vendor/anime.min','app','reader','studio','abilities','phone','screening','offhours','cover','scope','finder'])
    return f"""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>Flynn 左逸飞 · AI 产品经理与独立开发者</title>
<meta name="description" content="{bio}"/><meta name="theme-color" content="#0c0d0f"/>
<meta property="og:title" content="Flynn 左逸飞 · AI 产品经理与独立开发者"/><meta property="og:description" content="{bio}"/>
<meta property="og:image" content="{host}media/flynn.jpg"/><meta property="og:url" content="{host}"/>
<link rel="icon" href="./mark.svg"/><link rel="preload" as="image" href="./media/computer.webp"/>{css}{js}</head>
<body data-view="studio" data-base="./" data-url="{host}" id="home">{icon}
<header class="frame mast"><a class="brand" href="#home"><img src="./mark.svg" width="26" height="26" alt="">flynn<span>/</span>左逸飞</a>
<nav aria-label="个人主页"><a href="#skills">能力</a><a href="#projects">作品</a><a href="#films">短片</a><a href="#channel">账号</a><a href="#minip">minip</a><a href="#about">经历</a></nav>
<div class="here"><button class="open-search" aria-label="搜索项目与经历"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><kbd>⌘ K</kbd></button><span>杭州 <time id="local-time"></time></span><button id="share-page" aria-label="复制当前链接" title="复制当前链接"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="12" height="12" x="8" y="8" rx="2"/><path d="M5 15H4V4H15V5"/></svg></button></div>
</header>
<main>
<section class="frame opening"><div class="hello">
<div class="signature"><div><h1>Flynn<span aria-hidden="true"></span></h1><h2>AI 产品经理 <i>/</i> 独立开发者</h2></div><img src="media/computer.webp" width="152" height="152" alt="" fetchpriority="high"/></div>
<p>8 年产品经验。在 <a href="./product/">Dealism</a>，我负责销售 Agent、人机交接、订阅计费和海外支付。我还独立设计、开发并推广了 <a href="./build/">Team 版</a>，帮营销机构管理多个达人账号。</p>
<div class="highlights" role="group" aria-label="重点成果">
<a href="./resume/#cv-benchmark"><strong>78%</strong><span>客服离线通过率<small>调整前约 60%</small></span></a>
<a href="./resume/#cv-instagram"><strong>+14<em>个百分点</em></strong><span>首周激活率变化<small>Instagram 新账号</small></span></a>
<a href="./resume/#cv-agency"><strong>56%</strong><span>同一规则跨周运行<small>Team 接收账号</small></span></a>
</div>
<div class="enter"><a class="primary" href="#skill-ai" aria-haspopup="dialog">看 AI 落地案例</a><a href="./resume/">完整经历与作品</a></div>
</div>{abilities.index()}</section>
{abilities.reader(career.work)}
{works()}{notes(cases)}
{screening.home(films,card,deck)}{cinema}
{side}
{about()}
</main>
<footer class="frame colophon"><a href="#home">Flynn</a><a href="https://github.com/CainAbel/Flynn" target="_blank" rel="noopener noreferrer">GitHub</a><a href="#home">回到顶部</a></footer>
<div id="announce" role="status" hidden></div></body></html>"""
