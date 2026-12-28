"""Flynn's independent product studio. Reuse the evidence, prototypes and real films."""
from pathlib import Path
import abilities
import career
import screening
import navigation
import trails

from spotlight import listing

sketches = [
    'M8 8 Q19 5 32 9 L34 25 12 27 6 32 7 25 5 10Z M13 14v3m12-4v3m-11 5q6 3 10-1 M19 7 19 3m-2 0 4 0',
    'M4 12 29 7 36 26 12 33Z M5 12 21 20 29 8 M11 31 16 19M23 18 34 25',
    'M7 8Q19 5 29 7L27 20 16 22 10 27 11 22 6 22Z M14 12 22 11M13 16 19 15 M32 15 34 27 29 27 31 33 24 29 17 29',
    'M20 4a5 5 0 1 0 1 0M17 14 10 22M23 14l6 8 M8 22a5 5 0 1 0 1 0M29 22a5 5 0 1 0 1 0M15 28h8',
    'M4 11 L31 5 Q34 6 36 26 L9 33Z M6 17 32 11M12 25l7-2 M27 20l4-1 1 4-4 1Z',
    'M7 13 28 14 27 30 5 28Z M28 18 36 14 35 29 28 24 M11 4a4 4 0 1 0 1 0 M23 3a5 5 0 1 0 1 0 M13 18 20 21 13 25Z',
    'M8 4 27 6 25 18 M17 32 5 30 8 4 M12 12l9 1M11 17l5 1 M23 16a7 7 0 1 0 1 0 M28 29l6 6',
]

def notes(cases):
    data=[
        ('team','一套规则，<br>怎么交给多个达人？','我把品牌配置分发成独立副本。默认先让达人核对帖子和话术，也支持运营确认范围后直接启用。下发成功且观察满两周的接收账号中，约 56% 两周都跑通同一规则，约 48% 至少运行了 7 天。含代建和测试账号。','agency','查看规则复用'),
        ('agent','顾客问价，<br>AI 该在哪一步停下？','和强化转接版相比，调整版商品问答通过率从约 13% 升至 80%，应转人工命中率却从约 96% 降至 85%。我会把投诉、退款和明确要求人工的场景单独复测。','benchmark','对照三个版本'),
        ('billing','涨价后付费回落，<br>我先查了试用记录','一周抽样里，约七成用完额度的账号没有打开过付费页。有的商家光是导入历史消息就会用完额度。我测算了基础接待、分析与跟进的成本，提出单卖基础接待，最终保留订阅周期，按任务计量。','credits','核对首订与续费')]
    left=''.join(f'<div data-note="{k}"{"" if n==0 else " hidden"}><h2>{heading}</h2><p>{body}</p><a href="./resume/#cv-{slug}">{label}</a></div>' for n,(k,heading,body,slug,label) in enumerate(data))
    return f'<section id="notes"><div class="frame notes"><div class="margin-note"><small>DEALISM　/　决策手记</small>{left}</div>{cases}</div></section>'

def about():
    past=[
       ('交易哲学','AI 销售与计费，独立开发并推广 Team'),('有赞 ZanAI','企微助手与内部 SDR 首轮接待'),
       ('数字浙江','智能审查达标项精准率约 70%，监督应用完成初验'),('工福科技','重构审批权限，主持全省培训，两地交付'),
       ('有赞教育','线下课履约，美育教务激活率相对提升约 12%'),('高途微师','新增激活 B 端用户超 15 万，作业次周留存超 25%'),('科大讯飞','彩铃订购率相对提升约 25%，节省约一至两人工作量')]
    jobs=''.join(f'<a href="./resume/#job-{key}"><time>{date}</time><strong>{name}</strong><span>{scope}</span></a>' for (key,date,*_), (name,scope) in zip(career.jobs,past))
    return f"""<section class="frame block" id="about">
    <div class="partition"><b>经历</b><a href="./resume/">完整履历与作品</a></div>
    <div class="bio"><div><h2>Flynn<span>.</span></h2><h3>左逸飞 · 杭州</h3><p>从机构里的教务老师到海外店主，我习惯沿着一笔订单、一次询价，找到用户停下来的地方。现在我也自己写代码，把原型交给第一批用户试。</p><small>我用 Figma 画交互，用 SQL 查使用路径，和 Codex、Claude 一起写代码。做短片时，我用 Blender、Remotion 和 FFmpeg 处理镜头与声音。</small><a class="earlier" href="./journey/">五段过往经历，怎样影响我做 AI 产品</a></div>
    <div class="years">{jobs}</div></div></section>"""

def render(host, icon, deck, gallery, films, card, cases):
    bio = '我是 Flynn，做海外 AI 销售产品，独立设计、开发和推广 Dealism Team。这里有产品决策、使用结果、独立项目和短片作品。'
    cinema=gallery[gallery.index('<dialog'):]
    side=(Path(__file__).parent/'offhours.html').read_text()
    css=''.join(f'<link rel="stylesheet" href="./{f}.css"/>' for f in ['style','portfolio','cover','abilities','phone','studio','screening','offhours','terminal','finder','companion','pocket','lens','navigation','draft'])
    js=''.join(f'<script defer src="./{f}.js"></script>' for f in ['reader','vendor/anime.min','app','studio','abilities','phone','screening','offhours','cover','scope','finder','companion','lens','pocket','draft'])
    return f"""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>Flynn 左逸飞 · AI 产品经理与独立开发者</title>
<meta name="description" content="{bio}"/><meta name="theme-color" content="#0c0d0f"/>
<meta property="og:title" content="Flynn 左逸飞 · AI 产品经理与独立开发者"/><meta property="og:description" content="{bio}"/>
<meta property="og:image" content="{host}media/flynn.jpg"/><meta property="og:url" content="{host}"/>
<link rel="icon" href="./mark.svg"/><link rel="preload" as="image" href="./media/computer.webp"/>{css}{js}</head>
<body data-view="studio" data-base="./" data-url="{host}" id="home">{icon}
{navigation.header('studio')}
<main>
<section class="frame opening"><div class="hello">
<div class="signature"><div><h1>Flynn<span aria-hidden="true"></span></h1><h2>AI 产品经理 <i>/</i> 独立开发者</h2></div><img src="media/computer.webp" width="152" height="152" alt="" fetchpriority="high"/></div>
<p>8 年产品经验，做过消费订购、教育 SaaS 和政务 AI。现在我负责 <a href="./product/">Dealism</a> 的销售 Agent、社媒自动化与商业化，让海外店主接住评论区的询价。我还独立设计、开发并推广了面向营销机构的 <a href="#work-team">Team 版</a>。</p>
<div class="highlights" role="group" aria-label="重点成果">
<a href="#work-agent" data-axis="ai"><strong>78%</strong><span>客服离线通过率<small>Agent 原版约 60%</small></span></a>
<a href="#work-automation" data-axis="growth"><strong>+14<em>个百分点</em></strong><span>首周激活率变化<small>新客跑通 Instagram</small></span></a>
<a href="#work-team" data-axis="build"><strong>56%</strong><span>Team 规则跨周运行<small>含代建和测试</small></span></a>
</div>
<div class="enter"><a class="primary" href="./ai/">AI 产品精选</a><a href="#about">7 段经历</a><a href="#films">看短片</a></div>
</div>{abilities.index()}</section>
{abilities.reader(career.work)}
{listing(sketches)}<div class="frame by-topic">{trails.links('./')}</div>{notes(cases)}
{screening.home(films,card,deck)}{cinema}
{side}
{about()}
</main>
<footer class="frame colophon"><a href="#home">Flynn</a><a href="https://github.com/CainAbel/Flynn" target="_blank" rel="noopener noreferrer">GitHub</a><a href="#home">回到顶部</a></footer>
<div id="announce" role="status" hidden></div></body></html>"""
