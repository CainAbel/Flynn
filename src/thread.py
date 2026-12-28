"""One short story for each turning point, with direct evidence for the reader."""
from html import escape

turns = [
    ('growth', '2018', '产品增长', '科大讯飞 · 高途微师 · 有赞教育',
     '从提高订购率，到追踪付费后的使用和留存。',
     (('resume/#cv-ring','彩铃订购'),('resume/#cv-homework','作业留存'),('resume/#cv-schools','教务激活'))),
    ('review', '2022', '政务与 AI', '工福科技 · 数字浙江',
     '把两百多项法规审查要求，拆成能逐条验收的任务。',
     (('gov/#membership','工会审批'),('resume/#cv-review-ai','审查验收'))),
    ('sales', '2025', 'AI 销售', '有赞 ZanAI · 交易哲学',
     '从企微自动接待，到海外商家的询价与跟进。',
     (('resume/#cv-reception','企微接待'),('#work-agent','销售评测'))),
    ('build', '现在', '独立开发', 'Dealism Team · 个人项目 minip',
     '从为机构批量配置达人账号，到自己做创作工具。',
     (('#work-team','Team 的交付结果'),('#channel','我的账号'),('#minip','体验 minip')))
]

def render():
    stops=stories=''
    for i,(key,year,name,org,title,links) in enumerate(turns):
        on=str(i==2).lower()
        stops+=f'<button type="button" data-stop="{key}" aria-pressed="{on}" aria-controls="turn-{key}"><time>{year}</time><span>{name}</span></button>'
        proof=''.join(f'<a href="{href if href.startswith("#") else "./"+href}">{text}</a>' for href,text in links)
        stories+=f"""<div id="turn-{key}" class="thread-story" aria-hidden="{'false' if i==2 else 'true'}"{'' if i==2 else ' inert'}>
          <div class="thread-org">{org}</div><h3>{escape(title)}</h3>
          <div class="thread-links">{proof}</div></div>"""
    return f"""<section id="path" class="frame" aria-labelledby="path-heading">
      <div class="thread-picker">
        <div class="thread-title"><h2 id="path-heading">我的八年</h2><a href="#about" aria-expanded="false" aria-controls="about">七段任职</a></div>
        <div class="thread-rail" role="group" aria-label="选择工作阶段">
          <canvas width="1040" height="152" aria-hidden="true"></canvas>
          {stops}
        </div>
      </div>
      <div class="thread-pages" aria-live="polite" aria-atomic="true">{stories}</div>
    </section>"""
