"""Interactive examples on the home page. All people, shops and messages are fictional."""
studies=[
    ('team','机构版','Dealism Team','代运营团队为什么收不到私信？',
     '山野露营请代运营团队接待顾客。运营能登录工作台，收件箱却一直是空的。',
     '我把成员加入和品牌授权拆成两个状态，让运营知道该找谁处理。机构版从原型、前后端开发到推广演示，由我独立完成。',
     'agency','看我如何交付','manual','官方使用指南',
     [('代运营工作台','店铺的 Instagram 尚未连接','运营已加入项目，还需要店主授权读取 Instagram 私信。','向店主发出授权邀请'),
      ('店主收到的邀请','允许团队接收私信吗？','山野露营的 Instagram 账号将接入项目收件箱。','以店主身份同意授权'),
      ('代运营工作台','Instagram 已连接','现在可以接收新消息了。试着让一位顾客发来咨询。','模拟顾客发来私信'),
      ('团队收件箱','周六还有双人帐篷吗？','顾客刚刚发来的 Instagram 私信已出现在团队收件箱。','重新体验')]),
    ('agent','销售 Agent','Dealism Agent','AI 能自己答，为什么还转给销售？',
     '顾客问帐篷配件，商品清单里就有答案。回放同一条咨询，比较两种接待策略。',
     '我把商品事实、信息不足和需要授权的请求分开评测。调整后商品问答表现回升，我又把漏转人工的高风险案例列为单独验收项。',
     'inbox','看评测取舍','agent','官方产品页',
     [('原策略 · 转给销售','这顶帐篷含地钉吗？','我帮您转接销售，稍后由同事回复。','用商品清单重新回答'),
      ('新策略 · 查商品清单','这顶帐篷含地钉吗？','含地钉。配件清单里还有防风绳和收纳袋。','顾客继续问折扣'),
      ('新策略 · 人工确认','今天下单能再打折吗？','折扣需要销售确认，我来转接，您不用重复说明。','重新比较')]),
    ('billing','积分与支付','Dealism Billing','付款通知来了两次，积分会加两次吗？',
     '山野露营的巴西门店用完了积分，准备通过 Pix 购买加量包。试着让同一笔订单发来两次付款通知。',
     '我保留订阅周期，按任务计量，参与计费公式开发，负责 Stripe 和 dLocal 接入。把下单、确认和到账分开，避免重复发放权益。',
     'credits','看计费决策','credits','官方积分说明',
     [('积分余额','套餐积分已用完','可单独补充 100 积分，保留原套餐。','用 Pix 创建模拟订单'),
      ('支付状态','等待付款确认','余额仍为 0。支付渠道还没确认收款。','模拟收到支付成功通知'),
      ('积分明细','加量包已到账','余额从 0 变为 100，可以继续接待顾客。','再次接收同一笔付款通知'),
      ('重复通知','余额没有再次增加','余额仍为 100。这笔订单已经入账，系统跳过重复通知。','重新体验')])
]

def render(ext):
    selector,panels='',''
    for n,(key,tab,product,title,text,outcome,slug,more,ref,evidence,steps) in enumerate(studies):
        selector+=f'<button type="button" aria-pressed="{str(n==0).lower()}" aria-controls="file-{key}">{tab}</button>'
        frames=''
        for i,(role,event,why,action) in enumerate(steps):
            icon=['mountain','mail','check','inbox'][i] if key=='team' else ['coin','clock','check','locked'][i]
            if key=='agent':
                body=f'<div class="conversation"><div class="visitor"><small>顾客</small><span>{event}</span></div><div class="clerk"><small>AI</small><span>{why}</span></div></div>'
            else:
                body=f'<div class="event"><span class="story-icon {icon}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#scene-{icon}"/></svg></span><div><strong>{event}</strong><p>{why}</p></div></div>'
            frames+=f'<section data-frame="{i}" data-go="{action}"{" hidden" if i else ""}><div class="role-line"><b>{role}</b><small>{i+1} / {len(steps)}</small></div>{body}</section>'
        identity={'team':'山野露营','agent':'山野露营 · 顾客私信','billing':'山野露营 · 积分账户'}[key]
        panels+=f"""<article id="file-{key}"{' hidden' if n else ''}>
        <div class="file-byline"><b>{product}</b><button type="button" class="sequence" aria-pressed="false">自动演示</button></div>
        <h3>{title}</h3><p>{text}</p>
        <div class="simulation" data-topic="{key}">
          <div class="scenery"><span>{identity}</span><small>模拟体验</small></div>
          <div class="scenes" aria-live="polite">{frames}</div>
          <div class="scene-controls"><button type="button" class="back-step" disabled>上一步</button><button type="button" class="go-step"><span>{steps[0][3]}</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></div>
        </div><p>{outcome}</p>
        <div class="file-links"><a href="./resume/#cv-{slug}">{more} →</a>{ext(ref,evidence)}</div></article>"""
    symbols="""<svg class="story-icons" aria-hidden="true"><defs>
     <g id="scene-mountain"><path d="m2 19 7-13 4 7 3-5 6 11zM7 10l2 2 2-2"/></g>
     <g id="scene-mail"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></g>
     <g id="scene-check"><path d="m4 12 5 5L20 6"/></g>
     <g id="scene-inbox"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4v-5a3 3 0 0 1-1-2V6q0-2 2-2zM7 10h10M7 13h6"/></g>
     <g id="scene-coin"><ellipse cx="12" cy="7" rx="9" ry="4"/><path d="M3 7v10c0 5 18 5 18 0V7M3 12c0 5 18 5 18 0"/></g>
     <g id="scene-clock"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g>
     <g id="scene-locked"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3"/></g>
    </defs></svg>"""
    return f"""<div class="wrap hero hiring">
      <div class="lead"><div class="eyebrow"><i></i>杭州　·　求职方向　高级 AI 产品经理</div>
      <h1>Flynn <span>左逸飞</span></h1>
      <h2>销售 Agent 与出海 SaaS</h2>
      <p>8 年以上产品经验。2025 年初加入有赞 ZanAI，负责企微销售接待。7 月项目独立，我加入交易哲学。</p>
      <p>我负责 Dealism 的销售 Agent、Instagram 自动化和商业化，独立开发并推广机构版 Team。</p>
      <div class="ctas"><a class="solid" href="./resume/">完整履历<svg><use href="#arrow"/></svg></a><a class="text" href="./product/">体验五个产品场景 ↗</a></div>
      <div class="extra-work"><a href="./gov/">政企智能审查</a><a href="./video/#films">11 支视频样片</a><a href="./video/#channel">个人账号</a></div>
      </div>
      <div class="casefile">{symbols}<div class="file-tabs" role="group" aria-label="选择项目经历">{selector}</div><div class="file-body" aria-live="polite">{panels}</div></div>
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
