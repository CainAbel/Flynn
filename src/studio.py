"""Flynn's independent product studio. Reuse the evidence, prototypes and real films."""
from pathlib import Path
import abilities
import composition
import skill_evidence
import career
import screening
import navigation
import thread

from spotlight import listing

def about():
    past=[
       ('交易哲学','负责 Dealism 销售 Agent 与计费，独立设计、开发并推广 Team 版'),
       ('有赞 ZanAI','为企微助手设计 AI 销售功能，为内部 SDR 设计自动接待流程'),
       ('数字浙江','智能审查一期达标事项精准率约 70%，法治监督应用通过初验'),
       ('工福科技','重构审批权限，主持全省培训，浙江与鄂州两套系统交付投用'),
       ('有赞教育','改进线下课履约流程，美育机构教务激活率相对提升约 12%'),
       ('高途微师','任内新增激活 B 端用户超 15 万，独立设计的作业产品次周留存超 25%'),
       ('科大讯飞','优化选铃和订购流程，订购率相对提升约 25%，节省约一至两人的运营工作量')]
    def signature(key):
        cases={c.id for c in career.work[key]}
        return ' '.join(p.key for p in abilities.paths if p.cases & cases)
    jobs=''.join(f'<a data-career="{signature(key)}" href="./resume/#job-{key}"><time>{date}</time><strong>{name}</strong><span>{scope}</span></a>' for (key,date,*_), (name,scope) in zip(career.jobs,past))
    return f"""<section id="about" class="frame" aria-label="七段任职经历" hidden>
    <div class="tenure"><h2>任职时间与项目</h2><a href="./resume/">完整履历</a>
       <button type="button" aria-label="收起任职经历">收起</button></div>
    <div class="years">{jobs}</div>
    <div class="toolkit"><p>我用 Figma 设计交互，SQL 分析使用路径，和 Codex、Claude 一起写代码。短片制作常用 Blender、Remotion 和 FFmpeg。</p>
    <a class="earlier" href="./journey/">早期五段工作怎样影响了我做 AI 产品</a></div></section>"""

def render(host, icon, deck, gallery, films, cases):
    bio = '我是 Flynn，做海外 AI 销售产品，独立设计、开发和推广 Dealism Team。这里有产品决策、使用结果、独立项目和短片作品。'
    cinema=gallery[gallery.index('<dialog'):]
    side=(Path(__file__).parent/'offhours.html').read_text()
    css=''.join(f'<link rel="stylesheet" href="./{f}.css"/>' for f in ['style','portfolio','cover','abilities','phone','studio','screening','offhours','terminal','finder','pocket','lens','navigation','skill-evidence','composition','case-flow','biography','minip','personal','thread','film-arc','reading'])
    js=''.join(f'<script defer src="./{f}.js"></script>' for f in ['reader','vendor/anime.min','app','studio','abilities','phone','screening','offhours','cover','scope','finder','lens','pocket','skill-evidence','composition','minip','personal','thread','film-arc'])
    return f"""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>Flynn 左逸飞 · AI 产品经理与独立开发者</title>
<meta name="description" content="{bio}"/><meta name="theme-color" content="#0c0d0f"/>
<meta property="og:title" content="Flynn 左逸飞 · AI 产品经理与独立开发者"/><meta property="og:description" content="{bio}"/>
<meta property="og:image" content="{host}media/flynn.jpg"/><meta property="og:url" content="{host}"/>
<link rel="icon" href="./mark.svg"/>{css}{js}</head>
<body data-view="studio" data-base="./" data-url="{host}" id="home">{icon}
{navigation.header('studio')}
<main>
<section id="skills" class="frame opening"><div class="hello">
<div class="signature"><h1>Flynn</h1>
<h2>AI 产品经理 <i>/</i> 独立开发者</h2></div>
<div class="intro-copy">
<p><a href="#path">8 年产品经验</a>。我负责 Dealism 的销售 Agent 和<a data-axis="business" href="#work-billing">商业化</a>，独立开发并推广机构版 <a data-axis="build" href="#work-team">Team</a>。</p>
</div>
<div class="highlights" role="group" aria-label="Dealism 三项结果，数据取整，点开可查看对照">
<a href="#work-agent" data-axis="ai"><strong>78%</strong><span>客服离线通过率<small>原版约 60%</small></span></a>
<a href="#work-automation" data-axis="growth"><strong>+14<em>个百分点</em></strong><span>新客首周激活<small>IG · 11 月比 9 月</small></span></a>
<a href="#work-team" data-axis="build"><strong>{career.results['agency'].value.removeprefix('约 ')}</strong><span>Team 跨周运行<small>含代建及测试</small></span></a>
</div>
<div class="enter"><a href="#projects">代表项目</a><a href="./resume/">完整履历</a><a href="#films">短片</a><a class="building" href="#minip"><i aria-hidden="true"></i>minip</a></div>
</div>{composition.figure()}</section>
{abilities.reader(career.work)}
{thread.render()}{about()}
{listing(cases)}
{screening.home(films,deck)}{cinema}
{side}
{skill_evidence.render()}
</main>
<footer class="frame colophon"><a href="#home">Flynn</a><a href="https://github.com/CainAbel/Flynn" target="_blank" rel="noopener noreferrer">GitHub</a><a href="#home">回到顶部</a></footer>
<div id="announce" role="status" hidden></div></body></html>"""
