"""One question per domain, tied to a specific work sample."""
from html import escape

import abilities


fields = {
    'sales': (
        '店员接话后，谁来点发送？',
        '我在有赞为商家和内部销售分别设计接待流程。在 Dealism，店员从 WhatsApp 主动发言就能接手顾客，AI 继续拟稿，把发送权留给店员。两种交接流程都进入了联调。',
        'product/#module-inbox', '试一次人工接管'),
    'payments': (
        '巴西商家用 Pix 付款后，何时开通权益？',
        '我负责 Stripe 与 dLocal 接入，把渠道确认到账、开通权益、下一次续扣分开处理。经 dLocal 首付的雷亚尔账号中，约 37% 在另一天再次付款，重复付款还要按订单区分用途。',
        'resume/#cv-payments', '看本地支付'),
    'creators': (
        '从一批达人，到一支多语种短片',
        '我独立开发 Team，让机构按帖子向品牌交付报告，也做了 AIUGC 的数字人工具与看板。在 MakMok，我负责样片和工作流。这里的 11 支样片涵盖 5 种画风、3 种语言。',
        'video/?shot=24#film-key', '看箱锁特写'),
    'public': (
        '每个审查疑点，都要能查回原文',
        '我把法规指引拆成审查事项，保留政策原句与法规依据，供业务人员复核。省人大智能备案审查一期有十余项达标，这部分事项的审查精准率约为 70%。',
        'gov/#gov', '看审查示例'),
    'education': (
        '首日来了很多学生，下一周呢？',
        '大课会带来单日高峰。我在高途微师分开看作业工具的放量与次周留存，累计用户超 7 万，次周留存超过 25%。做有赞教育时，我又把售课后的履约拆到各教务模块。',
        'resume/#cv-homework', '看微师作业'),
    'media': (
        '观众点进来以后，能跟上故事吗？',
        '从科大讯飞的彩铃订购路径，到个人账号的封面和开场，我都会回看用户在哪一步停下。做历史推演时，我用代码同步地图、字幕和事件时间线，B 站单条作品播放超 6 万。',
        '#channel-bili', '看个人作品')
}


def _panel(row):
    headline, body, link, action = fields[row.key]
    href = link if link.startswith('#') else './' + link
    active = str(row == abilities.sectors[0]).lower()
    return f"""<div class="evidence-page" data-proof-for="field-{row.key}" data-active="{active}">
      <div class="evidence-credit"><div><b>{escape(row.title)}</b><span>{escape(row.context)}</span></div></div>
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
