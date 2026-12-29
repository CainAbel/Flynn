"""Interactive examples in the project collection. All people, shops and messages are fictional."""
import writing

studies=[
    ('agent','销售 Agent','Dealism 销售助手','租帐篷，哪一步该交给店员？',
     '我为商家设计了 AI 接待流程。你来租帐篷，最后替 AI 选一句回复。',
     '看对话设计与评测','agent','官方产品页',
     [('先问清需求','租一顶帐篷多少钱？','我按人数帮您选。几个人用，哪天来取呢？','两个人，周六取'),
      ('按店里的价目表报价','两个人，周六取，就租一天。','双人帐适合你们，租一天 99 元。需要帮您查周六的库存吗？','请它帮我留一顶'),
      ('你会让 AI 怎么回？','周六下午四点，能给我留一顶吗？','周六下午四点取双人帐，租一天。我现在查库存，有货再跟您确认预留。','重新体验')]),
    ('team','机构版 Team','Dealism Team','同一场推广，开场白能各自改吗？',
     '我为营销机构独立设计并开发了 Team。机构一次分发模板，达人各自选帖、改话术。',
     '看分发与归因设计','manual','官方使用指南',
     [('机构运营 · 选定已授权账号','同一场露营活动，两种内容','亲子达人发搭帐教程，户外达人发装备测评。品牌希望两边都能接住问价，引导顾客访问商品页。','发给两位达人'),
      ('达人核对 · 两份独立配置','共用品牌知识，各自选帖和话术','亲子号绑定搭帐教程，户外号绑定测评。各自改开场白，核对后再启用。','查看内容表现'),
      ('机构复盘 · 同一场活动','评论多的帖子，链接点击也多吗？','搭帐教程评论更多，装备测评的链接点击更多。','生成品牌只读报告'),
      ('品牌方 · 只读报告','下次活动，哪类内容值得再做？','下次优先测试装备测评。品牌能直接查看报告。要判断哪篇带来更多订单，还需关联成交记录。','重新体验')]),
    ('billing','商业化','Dealism · 商业化复盘','涨价后付费回落，应该降价吗？',
     '我接手计费改造时发现，有的店还没等到顾客，就把试用额度花光了。我得先弄清额度花在了哪儿。',
     '读改造决策与复盘','credits','官方积分说明',
     [('业务问题 · 试用到付费','用完额度，商家得到了什么？','一家店把额度花在导入资料上，另一家用它接待了顾客。两家都用完了额度，续用的理由却不同。','比较两种方案'),
      ('我的取舍 · 成本与购买意愿','只需要自动接待的商家，该怎么买？','降低门槛能吸引价格敏感的商家。但对还没接到顾客的人，降价也没有回答“为什么值得买”。','看实际落地'),
      ('实际交付 · 计量与迁移','保留订阅，重做任务计量','我保留订阅，把扣费改为按任务扣积分。上传知识只记账，接待顾客才扣分。我还设计了旧余额的迁移方案。','核对经营结果'),
      ('结果复盘 · 迁移前后','商家更愿意付费了吗？','7 月和 9 月外部注册账号的两周首订实付率均约 0.5%。试用消耗增加，首订率基本持平。','重新体验')])
]

notes={
    'agent':('我怎么测试 AI 有没有答错？',
        '我把「有依据却不答」和「没把握却答应了」分开查。用同一批多轮对话复测，客服专项通过率从原版约 60% 到调整版约 78%。这是离线测试，真正接待时我还会看哪些对话漏转了人工。'),
    'team':('我怎么知道模板还在用？',
        '我追踪每个账号收到的那份模板。约六成接收账号在第一周和第二周都成功运行了同一条规则。样本含代建和测试账号，一个人也能管多个号，还得另查机构是否付费。'),
    'billing':('改完以后，商家更愿意买了吗？',
        '对比 7 月和 9 月的外部新账号，两周内首次订阅并付款的比例都约为 0.5%。我把老订阅和第一次续费分开看，发现后者变化也很小。只看整体续费率，会把结果想得太好。')
}

def render(ext):
    selector,panels='',''
    for key,tab,product,title,text,more,ref,evidence,steps in studies:
        # One button pairs a live example with its decision essay.
        index,caption={'team':(2,'达人协作'),'agent':(0,'AI 接待'),'billing':(1,'试用计费')}[key]
        article=writing.essays[index]
        selector+=f'<button type="button" aria-expanded="false" aria-controls="file-{key}" aria-label="{tab} · {caption}">{writing.sketch(index)}<span>{caption}</span></button>'
        frames=''
        for i,(role,event,why,action) in enumerate(steps):
            icon=['mountain','mail','check','inbox'][i] if key=='team' else ['inbox','clock','check','locked'][i]
            if key=='agent':
                body=f'<div class="conversation"><div class="visitor"><small>顾客</small><span>{event}</span></div><div class="clerk"><small>AI</small><span>{why}</span></div></div>'
                if i==2:
                    body=f"""<div class="conversation"><div class="visitor"><small>顾客</small><span>{event}</span></div>
                      </div>
                      <div class="reply-choice" role="group" aria-label="选择回复方式">
                        <button type="button" data-reply="promise">直接答应</button>
                        <button type="button" data-reply="check">请店员查库存</button>
                      </div>
                      <div class="conversation"><div class="clerk" hidden><small>店员</small><span>{why}</span></div></div>
                      <p class="reply-note" role="status"></p>"""
            else:
                body=f'<div class="event"><span class="story-icon {icon}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#scene-{icon}"/></svg></span><div><strong>{event}</strong><p>{why}</p></div></div>'
            if key=='team' and i in (1,2):
                pairs=[('亲子号','搭帐教程','先问家庭人数'),('户外号','装备测评','先问出行场景')] if i==1 else [('亲子号','搭帐教程','评论更多'),('户外号','装备测评','链接点击更多')]
                detail=''.join(f'<div><b>{a}</b><span>{b}</span><em>{c}</em></div>' for a,b,c in pairs)
                body=f'<div class="compare-list"><strong>{event}</strong>{detail}</div>'
            if key=='billing' and i in (1,3):
                options=[('全面降价',why),('拆分服务','我测算了各项任务的成本。基础接待有降价空间，分析和跟进成本较高。我建议让只需接待的商家单独买。')] if i==1 else [
                    ('付费转化',why),
                    ('首次续费','单渠道月付整体续扣约 44% 至 58%，但老订阅占比也升高了。首次续扣约 50% 至 52%。'),
                    ('净收款','9 月对比 7 月，外部账号两种货币的订阅净收款走势相反。雷亚尔上升，美元下降。扩大到全部生产订单后，雷亚尔基本持平。') ]
                switches=''.join(f'<button type="button" aria-pressed="{str(j==0).lower()}" data-reading="{note}">{label}</button>' for j,(label,note) in enumerate(options))
                body=f'<div class="use-case"><strong>{event}</strong><div role="group" aria-label="{role}">{switches}</div><p aria-live="polite">{why}</p></div>'
            frames+=f'<section data-frame="{i}" data-go="{action}"{" hidden" if i else ""}><div class="role-line"><b>{role}</b><small>{i+1} / {len(steps)}</small></div>{body}</section>'
        identity={'team':'达人推广 · 模拟活动','agent':'露营店 · 模拟私信','billing':'计费改造 · 脱敏复盘'}[key]
        prompt,proof=notes[key]
        panels+=f"""<article id="file-{key}" data-name="{product}" hidden>
        <div class="argument"><h3>{title}</h3><p>{text}</p></div>
        <div class="simulation" data-topic="{key}">
          <div class="scenery"><span>{identity}</span><button type="button" class="sequence" aria-pressed="false">自动演示</button></div>
          <div class="scenes" aria-live="polite">{frames}</div>
          <div class="scene-controls"><button type="button" class="back-step" disabled>上一步</button><button type="button" class="go-step"><span>{steps[0][3]}</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></div>
        </div>
        <details class="maker-note">
          <summary>{prompt}</summary><p>{proof}</p>
          <div class="file-links"><a href="#work-{key}">{more}</a><a href="./writing/#{article[0]}">读我的随笔</a>{ext(ref,evidence)}</div>
        </details></article>"""
    symbols="""<svg class="story-icons" aria-hidden="true"><defs>
     <g id="scene-mountain"><path d="m2 19 7-13 4 7 3-5 6 11zM7 10l2 2 2-2"/></g>
     <g id="scene-mail"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></g>
     <g id="scene-check"><path d="m4 12 5 5L20 6"/></g>
     <g id="scene-inbox"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4v-5a3 3 0 0 1-1-2V6q0-2 2-2zM7 10h10M7 13h6"/></g>
     <g id="scene-coin"><ellipse cx="12" cy="7" rx="9" ry="4"/><path d="M3 7v10c0 5 18 5 18 0V7M3 12c0 5 18 5 18 0"/></g>
     <g id="scene-clock"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g>
     <g id="scene-locked"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3"/></g>
    </defs></svg>"""
    return f"""<div class="casefile">{symbols}<div id="letters"><h2>Dealism</h2><a href="#projects">全部项目</a><button class="collapse-demo" type="button" hidden>返回项目</button></div><div class="file-body">{panels}</div><div class="file-tabs" role="group" aria-label="选择其他演示">{selector}</div></div>"""

def featured_work(view, ext):
    if view == 'gov':
        items = [
            ('备案审查','从审查事项检索条文，标出文件原句和疑点，留给审查人员复核。','rd','人大会议报道'),
            ('法治监督','交付省级监督应用，形成公平竞争问题线索，完成培训和初验。','court','省检察院报道'),
            ('数字工会','重构会员管理与审批流程，分别向浙江省和鄂州市总工会交付系统。','union','省总工会案例')]
        head,caption = '政企项目交付','公开资料介绍项目背景，个人职责由我陈述。'
    elif view == 'build':
        items = [
            ('接入','成员注册和达人账号的渠道授权分别显示。可复用邀请链接，让机构能陆续接入新客户。','manual','使用指南'),
            ('分发','批量分发自动化规则、销售 Agent 和品牌知识。每个账号独立核对帖子与话术。','team','Team 官网'),
            ('归因','按达人和帖子比较私信与链接点击，修正重复归因。品牌方可查只读报告，无需进入运营后台。','#story','交付复盘')]
        head,caption = 'Dealism Team','渠道授权和消息服务沿用主产品。我独立完成机构版从原型到维护和推广演示的工作。'
    else:
        raise ValueError(view)
    rows = ''
    for title,detail,key,link in items:
        target = ext(key,link) if key!='#story' else '<a class="external" href="../resume/#cv-attribution">看归因修正</a>'
        rows+=f'<div><h3>{title}</h3>{target}<p>{detail}</p></div>'
    return f'<div class="project-record"><h2>{head}</h2>{rows}<small>{caption}</small></div>'
