"""Render all public entry points from the same cases, reels, and references."""
from pathlib import Path
import sys
sys.dont_write_bytecode = True
import career
import emblem
import navigation
import abilities
import cover
import studio
import trails
import json
src = Path(__file__).resolve().parent
out = src.parent / "public"
(out/'mark.svg').write_text(emblem.stamp)
links = json.loads((src/'links.json').read_text())
host='https://flynn-works.pages.dev/'
def ext(key,label):
    return f'<a class="external" href="{links[key]}" target="_blank" rel="noopener noreferrer">{label}</a>'
def heading(n,h,detail):
    return f'<div class="title"><div><small class="caption">{n}</small><h2>{h}</h2></div><p>{detail}</p></div>'

import scorebook
import union_demo
lab=scorebook.tradeoff()+scorebook.render()
projects = f'''<section class="wrap projects" id="projects">
{heading('PRODUCT CASES','评测、运营与交付复盘','各案例附决策与复盘。交互示例使用虚构场景。')}
<div class="work"><div id="cases" aria-label="产品案例"></div><div class="demo" id="demo"></div></div>
{lab}</section>'''

build = f'''<section id="build" class="engineering"><div class="wrap">
{heading('INDEPENDENT BUILD','让营销机构能重复交付达人活动','Dealism Team · 产品设计、开发维护与推广演示')}
<div class="devgrid"><div class="devcopy"><h3>达人越来越多，机构怎样保证每个账号都接得住问价？</h3>
<p>同一场品牌推广，达人发布的内容各不相同。逐个配置耗时，整套照搬又容易发错话术。我把品牌共用的销售目标、商品资料和接待规则放在项目里，批量分发后，由各账号核对自己的帖子和开场白。</p>
<p>2026 年 8 月起，我复用 Dealism 的渠道授权与消息服务，独立完成原型、产品设计、前后端开发、维护与推广演示。机构可反复邀请新达人。品牌方通过只读报告比较每篇内容的私信和点击，无需获得运营权限。</p>
<p><b>如何验证交付有效</b>　我把下发批次、接收账号和规则执行记录对应起来，在下发成功且观察满两周的接收账号里，约 56% 两周都跑通了同一条规则，约 48% 在 14 天里至少有 7 天运行成功。样本含代建与测试账号。我还修正了访问来源的重复计数，分别展示链接点击和站点访问。</p><div class="refs"><a href="../resume/#cv-agency">看使用数据</a><a href="../resume/#cv-attribution">协作和付费复盘</a>{ext('team','Team 产品页')}{ext('manual','实际使用指南')}</div></div>
<div class="workbench" id="walkthrough"><aside>FLOW PREVIEW　/　模拟项目</aside><h3>山野露营 · 达人活动</h3>
<div id="flow" aria-live="polite"></div><div class="flow-buttons"><button id="step" type="button">生成邀请</button><button id="reset" type="button">重新体验</button></div></div>
</div>
<div class="sourcebar"><b>这个作品站也可以拆开看</b><div>{ext('phone','竖屏播放器')}{ext('paths','能力索引交互')}{ext('src','GitHub 仓库')}</div></div>
</div></section>'''
films = [
('key','那把钥匙','动态漫画','英语','01:18','把钥匙、箱子与人物表情分层，用雨夜的光线变化和手部动作推进悬疑。'),
('wave','水坝灾难','三维模拟','英语','01:04','用相同的城市尺度串联街道、灯塔和海面，让观众从熟悉的参照物理解水位变化。'),
('midnight','午夜箱子','二维卡通','葡萄牙语','01:11','把箱子上的倒计时和门卫的反应放在同一条时间轴上，结尾把决定留给观众。'),
('buttons','两个按钮','低多边形','英语','00:19','从一百人的房间切到一个人的手。用两种按钮颜色和同步动作解释选择规则。'),
('bus','雨夜公交站','三维叙事','英语','00:34','用雨幕、车灯和角色走位，把观众的注意力从候车亭引向地下空间。'),
('redkey','红钥匙','二维卡通','西班牙语','01:16','用人物反应和变化的数字解释故事规则，再让角色面临选择。'),
('game','找回二号手柄','三维叙事','英语','00:40','跟随主角寻找第二只手柄，用道具位置和动作节奏衔接不同场景。'),
('signal','最后的信号','动态漫画','英语','00:58','在水位上升的场景里交替展示角色动作与空间变化，让观众跟上逃生路线。'),
('cable','最后一趟缆车','二维卡通','英语','01:01','把环境信息和电量变化放进画面，让观众跟着雨衣少年判断下一步。'),
('station','信号站第一夜','二维卡通','英语','00:52','先交代值夜规则，再让时钟、对讲机与窗外的细节逐个触发悬念。'),
('rewind','倒带','低多边形','英语','01:15','反复回到同一场景，用动作、机位和计数器交代每一次重来的变化。')]
def card(i,t):
    k,title,style,lang,dur,note=t
    return f'''<button type="button" class="film" data-film="{k}" data-genre="{style}" data-info="{note}" aria-haspopup="dialog" aria-label="播放《{title}》">
    <span class="poster"><img src="./media/films/{k}.jpg" loading="lazy" width="504" height="896" alt="" /><i><svg><use href="#play"/></svg></i><time>{dur}</time></span>
    <strong>{title}</strong><small>{style} · {lang}</small></button>'''
gallery=f'''<section id="films" class="films"><div class="wrap">
{heading('MAKMOK　/　CODE TO VIDEO','用代码拍短片','11 支样片，三种语言。点击海报，直接观看有声版。')}
<p class="filmdesc">我为 MakMok 提供 Code to Video 样片和配套制作工作流。以多语种版本为例，我保留角色动作和镜头，替换配音，再按语速调整字幕和镜头时长。</p><div class="refs"><a href="../resume/#cv-makmok">看镜头与工作流拆解</a><a href="../resume/#cv-studio">另看 AIUGC 开发</a></div>
<div class="filters" aria-label="按画风筛选">{''.join(f'<button aria-pressed="{str(i==0).lower()}">{label}</button>' for i,label in enumerate(['全部','动态漫画','三维模拟','二维卡通','低多边形','三维叙事']))}</div>
<div class="shelf">{''.join(card(i,t) for i,t in enumerate(films))}</div>
</div></section>
<dialog id="cinema" aria-labelledby="film-title"><div class="cinema-frame">
<video id="film-player" playsinline controls preload="none"></video>
<div class="film-notes"><button id="film-close" autofocus aria-label="关闭播放器">关闭　×</button>
<small class="caption" id="film-number"></small><h2 id="film-title"></h2><p id="film-desc"></p>
<div class="flow-buttons"><button id="film-next">下一支</button><button data-copy id="film-share">复制单片链接</button></div></div>
</div></dialog>'''
gov=f'''<section id="gov" class="wrap public-work">
{heading('PUBLIC SERVICES','把审查规则做成可用的工具','数字浙江 · 工福科技')}
<div class="publicgrid"><div><h3>从一份文件，到一条可核查的疑点</h3>
<p>基层审查人员需要知道哪一条规定可能存在问题，还要能找回判断依据。我把备案审查指引拆成审查事项，通过检索增强生成（RAG）匹配依据，再让模型对照原文给出疑点，留给审查人员复核。指引涉及八个领域、两百余项审查事项。一期重点模块有十余项达到可用标准，约占该模块的一半。达标范围内的审查精准率约 70%。</p>
<div class="refs"><a href="../resume/#cv-review-ai">看验收结果</a>{ext('rdproject','智能审查模块报道')}{ext('rdnews','省人大会议报道')}</div></div>
<div class="filedemo"><small>审查示意　/　虚构文件</small><blockquote>“申请人须在本地设立分支机构。”</blockquote><button id="audit" aria-expanded="false" aria-controls="review">查看疑点与复核步骤　＋</button><p id="review" hidden>定位到“本地设立”这一条件。先检索适用的准入规定，再核对文件的适用对象、上位依据和例外情形。系统保留原句和疑点，交由审查人员判断。</p></div></div>
<div class="government-row" id="supervision"><h3>全域数字法治监督</h3><p>我独立负责监督应用，结合信访和政策文件发现公平竞争问题线索，完成全省培训与项目初验。司法部转载报道介绍了该应用对省、市、县、乡四级监督体系的支持。</p><div class="refs"><a href="../resume/#cv-supervision">看监督案例</a>{ext('court','浙江省检察院报道')}{ext('justice','司法部转载报道')}</div></div>
<div class="government-row" id="union"><h3>浙江数字工会</h3><p>我把组织归属和审批权限分开设计，支持浙里办、浙政钉双端发布，主持全省培训。浙江省总工会与鄂州市总工会的系统均已移交投用。在微信中搜索「浙江数字工会」可查看小程序。</p><div class="refs"><a href="../resume/#cv-permissions">看权限设计</a><a href="../resume/#cv-delivery">看两地交付</a>{ext('unionrelease','双端发布记录')}{ext('unionflow','入会与转会流程')}{ext('union','省总工会案例')}{ext('zjapp','小程序入口说明')}</div></div>
{union_demo.render()}
</section>'''
sections={'projects':projects,'build':build,'films':gallery,'gov':gov,'channel':(src/'accounts.html').read_text()}
player=(src/'player.html').read_text()
review=(src/'review.html').read_text()
icon='''<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
<symbol id="out" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></symbol>
<symbol id="pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="4"/></symbol>
<symbol id="play" viewBox="0 0 24 24"><path fill="currentColor" d="m6 4 13 8-13 8Z"/></symbol></defs></svg>'''
routes={
'product':('AI 产品','AI 产品经理 · 出海 SaaS','Dealism 的五个产品场景','我在 Dealism 负责销售 Agent、自动化和商业化，让商家把社媒问价变成可跟进的线索，并独立开发营销机构版 Team。','看决策复盘','projects'),
'build':('独立开发','独立产品负责人','从达人接入到品牌复盘','我独立设计、开发并推广 Dealism Team。UGC 营销机构可以一次配置多个达人账号，保留各自的话术，再用内容表现向品牌解释下次该投什么。','体验活动交付','build'),
'video':('内容创作','AI 内容产品经理','用代码讲故事','我为 MakMok 提供 Code to Video 样片和配套制作工作流。这里收录了 11 支样片。另有我开发的 AIUGC 数字人工具介绍，以及我的三个个人账号、B 站代表作与小红书复盘。','播放样片','films channel'),
'gov':('政企项目','政企产品经理','从文件审查到省级交付','在数字浙江和工福科技，我把一线人员使用的审查指引、组织权限和审批规则做进系统，负责业务汇报、试用反馈和培训交付。','看政企案例','gov')}
(out/'index.html').write_text(studio.render(host, icon, player, gallery, films, card, cover.render(ext)))
for route,(label,role,tagline,about,cta,order) in routes.items():
    view=route
    seq=order.split()
    base='../'
    pageurl=host+route+'/'
    title=f'Flynn 左逸飞 · {label} | {tagline}'
    contents=''.join(sections[k] for k in seq).replace('@BASE@',base)
    action=f'<a class="text" href="{base}resume/">完整经历 <span aria-hidden="true"></span></a>'
    def destination(target):
        if target in seq or target in ("supervision","union"): return '#'+target
        folder='resume' if target.startswith(('job-', 'cv-')) else 'product' if target.startswith('case') else target
        return f'../{folder}/#{target}'
    focus={
        'build':[('build','独立开发','从达人授权到品牌复盘'),('cv-agency','实际使用','约 56% 同一规则跨周运行，含代建和测试账号'),('cv-attribution','商业验证','规则跨周运行，能证明机构付费吗？')],
        'video':[('films','11 支样片','5 种画风，3 种语言'),('cv-studio','AIUGC 工具','数字人制作与多语种预览'),('channel','个人账号','小红书 30 天曝光超 70 万')],
        'gov':[('gov','智能审查','将文件疑点和原始依据关联'),('supervision','法治监督','从问题线索到全省培训'),('union','数字工会','如何设计跨层级的审批权限')]
    }.get(view,[])
    proof=''.join(f'<a href="{destination(target)}"><small>0{i}</small><b>{name}</b><span>{desc}</span></a>' for i,(target,name,desc) in enumerate(focus,1))
    if route=='product':
        proof=(src/'showcase.html').read_text()+'<p id="module-lead">选择上方项目，体验关键操作。</p><div id="module-outcome" aria-live="polite"></div><a href="'+base+'resume/#cv-agent" id="module-detail">读项目详情</a><a id="module-evidence" href="'+links["onca"]+'" target="_blank" rel="noopener noreferrer">官方产品页</a>'
        proof+='<span hidden>'+''.join(f'<i id="module-{m}"></i>' for m in ['agent','inbox','billing','automation','team'])+'</span>'
    viewer='<link rel="stylesheet" href="../phone.css"/><script defer src="../phone.js"></script><link rel="stylesheet" href="../film-touch.css"/><script defer src="../film-touch.js"></script>' if view=='video' else ''
    picture = host+('media/reel.jpg' if view=='video' else 'media/flynn.jpg')
    feature=cover.featured_work(view,ext) if view in ('gov','build') else player
    hero=f'''<div class="wrap hero"><div class="lead"><div class="eyebrow"><i></i>Flynn 左逸飞　/　作品</div>
<h1>{label}</h1><h2>{tagline}</h2><p data-bio>{about}</p><div class="{"project-selector" if view=="product" else "focus"}">{proof}</div><div class="ctas"><a class="solid" href="#{'walkthrough' if view=='build' else seq[0]}">{cta}</a>{action}</div></div>
{review + '<div id="module-stage" hidden></div>' if view == 'product' else feature}</div>'''
    html=f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>{title}</title><meta name="description" content="{about}"/>
<meta property="og:title" content="{title}"/><meta property="og:description" content="{about}"/>
<meta property="og:type" content="website"/><meta property="og:url" content="{pageurl}"/><meta property="og:image" content="{picture}"/>
<meta name="theme-color" content="#0c0d0f"/><meta name="referrer" content="no-referrer"/>
<link rel="icon" href="{base}mark.svg"/><link rel="stylesheet" href="{base}style.css"/><link rel="stylesheet" href="{base}portfolio.css"/><link rel="stylesheet" href="{base}cv.css"/><link rel="stylesheet" href="{base}review.css"/>
<link rel="stylesheet" href="{base}showcase.css"/><link rel="stylesheet" href="{base}cover.css"/><link rel="stylesheet" href="{base}interaction.css"/><link rel="stylesheet" href="{base}signal.css"/><link rel="stylesheet" href="{base}reel.css"/>
<script defer src="{base}reader.js"></script><script defer src="{base}vendor/anime.min.js"></script><script defer src="{base}showcase.js"></script><script defer src="{base}app.js"></script><script defer src="{base}review.js"></script>
<script defer src="{base}interaction.js"></script><script defer src="{base}reel.js"></script>{viewer}<link rel="stylesheet" href="../edition.css"/><script defer src="../edition.js"></script><link rel="stylesheet" href="../finder.css"/><script defer src="../finder.js"></script><link rel="stylesheet" href="../navigation.css"/></head>
<body data-view="{view}" data-base="{base}" data-url="{pageurl}">{icon}
{navigation.header(view)}
<div class="intro signal" id="home">{hero}</div>
<main>{contents}</main>
<footer><div class="wrap"><a href="#home" class="brand"><img src="{base}mark.svg" alt="" width="40" height="35"/>Flynn</a>{ext('src','本站源码')}<a href="#home">回到顶部</a></div></footer>
<div id="announce" role="status" hidden></div></body></html>'''
    if view=='build':
        html=html.replace('</head>','<link rel="stylesheet" href="../agency.css"/></head>')
    if view=='gov':
        html=html.replace('</head>','<link rel="stylesheet" href="../union-demo.css"/><script defer src="../union-demo.js"></script></head>')
    if view=='video':
        html=html.replace('</head>','<link rel="stylesheet" href="../cuts.css"/><script defer src="../cuts.js"></script></head>')
    page=out/route/'index.html'
    page.parent.mkdir(exist_ok=True)
    page.write_text(html.replace('="./media/','="'+base+'media/'))

# Printable long-form version.
page=out/'resume'/'index.html'
page.parent.mkdir(exist_ok=True)
toc=''.join(f'<a href="#job-{j[0]}"><time>{j[1][:4]}</time>{name}</a>' for name,j in zip(['交易哲学','有赞 ZanAI','数字浙江','工福科技','有赞教育','高途微师','科大讯飞'],career.jobs))
page.write_text(f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<meta name="theme-color" content="#0c0d0f"/><title>Flynn 左逸飞 · 项目经历与作品</title><meta name="description" content="AI 产品、独立开发和推广。查看左逸飞的七段工作经历、产品决策、作品和相关报道。"/>
<meta property="og:image" content="{host}media/flynn.jpg"/><meta property="og:title" content="Flynn 左逸飞 · 项目经历与作品"/>
<link rel="icon" href="../mark.svg"/><link rel="stylesheet" href="../style.css"/><link rel="stylesheet" href="../portfolio.css"/><link rel="stylesheet" href="../cv.css"/><link rel="stylesheet" href="../review.css"/>
<link rel="stylesheet" href="../showcase.css"/><link rel="stylesheet" href="../archive.css"/><script defer src="../reader.js"></script><script defer src="../cv.js"></script><link rel="stylesheet" href="../edition.css"/><script defer src="../edition.js"></script><link rel="stylesheet" href="../finder.css"/><script defer src="../finder.js"></script><link rel="stylesheet" href="../navigation.css"/></head>
<body class="cvpage" data-base="../" data-url="{host}resume/">{navigation.header('resume')}<div class="intro" id="home">
<div class="wrap cvhero"><small class="caption">项目档案　 /　杭州　 /　7 段经历　·　25 个工作案例</small>
<h1>Flynn <em>左逸飞</em></h1><h2>AI 产品经理 · 出海 SaaS 与独立开发</h2>
<p>我负责 Dealism 销售 Agent、自动化和商业化的产品设计，独立开发并推广 Team 版。做增长时，我关心客户付费后还会不会回来。做政务 AI 时，我开始逐项验证模型的判断。这两件事都影响了我做销售 Agent 的方式。</p>
<div class="cvproof projects-five">
<a href="#cv-benchmark"><b>Agent 评测</b><strong>约 60% 至 78%</strong><span>客服离线通过率</span></a>
<a href="#cv-inbox"><b>Inbox</b><strong>约 14% 至 20%</strong><span>注册当日激活率</span></a>
<a href="#cv-credits"><b>商业化</b><strong>首订约 0.5% 持平</strong><span>单渠道月付首次续扣约 50% 至 52%</span></a>
<a href="#cv-instagram"><b>Automation</b><strong>提高约 14 个百分点</strong><span>新注册账号首周跑通 Instagram 的比例</span></a>
<a href="#cv-agency"><b>Team</b><strong>约 56%</strong><span>同一规则跨周运行，含代建和测试账号</span></a></div>
{trails.links()}
<div class="read-note"><a href="../#path">看八年工作里的四个转折</a>　数据已取整，点开项目可查看样本范围与对照条件。</div>
<div class="ability-paths"><b>通用能力</b>{''.join(f'<a href="../#skill-{r.key}">{r.title}</a>' for r in abilities.paths)}</div>
<div class="ability-paths"><b>业务能力</b>{''.join(f'<a href="../#field-{r.key}">{r.title}</a>' for r in abilities.sectors)}</div>
</div></div>
<main id="directory" class="wrap cvgrid"><aside><div class="cvindex"><span class="caption">INDEX　/　履历目录</span>{toc}<a href="#creative"><time>＋</time>个人作品</a><button id="print-cv">打印履历</button><a href="#home">回到顶部</a></div></aside>
<div class="cvmain"><div class="archive-bar"><div><b>项目经历</b><span>25 个工作案例 · 3 项个人实践</span></div><button id="expand-all" aria-expanded="false">全部展开 ＋</button></div>{career.render(ext, True)}
<p class="cvnote">职责与决策由我本人陈述，公开报道用于核对项目背景。情境示例经过改写。业务数据与个人账号数据按各自的时间和样本范围取整，交互演示所用虚构数据单独标注。</p></div>
</main><footer><div class="wrap"><a href="../">Flynn · 作品首页</a><a href="#home">回到顶部</a></div></footer></body></html>''')

for slug in trails.routes:
    folder=out/slug
    folder.mkdir(exist_ok=True)
    (folder/'index.html').write_text(trails.render(slug,host))

import writing
(out/'writing').mkdir(exist_ok=True)
(out/'writing'/'index.html').write_text(writing.render(host))

# Tiny static search index, limited to titles and public navigation.
import finder
finder.build(out, career, abilities, films)

# A returning visitor may have an earlier version of the reader in cache.
# Keep stable page URLs and only change the asset URL if its bytes changed.
import hashlib
import re
from functools import lru_cache

@lru_cache(maxsize=None)
def versioned(relative):
    path=(out/relative).resolve()
    assert path.is_relative_to(out)
    tag=hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    return f'{relative}?rev={tag}'

def asset_url(match):
    return match['start'] + versioned(match['path']) + '"'

for rendered in [out/'index.html',*(out/k/'index.html' for k in (*routes,'resume','writing',*trails.routes))]:
    markup=rendered.read_text()
    markup=re.sub(r'(?P<start>(?:src|href)="\.\.?/)(?P<path>[\w./-]+\.(?:js|css))"', asset_url, markup)
    markup=markup.replace('/mark.svg"', '/'+versioned('mark.svg')+'"')
    markup=markup.replace('<body ', f'<body data-index="{versioned("find.json")}" ',1)
    markup=markup.replace(host+'media/flynn.jpg"',host+versioned('media/flynn.jpg')+'"')
    markup=markup.replace(host+'media/reel.jpg"',host+versioned('media/reel.jpg')+'"')
    rendered.write_text(markup)
