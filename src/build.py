"""Render all public entry points from the same cases, reels, and references."""
from pathlib import Path
from html import escape
import json
src = Path(__file__).resolve().parent
out = src.parent / "public"
links = json.loads((src/'links.json').read_text())
host='https://flynn-works.pages.dev/'
def ext(key,label):
    return f'<a class="external" href="{links[key]}" target="_blank" rel="noopener noreferrer">{label} ↗</a>'
def heading(n,h,detail):
    return f'<div class="title"><div><small class="caption">{n}</small><h2>{h}</h2></div><p>{detail}</p></div>'

projects = f'''<section class="wrap projects" id="projects">
{heading('PRODUCT CASES','从第一次使用到持续付费','以下为交互示例，使用虚构账号与数据。')}
<div class="work"><div id="cases" aria-label="产品案例"></div><div class="demo" id="demo"></div></div>
<div class="decisions"><h3>怎样判断产品有用？</h3><div class="method">
<article><b>01　首次激活</b><p>商家保存规则后，顾客不一定收到私信。我把授权、规则创建和首次执行成功拆开看，优先定位在哪一步流失。</p></article>
<article><b>02　次周留存</b><p>首周规则执行成功的商家中，有多少到了第二周还在持续触发？我会把规则持续运行和商家主动登录分开统计。</p></article>
<article><b>03　首次付费</b><p>按注册月份比较同一窗口内的首笔实付。再按支付方式拆开，区分商家未到结账页、支付失败和后续退款。</p></article></div></div></section>'''

build = f'''<section id="build" class="engineering"><div class="wrap">
{heading('INDEPENDENT BUILD','从原型到上线','Dealism Team · 产品设计、开发维护与推广演示')}
<div class="devgrid"><div class="devcopy"><h3>一个团队，怎样接入不同客户的账号？</h3>
<p>一家营销机构同时服务多个品牌。让运营逐个登录客户账号，授权出了问题很难定位。我的做法是先建立项目，再邀请客户授权。运营能在项目内看到哪些账号已经接入，哪些还需要客户操作。</p>
<p>从 2026 年 8 月的独立 Demo 开始，我负责设计、开发、上线维护和推广演示，并把首次接入流程写成中、英、西、葡四种语言的指南。</p>
<div class="refs">{ext('team','Team 产品页')}{ext('manual','实际使用指南')}</div></div>
<div class="workbench"><aside>FLOW PREVIEW　/　模拟项目</aside><h3>山野露营 · 账号接入</h3>
<div id="flow" aria-live="polite"></div><div class="flow-buttons"><button id="step" type="button">生成邀请</button><button id="reset" type="button">重新体验</button></div></div>
</div>
<div class="sourcebar"><b>这个作品站也可以拆开看</b><div>{ext('model','Blender 播放器建模')}{ext('code','交互逻辑')}{ext('src','GitHub 仓库')}</div></div>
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
<p class="filmdesc">我负责从选题拆解、样片制作到工作流设计。把角色动作、镜头和配音对齐后，拆出每集要替换的台词和场景，保留可以复用的程序。</p>
<div class="filters" aria-label="按画风筛选">{''.join(f'<button aria-pressed="{str(i==0).lower()}">{label}</button>' for i,label in enumerate(['全部','动态漫画','三维模拟','二维卡通','低多边形','三维叙事']))}</div>
<div class="shelf">{''.join(card(i,t) for i,t in enumerate(films))}</div>
</div></section>
<dialog id="cinema" aria-labelledby="film-title"><div class="cinema-frame">
<video id="film-player" playsinline controls preload="none"></video>
<div class="film-notes"><button id="film-close" autofocus aria-label="关闭播放器">关闭　×</button>
<small class="caption" id="film-number"></small><h2 id="film-title"></h2><p id="film-desc"></p>
<div class="flow-buttons"><button id="film-next">下一支　→</button><button data-copy id="film-share">复制单片链接</button></div></div>
</div></dialog>'''
gov=f'''<section id="gov" class="wrap public-work">
{heading('PUBLIC SERVICES','把审查规则做成可用的工具','数字浙江 · 工福科技')}
<div class="publicgrid"><div><h3>从一份文件，到一条可核查的疑点</h3>
<p>基层审查人员需要知道哪一条规定可能存在问题，还要能找回判断依据。我把备案审查指引拆成审查事项，通过检索增强生成（RAG）匹配依据，再让模型对照原文给出疑点，留给审查人员复核。</p>
<div class="refs">{ext('rd','人大会议报道')}{ext('rdnews','浙江在线')}</div></div>
<div class="filedemo"><small>审查示意　/　虚构文件</small><blockquote>“申请人须在本地设立分支机构。”</blockquote><button id="audit" aria-expanded="false" aria-controls="review">查看疑点与复核步骤　＋</button><p id="review" hidden>定位到“本地设立”这一条件。先检索适用的准入规定，再核对文件的适用对象、上位依据和例外情形。系统保留原句和疑点，交由审查人员判断。</p></div></div>
<div class="government-row"><h3>全域数字法治监督</h3><p>独立负责监督应用建设，从信访和政策文件中筛选线索，向业务处室汇报并组织全省培训。公开报道介绍了该应用与其他省级系统的协作。</p>{ext('court','浙江省检察院报道')}</div>
<div class="government-row"><h3>浙江数字工会</h3><p>为浙江省、鄂州市总工会设计组织、会员和权限体系，重构审批流程并负责培训交付。在微信中搜索「浙江数字工会」可查看小程序。</p><div class="refs">{ext('union','省总工会案例')}{ext('zjapp','小程序入口说明')}</div></div>
</section>'''
roles=[
('2025.07 至今','交易哲学','独立负责 Dealism 产品工作。围绕社媒获客，设计对话 Agent、Inbox、Instagram 自动化、定时任务及 Agent 评测标准，推进订阅向积分计费改造。随后独立推进 Team 版的设计、开发、维护和推广演示，开发 AIUGC 数字人生产工具与数据看板，现负责 MakMok 样片和工作流。',[('team','Team'),('ig','Automation')]),
('2025.01 – 07','有赞 ZanAI','针对商家接待顾客和内部销售接收新线索两种场景，分别为企微助手提供 AI 销售能力，为销售开发代表（SDR）提供自动接待 Agent。7 月随项目独立，加入交易哲学。',[('zanai','有赞产品发布报道')]),
('2023.10 – 2025.01','数字浙江','负责司法厅全域数字法治监督与人大智能备案审查。从业务访谈、监督模型设计到省级汇报和培训，将审查指引落到可以逐条复核的报告。',[('court','监督应用报道'),('rd','备案审查报道')]),
('2022.08 – 2023.09','工福科技','不同层级的工会共用一套组织结构，各处室又有不同的审批要求。我设计组织、会员及权限体系，支持浙里办和浙政钉发布，向浙江与鄂州两地总工会交付。',[('union','数字工会案例')]),
('2021.08 – 2022.04','有赞教育','跟访未启用教务的美育机构，将线下课交易和履约拆成连续步骤，协同定义激活漏斗和各子模块留存，依据商家反馈改进教务流程。',[('edu','线下课使用教程')]),
('2019.08 – 2021.08','高途微师','为中小商家优化从注册到激活的路径，独立完成微师作业 MVP 和内测，接入投放渠道，并建设覆盖直播、音视频与图文的审核系统。',[('weishi','微师作业小程序')]),
('2018.07 – 2019.08','科大讯飞','负责酷音彩铃订购体验，通过 A/B 测试比较订购路径，结合用户行为与偏好调整推荐策略。',[('kuyin','酷音铃声')])]
history='<section class="wrap journey" id="journey"><div><small class="caption">EXPERIENCE</small><h2>工作经历</h2><p>重庆邮电大学 · 信息管理与信息系统本科<br>公开资料用于了解产品与项目背景，个人职责由我陈述。</p></div><div class="history">'+''.join(f'<details {"open" if i==0 else ""}><summary><time>{date}</time><b>{org}</b></summary><p>{txt}</p><div class="refs">'+''.join(ext(k,l) for k,l in refs)+'</div></details>' for i,(date,org,txt,refs) in enumerate(roles))+'</div></section>'
sections={'projects':projects,'build':build,'films':gallery,'gov':gov,'channel':(src/'accounts.html').read_text(),'journey':history}
player=(src/'player.html').read_text()
icon='''<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
<symbol id="out" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></symbol>
<symbol id="pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="4"/></symbol>
<symbol id="play" viewBox="0 0 24 24"><path fill="currentColor" d="m6 4 13 8-13 8Z"/></symbol></defs></svg>'''
routes={
'product':('AI 产品','AI 产品经理','从销售 Agent 到商业化','8 年产品经验，负责 Dealism 销售 Agent 和出海支付。我独立设计、开发并推广了面向营销机构的 Team 版。','看产品决策','projects build films channel gov journey'),
'build':('独立开发','独立产品开发','一个人负责一个产品','我把营销机构的跨账号协作需求做成 Dealism Team。从原型验证、产品设计到开发维护，我也负责向客户演示并编写多语言指南。','体验账号接入','build projects films channel gov journey'),
'video':('内容创作','AI 内容产品经理','用代码讲故事','我为 MakMok 设计视频工作流，制作了 11 支不同画风的样片，也在 B 站、小红书和微信视频号运营个人账号。','播放样片','films channel projects build gov journey'),
'gov':('政企项目','政企产品经理','从业务规则到系统交付','我做过浙江省司法厅的数字法治监督、人大备案审查和数字工会。关注一线人员如何使用系统，也负责项目汇报、培训与交付。','看政企案例','gov journey projects build films channel')}
for route in ['',*routes]:
    view=route or 'product'
    label,role,tagline,about,cta,order=routes[view]
    seq=order.split()
    base='../' if route else './'
    nav=''.join(f'<a href="{base}{k}/"'+(' aria-current="page"' if k==view else '')+'>'+v[0]+'</a>' for k,v in routes.items())
    pageurl=host+(route+'/' if route else '')
    title=f'Flynn 左逸飞 · {role} | {tagline}'
    action='<a class="text" href="#films"><svg><use href="#play"/></svg>看 11 支样片</a>'
    if view=='video':action='<a class="text" href="#channel">看个人账号　↓</a>'
    if view=='gov':action='<a class="text" href="#journey">工作经历　↓</a>'
    if view=='build':action=ext('src','查看源码')
    contents=''.join(sections[k] for k in seq)
    picture = host+'media/reel.jpg'
    html=f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>{title}</title><meta name="description" content="{about}"/>
<meta property="og:title" content="{title}"/><meta property="og:description" content="{about}"/>
<meta property="og:type" content="website"/><meta property="og:url" content="{pageurl}"/><meta property="og:image" content="{picture}"/>
<meta name="theme-color" content="#f1f4fa"/><meta name="referrer" content="no-referrer"/>
<link rel="icon" href="{base}mark.svg"/><link rel="stylesheet" href="{base}style.css"/><link rel="stylesheet" href="{base}portfolio.css"/>
<script defer src="{base}app.js"></script></head>
<body data-view="{view}" data-base="{base}" data-url="{pageurl}">{icon}
<div class="intro" id="home"><header class="wrap"><a class="brand" href="{base}"><img src="{base}mark.svg" width="42" height="40" alt=""/>Flynn</a>
<nav aria-label="按方向浏览">{nav}</nav><button id="share-page" data-copy><svg><use href="#out"/></svg>复制本页链接</button></header>
<div class="wrap hero"><div class="lead"><div class="eyebrow"><i></i>杭州　·　开放合作与工作机会</div>
<h1>Flynn <span>左逸飞</span></h1><h2>{role}</h2><p>{about}</p><div class="ctas"><a class="solid" href="#{seq[0]}">{cta}<svg><use href="#arrow"/></svg></a>{action}</div></div>
{player}</div>
<div class="wrap quick" aria-label="页内目录">{''.join(f'<a href="#{k}">'+{'projects':'产品决策','build':'原型与代码','films':'样片库','channel':'个人账号','gov':'政企案例','journey':'工作经历'}[k]+'</a>' for k in seq)}</div></div>
<main>{contents}</main>
<footer><div class="wrap"><a href="#home" class="brand"><img src="{base}mark.svg" alt="" width="40" height="35"/>Flynn</a>{ext('src','本站源码')}<a href="#home">回到顶部 ↑</a></div></footer>
<div id="announce" role="status" hidden></div></body></html>'''
    page=out/route/'index.html'
    page.parent.mkdir(exist_ok=True)
    page.write_text(html.replace('="./media/','="'+base+'media/'))
