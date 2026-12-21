"""Interactive examples on the home page. All people, shops and messages are fictional."""
studies=[
    ('team','机构版 Team','Dealism Team','一次配置多个达人账号，按帖看效果',
     'UGC 营销机构不用再逐个账号搭建接待流程、手工拼报表。品牌能直接看到每位达人的哪篇帖子带来了私信和商品链接点击。',
     '我独立设计、开发并推广 Team。运营批量下发销售 Agent、品牌知识和自动化规则。达人各自修改话术，互不影响。',
     'agency','看分发与归因设计','manual','官方使用指南',
     [('机构运营 · 选定已授权账号','同一场露营活动，两种内容','亲子达人发搭帐教程，户外达人发装备测评。品牌希望两边都能接住问价，引导顾客访问商品页。','分发品牌接待方案'),
      ('达人核对 · 两份独立配置','共用品牌知识，各自选帖和话术','亲子号绑定搭帐教程，户外号绑定测评。各自改开场白，核对后再启用。','查看内容表现'),
      ('机构复盘 · 同一场活动','评论多的帖子，链接点击也多吗？','搭帐教程评论更多，装备测评的链接点击更多。','生成品牌只读报告'),
      ('品牌方 · 只读报告','下次活动，哪类内容值得再做？','下次优先测试装备测评。品牌能直接查看报告。要判断哪篇带来更多订单，还需关联成交记录。','重新体验')]),
    ('agent','销售 Agent','Dealism Sales Agent','把一句「多少钱」变成可跟进的商机',
     '顾客在社媒上问价，AI 依据店铺资料追问需求、推荐商品，引导预约或留资。销售接手时，已经知道顾客要什么、何时要。',
     '我设计了知识导入、试聊和接管流程。评测时既查顾客有没有得到下一步建议，也查 AI 有没有越权承诺。',
     'agent','看对话设计与评测','agent','官方产品页',
     [('识别需求 · 先问影响报价的条件','租一顶帐篷多少钱？','我按人数帮您选。几个人用，哪天来取呢？','顾客补充需求'),
      ('推荐方案 · 依据店铺价目表','两个人，周六取，就租一天。','双人帐适合你们，租一天 99 元。需要帮您查周六的库存吗？','顾客要求预留'),
      ('销售接手 · 先查库存再承诺','好，下午四点能给我留一顶吗？','周六下午四点取双人帐，租一天。我现在查库存，有货再跟您确认预留。','重新体验')]),
    ('billing','商业化','Dealism · 商业化策略','日常用订阅，临时高峰按需加购',
     '包月让商家能预估开支，按任务扣积分让收费随 AI 用量变化。活动期间咨询暴增，商家可以买一次加量包，保留原套餐。',
     '发现部分商家用完试用额度却没看付费页后，我改造了用量明细和购买入口，接入巴西 Pix。首付、加购、续费分别核算。',
     'credits','看定价取舍与验证','credits','官方积分说明',
     [('日常经营 · 套餐覆盖常用量','按月订阅，每天有可用积分','店铺平时用 AI 回复顾客，活动后还要分析整批对话。两种任务该怎么计费？','查看任务明细'),
      ('用量明细 · 同一份积分余额','回复一次和分析一批对话，消耗不同','商家能看见积分花在哪项任务上，按日常用量选套餐。','模拟活动突然爆量'),
      ('用量判断 · 比较两种需求','今天的额度用完了，要换套餐吗？','平时的套餐足够。活动期间补一次积分，就能继续接待，不必长期多付月费。','查看补量结果'),
      ('临时高峰 · 巴西商家','用 Pix 加购，原订阅不变','支付确认后补充积分。此次记为加购，下一期订阅成功扣款才计续费。','重新体验')])
]

def render(ext):
    selector,panels='',''
    for n,(key,tab,product,title,text,outcome,slug,more,ref,evidence,steps) in enumerate(studies):
        selector+=f'<button type="button" aria-pressed="{str(n==0).lower()}" aria-controls="file-{key}">{tab}</button>'
        frames=''
        for i,(role,event,why,action) in enumerate(steps):
            icon=['mountain','mail','check','inbox'][i] if key=='team' else ['coin','clock','check','locked'][i]
            if key=='agent':
                body=f'<div class="conversation"><div class="visitor"><small>顾客</small><span>{event}</span></div><div class="clerk"><small>{"销售" if i==2 else "AI"}</small><span>{why}</span></div></div>'
            else:
                body=f'<div class="event"><span class="story-icon {icon}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#scene-{icon}"/></svg></span><div><strong>{event}</strong><p>{why}</p></div></div>'
            if key=='team' and i in (1,2):
                pairs=[('亲子号','搭帐教程','先问家庭人数'),('户外号','装备测评','先问出行场景')] if i==1 else [('亲子号','搭帐教程','评论更多'),('户外号','装备测评','链接点击更多')]
                detail=''.join(f'<div><b>{a}</b><span>{b}</span><em>{c}</em></div>' for a,b,c in pairs)
                body=f'<div class="compare-list"><strong>{event}</strong>{detail}</div>'
            if key=='billing' and i==1:
                body='<div class="compare-list"><strong>为什么不能都按“一次”收费？</strong><div><b>顾客问价</b><span>AI 回复一条消息</span><em>少量积分</em></div><div><b>活动复盘</b><span>分析多段对话</span><em>更多积分</em></div></div>'
            if key=='billing' and i==2:
                body=f'<div class="use-case"><strong>{event}</strong><div role="group" aria-label="用量变化"><button type="button" aria-pressed="true">仅本次活动</button><button type="button" aria-pressed="false">经常不够用</button></div><p>{why}</p></div>'
            frames+=f'<section data-frame="{i}" data-go="{action}"{" hidden" if i else ""}><div class="role-line"><b>{role}</b><small>{i+1} / {len(steps)}</small></div>{body}</section>'
        identity={'team':'山野露营 · 达人推广','agent':'山野露营 · 顾客私信','billing':'山野露营 · 积分账户'}[key]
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
      <p>8 年以上产品经验。2025 年从有赞 ZanAI 加入交易哲学，负责 Dealism 的销售 Agent、自动化和商业化。</p>
      <p>我帮海外商家把社媒问价变成可跟进的销售线索，也独立开发并推广了面向营销机构的 Team 版。</p>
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
            ('分发','批量分发自动化规则、销售 Agent 和品牌知识。每个账号独立核对帖子与话术。','team','Team 官网'),
            ('归因','按达人和帖子比较私信与链接点击，修正重复归因。品牌方可查只读报告，无需进入运营后台。','#story','交付复盘')]
        head,caption = 'Dealism Team','渠道授权和消息服务沿用主产品。我独立完成机构版从原型到维护和推广演示的工作。'
    else:
        raise ValueError(view)
    rows = ''
    for title,detail,key,link in items:
        target = ext(key,link) if key!='#story' else '<a class="external" href="../resume/#cv-agency">交付复盘 →</a>'
        rows+=f'<div><h3>{title}</h3>{target}<p>{detail}</p></div>'
    return f'<div class="project-record"><h2>{head}</h2>{rows}<small>{caption}</small></div>'
