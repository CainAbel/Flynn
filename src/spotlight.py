"""Short, independently shareable stories. All links lead to an artifact or its evidence."""
from typing import NamedTuple

class Story(NamedTuple):
    slug: str
    title: str
    choice: str
    signal: str
    owner: str
    decision: str
    check: str
    evidence: str
    demo: tuple
    cases: tuple

stories = [
    Story('agent','Sales Agent','把报价交给 AI，把库存承诺留给店员','客服离线通过率约 60% 至 78%',
    '我负责销售 Agent 的 PC 和 App 方案、知识校验与多轮评测。',
    '抽样时，几乎所有新用户都和配置助手聊过，只有约 7% 留下了真正的顾客对话。我把试聊提前到渠道授权前。商家先拿自己店里的商品试一次，看到 AI 会问什么、凭什么报价，再决定要不要让它接客。',
    '客服题通过率改善，转接仍有风险',
    '我建立了约 200 条固定多轮用例。调整版对比原版，客服专项约从 60% 升至 78%。换成和强化转接版比较，商品问答约从 13% 回到 80%，应转人工命中却从约 96% 降至 85%。退款和投诉需要单独复测。',
    ('#file-agent','试一次顾客问价'),
    (('benchmark','三版评测'),('agent','跨端设计'),('knowledge','知识校验'),('evaluation','跟进误判'),('reception','有赞 ZanAI'))),
    Story('inbox','Inbox','销售一旦发言，AI 只拟稿','两种接管路径进入联调',
    '我设计会话状态、发送权限和跨端接管流程，提出联调验收条件。',
    '顾客希望找真人时，AI 应先告知转接，再停止自动回复。销售已经在 WhatsApp 发了消息，再补一句“转接中”反而打断对话。我把主动发言视为接管，AI 退回草稿模式，发送权交给销售。',
    '先查谁能回复，再查有没有发出去',
    '我按来信、接管、渠道绑定和发送回执逐层排查。9 月到 11 月，外部注册组当天激活 Inbox 的比例约从 14% 到 20%。同期渠道与新手引导也有变化，尚无法拆出接管设计的独立贡献。',
    ('product/#module-inbox','切换接待模式'),
    (('inbox','联调与排查'),('assistant','助手权限'),('evaluation','任务验收'))),
    Story('automation','Automation','把评论转私信做成商家能填完的模板','授权后建规则约 41% 至 73%',
    '我设计 Instagram 评论自动化，跟进执行故障，也做上线后的客户筛选与推广。',
    '店主想接住问价，我先做关键词、开场私信和跟进按钮，暂缓通用流程编辑器。同一个人重复留言只发一次，换帖问另一件商品可以重新接待。我还搭了每日工作流，筛选有销售或预约需求的万粉商家，查重后按语种发邮件。',
    '更多商家跑通了第一条规则',
    '对比 9 月和 11 月的全部外部新注册账号，首周跑通 Instagram 的比例提高约 14 个百分点。只看已激活账号，原规则次周再运行约从 40% 升至 59%。流量来源也在变，新客首次实付没有同步改善。',
    ('product/#module-automation','试一次跨帖问价'),
    (('instagram','激活与次周复用'),('outreach','筛客与邮件'))),
    Story('team','Team','机构批量下发，达人各自确认后启用','约 56% 接收账号跨周运行',
    '我独立完成营销机构版的原型、产品设计、前后端开发、推广演示与维护。',
    '机构不想为每个达人重配一遍，达人又担心发错品牌话术。我复用主产品的授权和消息服务，给每个账号分发独立副本。默认只下发，核对帖子和话术后再启用。品牌用只读报告按帖比较私信和点击。',
    '同一条规则，第二周还在工作吗？',
    '我把分发批次、接收账号和执行记录关联起来。在下发成功且观察满两周的账号中，约 69% 至少跑通一次，约 56% 两周都跑通同一规则。样本含代建和测试账号。一个人也能代管多个账号，机构采购和多人协作都要另行验证。',
    ('#file-team','模拟一次达人活动'),
    (('agency','规则使用数据'),('attribution','协作与付费'))),
    Story('billing','商业化','把试用价值和价格门槛分开查','迁移前后两周首订均约 0.5%',
    '我在 6 月接手计费改造，测算任务成本、设计用量明细和权益迁移，参与修改与测试扣费公式。',
    '涨价后新客付费回落。一周抽样里，约七成耗尽额度的账号没打开付费页。导入历史消息也扣量，有人还没接到一次询价。我建议把成本较低的基础接待单卖。最终保留订阅周期，按任务扣积分，8 月分批迁移约 5 万个历史账号。',
    '首订持平，整体续扣受老客占比影响',
    '7 月与 9 月外部注册组的两周首订实付率均约 0.5%。同渠道月付整体续扣约从 44% 到 58%，只看首次续扣则是约 50% 到 52%。外部订阅净收款按雷亚尔计约增 9%，美元约降 50%。现有对照无法证明整体增收。',
    ('product/#metrics-renew','对照两种续费口径'),
    (('credits','迁移与净收款'),('payments','Stripe 与巴西 Pix'))),
    Story('aiugc','AIUGC','让运营按脚本和语言找回每一版成片','数字人制作与数据看板已串联',
    '我开发了内部数字人生产工具与看板。另为 MakMok 制作样片和配套工作流。',
    '一条口播同时发往多个市场，替换配音后容易用错字幕或找错成片。我把素材管理、音色复用、批量上传、剪辑模板、预览与发布状态串起来，运营可以按版本追到对应的音轨、画面和数据。',
    '换一条音轨，还要重排哪些动作？',
    '在 MakMok 样片中，我把角色、机位与对白的时间点分开配置。以《那把钥匙》为例，换语言时保留场景和角色，重新对齐手部动作、表情和台词停顿。这里收录了 11 支成片，覆盖 5 种画风和 3 种语言。',
    ('product/#case3','切换多语种预览'),
    (('studio','工具开发'),('makmok','样片与工作流'))),
    Story('gov','政务 AI','每个审查疑点都能回到原文和依据','一期达标事项精准率约 70%',
    '在数字浙江，我负责智能备案审查与法治监督应用，跟进业务汇报、基层试用和培训。',
    '审查人员要解释具体哪句话、可能违反哪条规定。我把八个领域的两百余项审查指引拆成可核对的事项，保留文件原句、相关依据和适用条件。最终判断交给业务人员。',
    '验收时把覆盖范围和精准率分开看',
    '一期重点模块中约半数事项达标，约 70% 的精准率只对应这部分事项。另一项法治监督应用从反馈中发现公平竞争线索，完成全省培训和初验。公开报道可以核对项目背景。',
    ('gov/#gov','查审查示例与报道'),
    (('review-ai','智能审查'),('supervision','法治监督'),('permissions','工会权限'),('delivery','两地交付')))
]

def listing(sketches):
    rows=''
    for i,s in enumerate(stories):
        link,label = s.demo
        refs=''.join(f'<a href="./resume/#cv-{k}">{t}</a>' for k,t in s.cases)
        if s.slug=='team': refs+='<a href="./build/">开发与推广</a>'
        if s.slug=='billing': refs+='<a href="#file-billing">模拟方案取舍</a>'
        if s.slug=='aiugc': refs+='<a href="#films">播放样片</a>'
        if s.slug=='automation': refs+='<a href="./product/#metrics">看数据对照</a>'
        rows+=f"""<article class="work-item" id="work-{s.slug}"><details>
        <summary class="work-row"><span class="open-work">
          <svg aria-hidden="true" viewBox="0 0 40 40"><path pathLength="1" d="{sketches[i]}"/></svg>
          <strong>{s.title}</strong><em>{s.choice}</em><span>{s.signal}</span></span>
          <span aria-hidden="true" class="reveal-work"><i></i></span></summary>
        <div class="work-detail">
         <div><h3>{s.owner}</h3><p>{s.decision}</p></div>
         <div><h3>{s.check}</h3><p>{s.evidence}</p></div>
         <div class="case-trail"><a href="{link}">{label}</a>{refs}<button type="button" data-share="work-{s.slug}">复制本案链接</button></div>
        </div></details></article>"""
    return f"""<section id="projects" class="frame block">
    <div class="work-head"><h2>代表项目</h2><a href="./product/">产品演示</a><a href="./resume/">全部 28 个案例</a></div>
    <div class="work-rail">{rows}</div></section>"""
