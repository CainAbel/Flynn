"""Short reader experiments built on the same public comparisons as the case archive."""
from math import sin,cos,pi
from html import escape
import navigation
from results import comparisons

# Each piece holds one variable still and changes a single comparison.
essays = [
('answer','销售 Agent','多答对了问题，AI 就能接手销售吗？',
 '我会先翻出它没转给店员的那几句话。',
 '有张价目表，回答「租一天多少钱」就很简单。把问题改成「周六能给我留一顶吗」，同一个数字还在，决定权却变了。看到租金不等于看到了周六的库存。',
 '我翻过近两万段商家会话，另外建了约 200 条固定的多轮用例。第一次看结果，把调整版和原版放在一起，客服专项的通过率从约 60% 到了 78%。这次我想换个问法。跟最谨慎的那个版本比，让 AI 多开口，代价是什么？',
 'benchmark',(
   ('先看原版','原版','调整版',0,'客服专项和四类任务合计都提高了。两项平均数里，看不出哪些顾客本该得到人的帮助。'),
   ('换成强化转接版','强化转接版','调整版',2,'商品问答恢复了。但在应该转人工的用例里，命中率回落了约 11 个百分点。两次比较的对照版本和任务都不同。')),
 '固定多轮用例，离线评测。每次都与同一调整版比较。',
 '我把报价、追问和承诺拆开了。资料齐全就答，缺规格就追问，需要预留库存就让销售确认。销售先开口时，AI 回到草稿模式。',
 '下次验收，我会把退款、投诉和明确要求人工的对话单列。商品题多答对一条，不该抵掉一句越权的承诺。',
 ('product/?baseline=handoff#tradeoff','对照三版评测'),('resume/#cv-inbox','看销售接管设计')),
('renewal','商业化','续扣率升到了 58%，积分制就做对了吗？',
 '第一次续费的商家，给出了另一个答案。',
 '我接手 Dealism 商业化时，涨价后付费回落。查试用记录时发现，抽样那一周，用完额度的新账号里约七成都没打开过付费页。光是导入旧消息，就可能先把额度花完。',
 '我测算接待、分析、跟进各自的成本，提过把基础接待单独卖。最终保留订阅周期，改成按任务扣积分。我负责用量明细和旧权益迁移，也参与了扣费公式的修改与测试。迁移后，同一渠道的整体续扣率上升了。',
 'credits',(
   ('全部到期订阅','迁移前','迁移后',2,'两期相差约 14 个百分点。后一期里，已经续过费的老订阅占比更高。'),
   ('只看第一次到期','迁移前','迁移后',1,'只保留第一次到期的订阅，差距缩小到约 2 个百分点。老订阅占比不同，会改变整体结果。')),
 '同一渠道的月付订阅，按预期到期日分组。迁移前后各取 31 天。',
 '另看 7 月和 9 月注册的外部新客，两周首订实付率都在 0.5% 左右。同样两个月，外部账号的订阅净收款按币种看，雷亚尔约增 9%，美元约降 50%。它们不适合直接相加。',
 '我想接下来验证一件小事。商家第一次看到余额时，也让他看到刚接住的有效询价。价格和入口不动，再看首次实付和退款。这个实验还有待验证。',
 ('product/#metrics-net','按币种核对净收款'),('resume/#cv-credits','看积分迁移过程')),
('people','独立开发','一个人管多个账号，算团队协作吗？',
 '规则跑起来了。谁在一起工作，还得另查。',
 '以前做数字工会，我得先弄明白一份申请属于哪个组织，再问谁能看、谁能批。后来独立开发 Dealism Team，有个相似的问题。机构能替达人配好接待规则，最后该由谁来启用？',
 '我复用了渠道授权和消息服务，给每个达人分发一份可以单独修改的配置。默认先核对帖子和开场白，再启用。机构运营能看分发进度，品牌拿到按帖统计的只读报告。做完推广演示，我想知道交付后的第二周，这些规则还在跑吗？',
 'agency',(
   ('全部接收账号','至少成功一次','两周均成功',0,'把代建和测试都算进去，约 56% 的接收账号在两周里都跑通了同一条规则。'),
   ('只看双方均为外部','至少成功一次','两周均成功',1,'跨周运行的比例更高。但样本集中在少数项目，不能拿 83% 代表所有机构。')),
 '下发成功且观察满两周，按接收账号去重。右侧要求同一条规则在两周内每周都成功运行。',
 '我能从执行记录验证规则是否持续运转。可就算好几个账号都在跑，也可能是一位运营代管。要证明协作，我还得看到同一个项目里不同成员持续操作。',
 '同样，有人开通权限后付过钱，也要把订单和机构项目连起来才算数。交付、协作、采购，我给它们分别留了一道核对手续。',
 ('build/#walkthrough','体验一次活动交付'),('resume/#cv-attribution','看协作与付费记录'))
]

def sketch(idx):
    """Three small generative studies for the essays, from a shared family of ruled lines."""
    lines=''
    for j in range(26):
        v=j/25
        coords=[]
        for k in range(33):
            u=k/32
            if idx==0:
                x=3+u*61
                y=25+sin(u*pi*2-1.2+v*2.55)*(8+9*sin(pi*u))+4*(v-.5)
            elif idx==1:
                a=u*pi*2
                x=33+cos(a)*18+8*sin(v*pi*2)
                y=25+sin(a)*13+7*cos(v*pi*2)
            else:
                x=5+v*56+sin(u*pi*2)*6
                y=25+(u-.5)*(37-23*sin(v*pi)) + sin(v*2*pi+.6)*7
            coords.append(f'{x:.1f},{y:.1f}')
        lines+=f'<polyline points="{" ".join(coords)}"/>'
    return f'<svg class="weave w{idx}" aria-hidden="true" viewBox="0 0 66 50">{lines}</svg>'

def shelf():
    previews=''
    for i,item in enumerate(essays):
        key,topic,question,*_=item
        headline=('多答对了，AI 就能接手销售吗？','续扣率上升，积分制就做对了吗？','一个人管多个号，算协作吗？')[i]
        axis=('ai','business','collab')[i]
        previews+=f'<a data-axis="{axis}" href="./writing/#{key}">{sketch(i)}<span><small>{topic}</small>{headline}</span></a>'
    return f'<section id="letters" class="frame"><h2>产品随笔</h2>{previews}</section>'

def entry(i):
    key,topic,question,lead,story,point,source,choices,scope,insight,last,primary,secondary=essays[i]
    btns=panes=''
    data=comparisons[source][1]
    for n,(label,lhs,rhs,start,result) in enumerate(choices):
        btns+=f'<button aria-pressed="{str(n==0).lower()}" aria-controls="{key}-{n}" type="button">{label}</button>'
        tracks=''
        for idx,(name,before,after) in enumerate(data[start:start+(2 if source=="benchmark" else 1)]):
            pct=lambda a:int(a.split()[-1][:-1])
            a,b=pct(before),pct(after)
            title='接收账号占比' if source=='agency' else name
            tracks+=f"""<div class="measure"><div><span>{title}</span><b>{lhs} {a}%</b><b>{rhs} {b}%</b></div>
            <div class="axisline" aria-hidden="true" style="--a:{a}%;--b:{b}%"><i></i><em></em></div></div>"""
        panes+=f'<div class="plot" id="{key}-{n}"{"" if not n else " hidden"}>{tracks}<p>{result}</p></div>'
    linka,linkb=[f'<a href="../{x}">{y}</a>' for x,y in (primary,secondary)]
    nxt=essays[(i+1)%len(essays)]
    return f"""<article id="{key}" class="essay">
       <div class="by">{sketch(i)}<span>Flynn　 /　{topic}　 /　随笔 0{i+1}</span></div>
       <h1 tabindex="-1">{question}</h1><p class="dek">{lead}</p>
       <p>{story}</p><p>{point}</p>
       <figure><div class="basis" role="group" aria-label="更改比较口径">{btns}</div>
       <div aria-live="polite">{panes}</div><figcaption>数据取整。{scope}</figcaption></figure>
       <p>{insight}</p><p>{last}</p>
       <div class="more">{linka}{linkb}</div>
       <a href="#{nxt[0]}" class="next"><small>下一篇</small>{nxt[2]}</a>
       </article>"""

def render(host):
    nav=''.join(f'<a href="#{entry[0]}"><small>0{i+1}</small>{entry[1]}</a>' for i,entry in enumerate(essays))
    content=''.join(entry(i) for i in range(len(essays)))
    css=''.join(f'<link rel="stylesheet" href="../{f}.css"/>' for f in ('style','finder','navigation','writing'))
    js=''.join(f'<script defer src="../{f}.js"></script>' for f in ('writing','reader','finder'))
    return f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
    <title>Flynn · 产品随笔</title><meta name="description" content="做销售 Agent、改计费、独立开发 Team，我怎样衡量结果。"/>
    <meta property="og:title" content="Flynn · 产品随笔"/><meta property="og:description" content="三篇关于 AI、续费与团队协作的随笔，附可切换的对照数据。"/>
    <meta property="og:url" content="{host}writing/"/><meta property="og:image" content="{host}media/flynn.jpg"/>
    <link rel="icon" href="../mark.svg"/>{css}{js}</head>
    <body id="home" data-base="../" data-view="writing" data-url="{host}writing/">{navigation.header('writing')}
    <main class="desk"><aside aria-label="随笔目录">{nav}<a href="../#letters">回到主页</a></aside>
    <div>{content}</div></main></body></html>"""
