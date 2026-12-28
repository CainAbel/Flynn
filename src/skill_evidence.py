"""A short decision alongside the capability and industry projections."""
from html import escape

import abilities


# Key by topic so a change in radar order cannot relabel a decision.
skills = {
    'insight': (
        '有赞教育与 Dealism', '卖出了课，教务为什么没用起来？',
        '我沿着一笔线下课订单回访机构，找到售课到履约之间的断点。迭代后，美育机构的教务激活率相对提高约 12%。后来做 Agent，我也把试聊和首次接待真实顾客分开统计。',
        'product/#module-agent', '看首次接待'),
    'business': (
        'Dealism 商业化', '试用额度耗尽，商家未必见过产品的价值',
        '导入历史消息也会扣量。我拆出不同任务的成本，设计积分明细与旧权益迁移。约 5 万个历史账号完成迁移，新客两周首订率在前后两组均约为 0.5%。',
        'product/#metrics-paid', '对照付费数据'),
    'ai': (
        'Dealism 销售 Agent', '有价目表，还要转人工吗？',
        '我用约 200 条多轮用例重测了三个版本。资料齐全就报价，缺少规格先追问。客服专项离线通过率从约 60% 升至 78%，但和强化转接版相比，仍有更多该转人工的请求被漏掉。',
        'product/#tradeoff', '比较三个版本'),
    'build': (
        'Dealism Team', '一套接待规则，交给多个达人使用',
        '我独立完成设计、前后端开发、演示推广和维护。机构批量分发，达人各自核对后启用。观察满两周的接收账号中，约 56% 两周都跑通了同一条规则，含代建和测试。',
        'build/#walkthrough', '试一次活动交付'),
    'collab': (
        '浙江与鄂州数字工会', '同一笔会员申请，谁能看、谁能批？',
        '我组织业务处室和项目经理共同评审原型，逐步确认申请权限，再按角色录制教程、主持培训。浙江省与鄂州市两套工会系统均已移交投用。',
        'gov/#membership', '推演入会流程'),
    'growth': (
        'Instagram 评论自动化', '跑通第一条规则后，商家还会再建吗？',
        '11 月外部新客首周激活率较 9 月提高约 14 个百分点。我再看 11 月组的首周激活账号，约 35% 连续四周运行老规则，约 17% 在第 2 至 4 周另建并跑通新规则。两组可能重叠。',
        'product/#new-rules', '看四周使用记录')
}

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


def _panel(row, field, index):
    if field:
        context = row.context
        headline, body, link, action = fields[row.key]
        glyph = ''
        topic = 'field-' + row.key
        label = '看领域案例'
    else:
        context, headline, body, link, action = skills[row.key]
        glyph = f'<canvas width="164" height="164" data-pieces="{row.key}" aria-hidden="true"></canvas>'
        topic = 'skill-' + row.key
        label = '看决策与复盘'
    href = link if link.startswith('#') else './' + link
    serial = '' if field else f'<small aria-hidden="true">{index+1:02d}</small>'
    active = 'true' if topic == 'skill-ai' else 'false'
    return f"""<div class="evidence-page" data-proof-for="{topic}" data-active="{active}">
      <div class="evidence-credit">{glyph}<div><b>{serial}{escape(row.title)}</b><span>{escape(context)}</span></div></div>
      <h2>{escape(headline)}</h2><p>{escape(body)}</p>
      <div class="evidence-links"><a href="#{topic}" aria-haspopup="dialog">{label}</a>
      <a href="{escape(href)}">{action}</a></div>
    </div>"""


def render():
    pages = ''.join(_panel(p, False, i) for i, p in enumerate(abilities.paths))
    pages += ''.join(_panel(s, True, i) for i, s in enumerate(abilities.sectors))
    return f"""<section class="frame evidence-stage" aria-label="能力与行业经验">
       {abilities.index()}
       <div class="evidence-reader">{pages}</div>
    </section>"""
