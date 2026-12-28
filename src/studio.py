"""Flynn's independent product studio. Reuse the evidence, prototypes and real films."""
from pathlib import Path
import abilities
import composition
import skill_evidence
import career
import screening
import navigation
import writing
import thread
import trails

from spotlight import listing

def notes(cases):
    data=[
        ('team','一套规则，<br>怎么交给多个达人？','我把品牌配置分发成独立副本。默认先让达人核对帖子和话术，也支持运营确认范围后直接启用。下发成功且观察满两周的接收账号中，约 56% 两周都跑通同一规则，约 48% 至少运行了 7 天。Team 含代建和测试账号。','agency','查看规则复用'),
        ('agent','顾客问价，<br>AI 该在哪一步停下？','和强化转接版相比，调整版商品问答通过率从约 13% 升至 80%，应转人工命中率却从约 96% 降至 85%。我会把投诉、退款和明确要求人工的场景单独复测。','benchmark','对照三个版本'),
        ('billing','涨价后付费回落，<br>我先查了试用记录','一周抽样里，约七成用完额度的账号没有打开过付费页。有的商家光是导入历史消息就会用完额度。我测算了基础接待、分析与跟进的成本，提出单卖基础接待，最终保留订阅周期，按任务计量。','credits','核对首订与续费')]
    left=''.join(f'<div data-note="{k}"{"" if n==0 else " hidden"}><h2>{heading}</h2><p>{body}</p><a href="./resume/#cv-{slug}">{label}</a></div>' for n,(k,heading,body,slug,label) in enumerate(data))
    return f'<section id="notes"><div class="frame notes"><div class="margin-note"><small>DEALISM　/　决策手记</small>{left}</div>{cases}</div></section>'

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
    return f"""<section class="frame block" id="about">
    <div class="partition"><b>经历</b><a href="./resume/">完整履历与作品</a></div>
    <div class="bio"><div class="bio-letter">
      <div class="bio-byline"><h2>Flynn<span>.</span></h2><h3>左逸飞 · 杭州</h3></div>
      <p class="bio-question">最后一步，谁来拍板？</p>
      <p>做<a href="./gov/#membership">数字工会</a>时，我把查看权和审批权分开。到了 Dealism，我把同样的思路用在消息上。店员接手后，AI 可以继续拟稿，<a href="./product/#module-inbox">下一句发不发</a>，由店员决定。</p>
      <p>运营<a href="#channel">自己的账号</a>时，我又遇到一个选择。观众想持续追的内容，该做成主号的一个栏目，还是值得单开一个号？我把这个判断放在了 <a href="#minip">minip</a> 的第一步。等账号定下来，再选制作工作流。</p>
      <small>我用 Figma 画交互，用 SQL 查使用路径，和 Codex、Claude 一起写代码。做短片时，我用 Blender、Remotion 和 FFmpeg 处理镜头与声音。</small>
      <a class="earlier" href="./journey/">五段过往经历，怎样影响我做 AI 产品</a>
    </div>
    <div class="years">{jobs}</div></div></section>"""

def render(host, icon, deck, gallery, films, card, cases):
    bio = '我是 Flynn，做海外 AI 销售产品，独立设计、开发和推广 Dealism Team。这里有产品决策、使用结果、独立项目和短片作品。'
    cinema=gallery[gallery.index('<dialog'):]
    side=(Path(__file__).parent/'offhours.html').read_text()
    css=''.join(f'<link rel="stylesheet" href="./{f}.css"/>' for f in ['style','portfolio','cover','abilities','phone','studio','screening','offhours','terminal','finder','companion','pocket','lens','navigation','skill-evidence','composition','case-flow','biography','minip','personal','thread','film-arc'])
    js=''.join(f'<script defer src="./{f}.js"></script>' for f in ['reader','vendor/anime.min','app','studio','abilities','phone','screening','offhours','cover','scope','finder','companion','lens','pocket','skill-evidence','composition','minip','personal','thread','film-arc'])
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
<p>我做了 <a href="#path">8 年产品</a>。在 <a data-axis="ai" href="./product/">Dealism</a>，我负责销售 Agent 和<a data-axis="business" href="#work-billing">商业化</a>。为让营销机构能同时管理多位达人，我独立设计、开发并推广了 <a data-axis="build" href="#work-team">Team 版</a>。</p>
<p>我也运营<a data-axis="growth" href="#channel">三个内容账号</a>，正在独立开发 <a class="building" data-axis="build" href="#minip"><i aria-hidden="true"></i>minip</a>，帮创作者从一个 IP 主号规划矩阵、制作内容和排期。</p>
</div>
<div class="highlights" role="group" aria-label="重点成果">
<a href="#work-agent" data-axis="ai"><strong>78%</strong><span>客服离线通过率<small>Agent 原版约 60%</small></span></a>
<a href="#work-automation" data-axis="growth"><strong>+14<em>个百分点</em></strong><span>首周激活率<small>Instagram 新客</small></span></a>
<a href="#work-team" data-axis="build"><strong>56%</strong><span>Team 跨周复用<small>含代建和测试账号</small></span></a>
</div>
<div class="enter"><a href="./ai/">AI 产品精选</a><a href="./resume/">完整经历</a><a class="fan" href="#films" aria-label="看我为 MakMok 做的 11 支短片"><i aria-hidden="true"><img alt="" src="./media/loops/station.jpg"><img alt="" src="./media/loops/key.jpg"><img alt="" src="./media/loops/bus.jpg"></i>看短片</a></div>
</div>{composition.figure()}</section>
{abilities.reader(career.work)}
{thread.render()}
{listing()}<div class="frame by-topic">{trails.links('./')}</div>
{writing.shelf()}
{skill_evidence.render()}{notes(cases)}
{screening.home(films,card,deck)}{cinema}
{side}
{about()}
</main>
<footer class="frame colophon"><a href="#home">Flynn</a><a href="https://github.com/CainAbel/Flynn" target="_blank" rel="noopener noreferrer">GitHub</a><a href="#home">回到顶部</a></footer>
<div id="announce" role="status" hidden></div></body></html>"""
