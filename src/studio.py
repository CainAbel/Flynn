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
    bio = 'Flynn 的产品项目、创作和实践记录。'
    cinema=gallery[gallery.index('<dialog'):]
    side=(Path(__file__).parent/'offhours.html').read_text()
    css=''.join(f'<link rel="stylesheet" href="./{f}.css"/>' for f in ['style','portfolio','cover','abilities','phone','studio','screening','offhours','terminal','finder','pocket','lens','navigation','skill-evidence','composition','case-flow','biography','minip','personal','thread','film-arc','reading','explore'])
    js=''.join(f'<script defer src="./{f}.js"></script>' for f in ['reader','vendor/anime.min','app','phone','screening','film-arc','studio','abilities','offhours','cover','scope','finder','lens','pocket','skill-evidence','composition','minip','personal','thread'])
    return f"""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>Flynn · 作品与经历</title>
<meta name="description" content="{bio}"/><meta name="theme-color" content="#0c0d0f"/>
<meta property="og:title" content="Flynn · 作品与经历"/><meta property="og:description" content="{bio}"/>
<meta property="og:image" content="{host}media/home.jpg"/><meta property="og:url" content="{host}"/>
<link rel="icon" href="./mark.svg"/><script src="./explore.js"></script>{css}{js}</head>
<body data-view="studio" data-base="./" data-url="{host}" id="home">{icon}
{navigation.header('studio')}
<main>
<section id="skills" class="frame opening"><div class="hello">
<div class="signature"><h1>能力地图</h1></div>
<div class="intro-copy"><p>选一片，看看我在哪个项目里用过这项能力。</p></div>
<div class="enter"><a href="#industries">按行业看</a><a href="#projects">看产品项目</a><a href="./resume/">完整经历</a></div>
</div>{composition.figure()}</section>
{abilities.reader(career.work)}
{thread.render()}{about()}
{listing(cases)}
{screening.home(films,deck)}{cinema}
{side}
{skill_evidence.render()}
</main>
<footer class="frame colophon"><a href="./">回到主页</a><a class="also" href="#file-agent">接着看　Dealism</a><a class="also" href="#minip">接着看　minip</a><a class="also" href="#films">接着看　代码短片</a></footer>
<div id="announce" role="status" hidden></div></body></html>"""
