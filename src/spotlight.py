"""Short, independently shareable stories. All links lead to an artifact or its evidence."""
from typing import NamedTuple
from results import results
import lens
import composition

class Story(NamedTuple):
    slug: str
    title: str
    choice: str
    signal: str
    role: str
    question: str
    decision: str
    check: str
    evidence: str
    demo: tuple
    cases: tuple

stories = [
    Story('agent','Sales Agent','问价与转人工','约 200 条用例复测三版策略',
    'PC 与 App 产品设计、多轮对话评测',
    '店主授权前，先试一次自家商品的报价',
    '店主配好 Agent 后，未必敢交给它接待。我把试聊提前，PC 可对照知识来源，App 先填必要资料。商品有依据就答，缺规格先问，承诺库存前交给店员。',
    '三版复测，哪些问题仍需转人工？',
    '5 月抽样中，仅约 7% 的新账号有 AI 接待真实顾客的记录。这是排查起点。我复盘近两万段商家会话，另建约 200 条多轮用例。调整版对比原版，四类任务合计提高约 7 个百分点。相比强化转接版，能直接回答的商品题更多，但漏转也更多。',
    ('#file-agent','试一次顾客问价'),
    (('benchmark','三版评测'),('agent','跨端设计'),('knowledge','知识校验'),('evaluation','DealOnca 评测'),('reception','有赞 ZanAI'))),
    Story('inbox','Inbox','人机交接','两种人工接管方式进入联调',
    '收件箱交互、接管规则与联调验收',
    '销售答应申请退款，AI 还该回吗？',
    '为避免两种承诺，我设计了两条接管路径并推进联调。店员在 WhatsApp 发言，AI 退回拟稿模式。顾客要求人工，AI 先告知转接再暂停。',
    '两条路径如何验收？',
    '我逐项核对来信、接管状态、渠道绑定和发送回执。对比 9 月和 11 月的外部新注册账号，当天激活收件箱的比例上升。同期渠道和引导也有调整，无法单独算出接管设计的贡献。',
    ('product/#module-inbox','切换接待模式'),
    (('inbox','联调与排查'),('assistant','助手权限'),('evaluation','任务验收'))),
    Story('automation','Automation','评论转私信','授权后建规则比例约 41% 至 73%',
    'Instagram 规则设计、开发与推广',
    '同一位顾客换帖问价，还要回复吗？',
    '我暂缓通用编辑器，先让店主填关键词、开场私信和跟进按钮。旧规则会误拦新咨询，我改成同一账号下每人每帖只开场一次。问完婚摄再问毕业照，换帖仍能收到回复。',
    '激活改善，首订为何还要单独看？',
    '我用 SQL 串起同一渠道的授权、建规则和首次成功执行。11 月比 9 月少了约四分之一的外部注册账号，首周跑通的账号数却约翻倍。改善集中在授权后建规则。获客来源也在变，新客两周首订率没有同步上升。',
    ('product/#module-automation','试一次跨帖问价'),
    (('instagram','激活与次周复用'),('outreach','筛客与邮件'))),
    Story('team','Team','多达人协作','独立交付营销机构版',
    '独立设计、全栈开发、演示推广与维护',
    '机构一次下发，达人各自改话术',
    '营销机构要逐个配置账号，活动后还得拼报表。我复用主产品的授权和消息服务，为每位达人生成独立副本，修改互不影响。品牌方拿到按帖子比较效果的只读报告。',
    '规则复用能证明机构付费吗？',
    '我把下发记录和执行记录逐条匹配。送达满两周的接收账号里，约 48% 至少有 7 天跑通同一规则。一个人也能代管多个账号，个人订单没有关联到项目，还不能确认多人协作或机构采购。',
    ('#file-team','模拟一次达人活动'),
    (('agency','开发与使用数据'),('attribution','归因与付费'))),
    Story('billing','商业化','按任务计费','迁移约 5 万账号，首订率基本持平',
    '计费方案、权益迁移，参与扣费开发与测试',
    '涨价后付费回落，为什么没直接降价？',
    '导入历史消息就可能用完试用。抽样中，约七成耗尽额度的账号没看过付费页。按回复条数也很难反映批量分析的成本。我测算各类任务成本，参与把计费改为按任务扣积分，保留订阅周期。',
    '续扣率上升，收入也增长了吗？',
    '6 月接手，8 月分批迁移约 5 万账号。整体续扣上升时，老订阅占比也更高。对比 7 月和 9 月，外部新客两周首订率持平，外部订阅净收款按雷亚尔计约增 9%，按美元计约降 50%，还不能确认改造带来增收。',
    ('product/#metrics-renew','对照两种续费口径'),
    (('credits','迁移与净收款'),('payments','Stripe 与巴西 Pix'))),
    Story('aiugc','AIUGC','多语种生产','交易哲学 · 数字人与数据看板',
    '内部数字人制作工具与数据看板开发',
    '同一条口播换语言，怎么避免错版？',
    '配音一换，字幕和画面就可能对不上。我把脚本、素材和音色关联起来，让运营按语种预览成片，在看板追踪每个版本的发布状态和表现。',
    'MakMok 样片和工作流怎么做？',
    '我为 MakMok 提供样片和制作工作流。以《那把钥匙》为例，我把角色、机位和对白时间分开配置。换语言时保留角色和场景，重新对齐手部动作、表情和台词停顿。片库收录 11 支样片，覆盖 5 种画风、3 种语言。',
    ('product/#case3','切换多语种预览'),
    (('studio','工具开发'),('makmok','样片与工作流'))),
    Story('gov','政务 AI','法规审查','数字浙江 · 达标事项精准率约 70%',
    '智能备案审查产品设计、法治监督应用交付',
    '审查员如何核对 AI 提出的疑点？',
    '我把八个领域的审查要求拆成可核验的任务。每个疑点旁放文件原句、法规依据和适用条件，由审查员对照后决定是否采纳。精准率只统计一期达标事项。',
    '一期验收覆盖了哪些工作？',
    '重点模块十余项达标，约占该模块的一半。另一项法治监督应用由我独立负责，我跟进基层试用并组织全省培训。试用中收到公平竞争线索，项目通过初验。',
    ('gov/#gov','查审查示例与报道'),
    (('review-ai','智能审查'),('supervision','法治监督'),('permissions','工会权限'),('delivery','两地交付')))
]

# Lead with an observed result. The detailed record owns the underlying figures.
def headline(s):
    key=s.cases[0][0]
    record=results[key]
    value,metric={
       'agent':(record.value,record.metric),
       'inbox':(record.value,'当日激活率 · 同期变化'),
       'automation':(record.value,'首周激活率'),
       'team':(record.value,'同一规则连续两周运行'),
       'billing':(record.value,'新客两周首订率'),
       'aiugc':('已交付','数字人制作工具与发布看板'),
       'gov':(record.value,'达标事项审查精准率')
    }[s.slug]
    return f"""<div class="case-summary">
      <a class="case-result" href="./resume/#result-{key}"><strong>{value}</strong><span>{metric}</span><em>看明细</em></a>
      <div class="case-role"><span>我的职责</span><span>{s.role}</span></div>
    </div>"""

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
        if s.slug=='agent': refs+='<a href="./product/#tradeoff">对照三版评测</a><a href="./resume/#cv-assistant">定时任务设计</a>'
        rows+=f"""<article class="work-item" id="work-{s.slug}"><details>
        <summary class="work-row"><span class="open-work">
          {composition.icon(found)}
          <strong>{s.title}</strong><em>{s.choice}</em><span>{s.signal}</span></span>
          <span aria-hidden="true" class="reveal-work"><i></i></span></summary>
        <div class="work-detail">
         {headline(s)}
         <div class="case-call"><h3>{s.question}</h3><p>{s.decision}</p></div>
         <details class="case-outcome"><summary>{s.check}</summary><p>{s.evidence}</p></details>
{lens.render(s.slug)}
{composition.crosslinks(s.slug,found)}
         <div class="case-trail"><a href="{link}">{label}</a><details class="case-library"><summary>相关资料</summary><div>{refs}</div></details><button type="button" data-share="work-{s.slug}">复制本案链接</button></div>
        </div></details></article>"""
    return f"""<section id="projects" class="frame block">
    <div class="work-head"><h2>Dealism</h2><a href="#notes" aria-controls="notes">体验演示</a><a href="./resume/">28 个案例</a></div>
    <div class="work-rail">{rows}</div></section>"""
