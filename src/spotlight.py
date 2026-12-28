"""Short, independently shareable stories. All links lead to an artifact or its evidence."""
from typing import NamedTuple
import lens
import composition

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
    Story('agent','Sales Agent','问价与转人工','约 200 条用例复测三版策略',
    '先试聊，再授权',
    '有的店主看到「已经学会了」就离开，有的问一次价格却被转给人工。我让店主先试问自己的商品。PC 端能边问边核对知识来源，App 先收集必要资料，其余信息稍后补。',
    '多答对了商品题，也漏掉了转接',
    '复盘近两万段商家会话后，我另建测试集，区分直接回答、追问和转人工。客服专项通过率从原版约 60% 提高到 78%。但换成转人工最积极的版本作对照，调整版漏掉了更多该交给店员的对话。我会先复查退款和投诉。',
    ('#file-agent','试一次顾客问价'),
    (('benchmark','三版评测'),('agent','跨端设计'),('knowledge','知识校验'),('evaluation','跟进误判'),('reception','有赞 ZanAI'))),
    Story('inbox','Inbox','人机交接','两种人工接管方式进入联调',
    '店员一开口，AI 就退回草稿模式',
    '顾客要求找真人时，AI 先告知转接，再暂停自动回复。销售已经在 WhatsApp 发言时，我让 AI 直接退回草稿模式，避免它再给顾客另一套承诺。PC 端保留对话上下文，手机端优先显示待接手会话。',
    '确认发送权，再核对发送回执',
    '我把两条路径写进联调验收条件，按来信、接管、渠道绑定和发送回执排查。9 月与 11 月外部注册组的当日激活率分别约为 14% 和 20%。同期渠道和新手引导也有调整，接管设计的贡献无法单独拆出。',
    ('product/#module-inbox','切换接待模式'),
    (('inbox','联调与排查'),('assistant','助手权限'),('evaluation','任务验收'))),
    Story('automation','Automation','评论转私信','授权后建规则比例约 41% 至 73%',
    '店主只想接住帖子下的问价',
    '我先做关键词、开场私信和跟进按钮，暂缓通用流程编辑器。同一顾客在同一帖重复留言只发一次，换帖问另一件商品可以重新接待。上线后我搭了每日推广流程，筛选有销售或预约需求的万粉商家，查重后按语种发邮件。',
    '首周跑通之后，我再查同一条规则',
    '11 月较 9 月，外部注册量少约四分之一，首周跑通 Instagram 自动化的账号数却约翻倍，首周激活率提高约 14 个百分点。首周已激活的账号中，次周继续跑通原规则的比例从约 40% 升到 59%。获客来源也在变化，新客两周首订率没有同步上升。',
    ('product/#module-automation','试一次跨帖问价'),
    (('instagram','激活与次周复用'),('outreach','筛客与邮件'))),
    Story('team','Team','多达人协作','独立交付营销机构版',
    '为什么给每个达人一份独立副本？',
    '营销机构每接一个品牌，就得逐个账号配置接待、拼报表。我让运营按活动批量下发配置，达人各自核对帖子和话术再启用，改动互不影响。品牌方用只读报告按帖比较私信和商品链接点击。',
    '发下去的规则，第二周还在跑吗？',
    '我把分发记录和执行记录逐条关联。约 48% 的接收账号在两周内有至少 7 天跑通同一规则。一个人也能管理多个账号，团队协作还得核对实际操作人。',
    ('#file-team','模拟一次达人活动'),
    (('agency','规则使用数据'),('attribution','协作与付费'))),
    Story('billing','商业化','按任务计费','迁移约 5 万账号，首订率基本持平',
    '涨价后付费回落，我先查额度花在哪',
    '6 月接手后，我回看 5 月一周的样本。约七成耗尽额度的账号没看付费页，光导入历史消息就可能用完额度。我测算成本后建议单卖基础接待。最终保留订阅周期，按任务扣积分。我设计用量明细和权益迁移，参与扣费公式修改与测试。',
    '整体续扣上升，首次续扣变化很小',
    '8 月分批迁移约 5 万个历史账号。7 月和 9 月外部注册组的两周首订实付率均约 0.5%。另按同一渠道月付到期窗口看，整体续扣约从 44% 升到 58%，其中老客占比也更高。首次续扣仅从约 50% 变为 52%。9 月较 7 月，外部账号订阅净收款按雷亚尔计约增 9%，美元约降 50%。',
    ('product/#metrics-renew','对照两种续费口径'),
    (('credits','迁移与净收款'),('payments','Stripe 与巴西 Pix'))),
    Story('aiugc','AIUGC','多语种生产','交易哲学 · 数字人与数据看板',
    '把脚本、配音和发布记录放在一起',
    '一条口播发往多个市场，替换配音后容易错配字幕。我开发了内部数字人生产工具和看板，串起素材、音色复用、批量上传、剪辑模板、预览和发布状态。运营可以按版本核对音轨、画面和数据。',
    '在 MakMok，我负责样片和制作工作流',
    '以《那把钥匙》为例，我把角色、机位和对白的时间点分开配置。换语言时保留场景和角色，重新对齐手部动作、表情和台词停顿。这里收录了 11 支样片，覆盖 5 种画风和 3 种语言。',
    ('product/#case3','切换多语种预览'),
    (('studio','工具开发'),('makmok','样片与工作流'))),
    Story('gov','政务 AI','法规审查','数字浙江 · 达标事项精准率约 70%',
    '让审查人员逐项核对法规依据',
    '在数字浙江，我负责智能备案审查与法治监督应用。八个领域的审查指引涉及两百余项具体要求。我把文件原句、法规依据和适用条件放在每个疑点旁，让业务人员核对后做最终判断。',
    '先看哪些事项达标，再看精准率',
    '一期重点模块有十余项达标，约占该模块的一半。约 70% 的精准率仅针对这些事项。在另一项法治监督应用中，我跟进基层试用，组织全省培训。试用反馈中出现了公平竞争线索，项目通过初验。',
    ('gov/#gov','查审查示例与报道'),
    (('review-ai','智能审查'),('supervision','法治监督'),('permissions','工会权限'),('delivery','两地交付')))
]

def listing(cases):
    rows=''
    for s in stories:
        if s.slug=='aiugc':
            rows+=f'''</div>
            <section id="notes" aria-label="Dealism 交互演示" hidden><div class="notes">{cases}</div></section>
            <div class="more-work"><h2>其他产品</h2><a href="#industries">按行业查找</a></div>
            <div class="work-rail">'''
        found=composition.facets(s)
        link,label = s.demo
        refs=''.join(f'<a href="./resume/#cv-{k}">{t}</a>' for k,t in s.cases)
        essay={'team':'people','agent':'answer','billing':'renewal'}.get(s.slug)
        if essay: refs+=f'<a href="./writing/#{essay}">读决策随笔</a>'
        if s.slug=='team': refs+='<a href="./build/">开发与推广</a>'
        if s.slug=='billing': refs+='<a href="./product/#metrics-net">按币种看净收款</a><a href="#file-billing">模拟方案取舍</a>'
        if s.slug=='aiugc': refs+='<a href="#films">播放样片</a>'
        if s.slug=='automation': refs+='<a href="./product/#metrics">看激活变化</a><a href="./product/#new-rules">新规则的后续使用</a>'
        if s.slug=='agent': refs+='<a href="./product/#tradeoff">对照三版评测</a>'
        rows+=f"""<article class="work-item" id="work-{s.slug}"><details>
        <summary class="work-row"><span class="open-work">
          {composition.icon(found)}
          <strong>{s.title}</strong><em>{s.choice}</em><span>{s.signal}</span></span>
          <span aria-hidden="true" class="reveal-work"><i></i></span></summary>
        <div class="work-detail">
         <div><h3>{s.owner}</h3><p>{s.decision}</p></div>
         <div><h3>{s.check}</h3><p>{s.evidence}</p></div>
{lens.render(s.slug)}
{composition.crosslinks(s.slug,found)}
         <div class="case-trail"><a href="{link}">{label}</a>{refs}<button type="button" data-share="work-{s.slug}">复制本案链接</button></div>
        </div></details></article>"""
    return f"""<section id="projects" class="frame block">
    <div class="work-head"><h2>Dealism</h2><a href="#notes" aria-controls="notes">体验演示</a><a href="./resume/">28 个案例</a></div>
    <div class="work-rail">{rows}</div></section>"""
