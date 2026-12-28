"""One question per domain, tied to a specific work sample."""
from html import escape

import abilities


fields = {
    'sales': (
        '店员何时接手对话？',
        '有赞 ZanAI · Dealism',
        'product/#module-inbox', '试一次人工接管'),
    'payments': (
        '付款后何时开通权益？',
        'Stripe · dLocal · 巴西 Pix',
        'resume/#cv-payments', '看本地支付'),
    'creators': (
        '一支样片怎样换语言？',
        'AIUGC · MakMok',
        'video/?shot=24#film-key', '看箱锁特写'),
    'public': (
        '法规疑点如何复核？',
        '数字浙江 · 备案审查',
        'gov/#gov', '看审查示例'),
    'education': (
        '学生下周还做作业吗？',
        '高途微师 · 次周留存超 25%',
        'resume/#cv-homework', '看微师作业'),
    'media': (
        '怎么把历史推演做成短片？',
        '日常解剖室 · 单条播放超 6 万',
        '#channel-bili', '看个人作品')
}


def _panel(row):
    headline, body, link, action = fields[row.key]
    href = link if link.startswith('#') else './' + link
    active = str(row == abilities.sectors[0]).lower()
    return f"""<div class="evidence-page" data-proof-for="field-{row.key}" data-active="{active}">
      <h2>{escape(headline)}</h2><p>{escape(body)}</p>
      <div class="evidence-links"><a href="#field-{row.key}" aria-haspopup="dialog">看领域案例</a>
      <a href="{escape(href)}">{action}</a></div>
    </div>"""


def render():
    pages = ''.join(_panel(s) for s in abilities.sectors)
    return f"""<section class="frame evidence-stage" id="industries" aria-labelledby="industry-title">
       {abilities.index()}
       <div class="evidence-reader">{pages}</div>
    </section>"""
