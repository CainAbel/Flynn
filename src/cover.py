"""Public project narratives. No business metrics or customer data."""

# Each branch diagram shows an actual product choice, without live customer input.
studies = [
    ('team', '独立交付', 'Dealism Team', '机构运营与多品牌管理',
     '注册了，为什么还接不到咨询？',
     '我把成员加入项目和客户授权分开显示。运营可以直接看出该邀请谁注册、该找谁连接 Instagram。',
     '账号接入', ('还没注册', '已注册未授权', '已授权'), ('邀请成员', '请客户授权', '分发规则'),
     '从原型、前后端开发到客户演示和维护，我独立交付了 Team 版。上线后，已有项目的多个账号跨周持续运行评论自动化。',
     'agency','看交付过程','manual','官方使用指南'),
    ('agent', 'AI 评测', '销售 Agent', '多轮对话评测与人工接管',
     '客服平均分更高，为什么没选它？',
     '我回放了同一批多轮对话。高分版本连有标准答案的商品问题也转给销售，把重复咨询又交还给了人。',
     '顾客提问', ('有商品依据', '缺关键条件', '需要人工授权'), ('直接回答', '先追问', '转接销售'),
     '改按依据和权限分流后，商品问答表现回升，但该转未转的风险增加。我会在发布前单独复核高风险漏转。',
     'inbox','看评测取舍','agent','官方产品页'),
    ('billing', '商业化', '积分与本地支付', '计费设计与支付接入',
     '额度用完后，商家为什么没付款？',
     '复盘试用记录时，我发现有人在看到价格之前就离开了。我先梳理每笔任务的消耗和补充入口，再查支付失败。',
     '使用积分', ('核对消耗', '额度用尽', '完成付款'), ('任务明细', '购买加量包', '核验到账'),
     '我保留订阅周期，按任务计量积分，参与计费公式开发与测试，并负责 Stripe、dLocal 接入，支持巴西 Pix。',
     'credits','看计费决策','credits','官方积分说明')
]

def render(ext):
    selector, panels = '', ''
    for n,(key, tab, product, topic, title, text, root, left, right, outcome, slug, more, ref, evidence) in enumerate(studies):
        selector+=f'<button type="button" aria-pressed="{str(n==0).lower()}" aria-controls="file-{key}">{tab}</button>'
        rows=''.join(f'<div><button type="button" aria-pressed="{str(j==2).lower()}"><span>{a}</span><i aria-hidden="true">→</i><b>{b}</b></button></div>' for j,(a,b) in enumerate(zip(left,right)))
        panels+=f"""<article id="file-{key}"{' hidden' if n else ''}>
        <div class="file-byline"><b>{product}</b><span>{topic}</span></div>
        <h3>{title}</h3><p>{text}</p>
        <div class="branch-label"><button type="button" class="sequence" aria-pressed="false">播放三种情境</button><a href="./product/#module-{key}">进入交互样例 ↗</a></div>
        <div class="branch-map"><strong>{root}</strong>
        <svg viewBox="0 0 50 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50H7C28 50 18 16.67 45 16.67H50"/><path d="M0 50H50"/><path d="M0 50H7C28 50 18 83.33 45 83.33H50"/><path class="line"/><circle cx="0" cy="50" r="2.9"/></svg>
        <div class="branch-rows">{rows}</div></div><div class="receipt" aria-live="polite"></div><p>{outcome}</p>
        <div class="file-links"><a href="./resume/#cv-{slug}">{more} →</a>{ext(ref,evidence)}</div></article>"""
    return f"""<div class="wrap hero hiring">
      <div class="lead"><div class="eyebrow"><i></i>杭州　·　求职方向　高级 AI 产品经理</div>
      <h1>Flynn <span>左逸飞</span></h1>
      <h2>销售 Agent 与出海 SaaS</h2>
      <p>8 年以上产品经验。2025 年初加入有赞 ZanAI，负责企微销售接待。7 月项目独立，我加入交易哲学。</p>
      <p>在 Dealism，我负责销售 Agent、Instagram 自动化和商业化，独立开发并推广机构版 Team。</p>
      <div class="ctas"><a class="solid" href="./resume/">完整履历<svg><use href="#arrow"/></svg></a><a class="text" href="./product/">体验五个产品场景 ↗</a></div>
      <div class="extra-work"><a href="./gov/">政企智能审查</a><a href="./video/#films">11 支视频样片</a><a href="./video/#channel">个人账号</a></div>
      </div>
      <div class="casefile"><div class="file-tabs" role="group" aria-label="选择项目经历">{selector}</div><div class="file-body" aria-live="polite">{panels}</div></div>
    </div>"""

def featured_work(view, ext):
    if view == 'gov':
        items = [
            ('备案审查','从审查事项检索条文，标出文件原句和疑点，留给审查人员复核。','rd','人大会议报道'),
            ('法治监督','交付省级监督应用，形成公平竞争问题线索，完成培训和初验。','court','省检察院报道'),
            ('数字工会','重构会员管理与审批流程，分别向浙江省和鄂州市总工会交付系统。','union','省总工会案例')]
        head,caption = '政企项目交付','公开资料介绍项目背景，个人职责由我陈述。'
    elif view == 'build':
        items = [
            ('接入','成员注册和品牌授权分别显示。可复用邀请链接，让机构能陆续接入新客户。','manual','使用指南'),
            ('分发','把共用规则分发到品牌账号，发布前核对每个账号的帖子和触发条件。','team','Team 官网'),
            ('归因','修正重复计算访问来源的问题。对外报表只读，可撤销，并展示数据同步状态。','#story','交付复盘')]
        head,caption = 'Dealism Team','渠道授权和消息服务沿用主产品。机构版从原型到维护由我独立负责。'
    else:
        raise ValueError(view)
    rows = ''
    for title,detail,key,link in items:
        target = ext(key,link) if key!='#story' else '<a class="external" href="../resume/#cv-agency">交付复盘 →</a>'
        rows+=f'<div><h3>{title}</h3>{target}<p>{detail}</p></div>'
    return f'<div class="project-record"><h2>{head}</h2>{rows}<small>{caption}</small></div>'
