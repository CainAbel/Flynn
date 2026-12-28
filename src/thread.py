"""One short story for each turning point, with direct evidence for the reader."""
from html import escape

turns = [
    ('growth', '2018', '产品增长', '科大讯飞 · 高途微师 · 有赞教育',
     '付过钱的用户，后来还在用吗？',
     '在讯飞，我改了选铃和订购流程，订购率相对提高约 25%。到微师做作业产品，我开始看次周留存。在有赞教育，我又往后追了一步。课卖出去了，机构排课了吗？',
     (('resume/#cv-ring','彩铃订购'),('resume/#cv-homework','微师作业'),('resume/#cv-schools','教务激活'))),
    ('review', '2022', '政务与 AI', '工福科技 · 数字浙江',
     '模型标出的疑点，谁来复核？',
     '做数字工会时，我把查看权和审批权分开。后来做省级法规审查，我把两百多项要求逐项拆开验收。模型标出疑点，审查人员还要能回到原文核对依据。',
     (('gov/#membership','体验审批分工'),('resume/#cv-review-ai','看审查如何验收'),('resume/#cv-supervision','法治监督'))),
    ('sales', '2025', 'AI 销售', '有赞 ZanAI · 交易哲学',
     '把一次询价交给 AI，交到哪一步？',
     '在有赞，我为企微商家和内部销售做自动接待。到了 Dealism，我把报价和承诺分开。AI 可以按价目表回答租金，顾客想预留周六的帐篷，就要让店员核对库存。',
     (('resume/#cv-reception','有赞的两种接待'),('#work-agent','我怎么评测'),('#work-inbox','店员如何接手'))),
    ('build', '现在', '独立开发', 'Dealism Team · 个人项目 minip',
     '一个人能把产品交付到哪一步？',
     '机构想把一套接待规则交给多个达人。我独立做了 Team 版，从原型、前后端到推广演示和维护。自己运营账号时，我又开始做 minip，帮创作者从 IP 主号规划矩阵、组织生产和排期。',
     (('#work-team','Team 的交付结果'),('#channel','我的账号'),('#minip','体验 minip')))
]

def render():
    stops=stories=''
    for i,(key,year,name,org,title,body,links) in enumerate(turns):
        on=str(i==2).lower()
        stops+=f'<button type="button" data-stop="{key}" aria-pressed="{on}" aria-controls="turn-{key}"><time>{year}</time><span>{name}</span></button>'
        proof=''.join(f'<a href="{href if href.startswith("#") else "./"+href}">{text}</a>' for href,text in links)
        stories+=f"""<div id="turn-{key}" class="thread-story" aria-hidden="{'false' if i==2 else 'true'}"{'' if i==2 else ' inert'}>
          <div class="thread-org">{org}</div><h3>{escape(title)}</h3><p>{escape(body)}</p>
          <div class="thread-links">{proof}</div></div>"""
    return f"""<section id="path" class="frame" aria-labelledby="path-heading">
      <div class="thread-picker">
        <div class="thread-title"><h2 id="path-heading">我的八年</h2><small>拖动时间线</small><a href="#about">七段经历</a></div>
        <div class="thread-rail" role="group" aria-label="选择工作阶段">
          <canvas width="1040" height="152" aria-hidden="true"></canvas>
          {stops}
        </div>
      </div>
      <div class="thread-pages" aria-live="polite" aria-atomic="true">{stories}</div>
    </section>"""
