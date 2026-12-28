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
    Story('agent','Sales Agent','顾客问价时，AI 该答还是该转？','客服离线通过率约 60% 至 78%',
    '我把试聊提前到授权之前',
    '5 月抽样中，几乎所有新账号都试过配置助手，只有约 7% 留下真实顾客对话。我重排了 PC 和 App 的试聊流程，让商家先拿自己的商品试问价格。规格不全先追问，有价目表再报价，预留库存交给店员确认。',
    '多答对了商品题，也漏掉了转接',
    '我用约 200 条多轮用例复测三版策略。调整版的客服通过率高于原版。和强化转接版比，商品问答通过率从约 13% 升到 80%，应转人工的命中率却从约 96% 降到 85%。我会优先复查退款和投诉。',
    ('#file-agent','试一次顾客问价'),
    (('benchmark','三版评测'),('agent','跨端设计'),('knowledge','知识校验'),('evaluation','跟进误判'),('reception','有赞 ZanAI'))),
    Story('inbox','Inbox','销售已经回复，下一句由谁发？','两种接管路径进入联调',
    '我把接管分成两种情况',
    '顾客要求找真人时，AI 先告知转接，再暂停自动回复。销售已经在 WhatsApp 发言时，我让 AI 直接退回草稿模式，避免它再给顾客另一套承诺。PC 端保留对话上下文，手机端优先显示待接手会话。',
    '确认发送权，再核对发送回执',
    '我把两条路径写进联调验收条件，按来信、接管、渠道绑定和发送回执排查。9 月与 11 月外部注册组的当日激活率分别约为 14% 和 20%。同期渠道和新手引导也有调整，接管设计的贡献无法单独拆出。',
    ('product/#module-inbox','切换接待模式'),
    (('inbox','联调与排查'),('assistant','助手权限'),('evaluation','任务验收'))),
    Story('automation','Automation','把评论转私信做成三项配置','授权后建规则约 41% 至 73%',
    '店主只想接住帖子下的问价',
    '我先做关键词、开场私信和跟进按钮，暂缓通用流程编辑器。同一顾客在同一帖重复留言只发一次，换帖问另一件商品可以重新接待。上线后我搭了每日推广流程，筛选有销售或预约需求的万粉商家，查重后按语种发邮件。',
    '首周跑通之后，我再查同一条规则',
    '11 月较 9 月，外部新注册账号的首周激活率提高约 14 个百分点。首周已激活的账号中，次周继续跑通原规则的比例从约 40% 升到 59%。获客来源也在变化，新客两周首订率没有同步上升。',
    ('product/#module-automation','试一次跨帖问价'),
    (('instagram','激活与次周复用'),('outreach','筛客与邮件'))),
    Story('team','Team','机构统一下发，达人各自改话术','约 56% 接收账号跨周运行',
    '我独立做了面向营销机构的 Team 版',
    '从原型、产品设计到前后端开发、推广演示和维护，都由我完成。我复用主产品的授权和消息服务，把同一套品牌配置分发成独立副本。默认由达人核对帖子和话术后启用，品牌通过只读报告按帖比较私信和点击。',
    '规则交付后，还能连续用多久？',
    '下发成功且观察满两周的接收账号中，约 56% 两周都跑通同一规则，约 48% 至少跑通了 7 天。样本含代建和测试。一个人也能代管多个账号，机构付费和多人协作还要分别核对订单与成员操作。',
    ('#file-team','模拟一次达人活动'),
    (('agency','规则使用数据'),('attribution','协作与付费'))),
    Story('billing','商业化','试用额度花完了，商家接到顾客了吗？','两组新客两周首订均约 0.5%',
    '涨价后付费回落，我先查额度花在哪',
    '6 月接手后，我回看 5 月一周的样本。约七成耗尽额度的账号没看付费页，光导入历史消息就可能用完额度。我测算成本后建议单卖基础接待。最终保留订阅周期，按任务扣积分。我设计用量明细和权益迁移，参与扣费公式修改与测试。',
    '整体续扣上升，首次续扣变化很小',
    '8 月分批迁移约 5 万个历史账号。7 月和 9 月外部注册组首订持平。另按同一渠道月付到期窗口看，整体续扣约从 44% 升到 58%，其中老客占比也更高。首次续扣仅从约 50% 变为 52%。9 月较 7 月，外部账号订阅净收款按雷亚尔计约增 9%，美元约降 50%。',
    ('product/#metrics-renew','对照两种续费口径'),
    (('credits','迁移与净收款'),('payments','Stripe 与巴西 Pix'))),
    Story('aiugc','AIUGC','换了配音，怎样找回对应的成片？','数字人制作与数据看板已串联',
    '我让运营按脚本和语言回查每一版',
    '一条口播发往多个市场，替换配音后容易错配字幕。我开发了内部数字人生产工具和看板，串起素材、音色复用、批量上传、剪辑模板、预览和发布状态。运营可以按版本核对音轨、画面和数据。',
    '在 MakMok，我负责样片和制作工作流',
    '以《那把钥匙》为例，我把角色、机位和对白的时间点分开配置。换语言时保留场景和角色，重新对齐手部动作、表情和台词停顿。这里收录了 11 支样片，覆盖 5 种画风和 3 种语言。',
    ('product/#case3','切换多语种预览'),
    (('studio','工具开发'),('makmok','样片与工作流'))),
    Story('gov','政务 AI','审查发现疑点，能回到哪条依据？','一期达标事项精准率约 70%',
    '我把审查指引拆成可复核的事项',
    '在数字浙江，我负责智能备案审查与法治监督应用。八个领域的审查指引涉及两百余项具体要求。我把文件原句、法规依据和适用条件放在每个疑点旁，让业务人员核对后做最终判断。',
    '先看哪些事项达标，再看精准率',
    '一期重点模块有十余项达标，约占该模块的一半。约 70% 的精准率仅针对这些事项。在另一项法治监督应用中，我跟进基层试用，组织全省培训。试用反馈中出现了公平竞争线索，项目通过初验。',
    ('gov/#gov','查审查示例与报道'),
    (('review-ai','智能审查'),('supervision','法治监督'),('permissions','工会权限'),('delivery','两地交付')))
]

def listing():
    rows=''
    for s in stories:
        found=composition.facets(s)
        link,label = s.demo
        refs=''.join(f'<a href="./resume/#cv-{k}">{t}</a>' for k,t in s.cases)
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
{composition.crosslinks(s.slug,found)}
{lens.render(s.slug)}
         <div class="case-trail"><a href="{link}">{label}</a>{refs}<button type="button" data-share="work-{s.slug}">复制本案链接</button></div>
        </div></details></article>"""
    return f"""<section id="projects" class="frame block">
    <div class="work-head"><h2>代表项目</h2><small class="legend-note">图标亮起的部分，代表项目用到的能力</small><a href="./product/">产品演示</a><a href="./resume/">全部 28 个案例</a></div>
    <p class="work-intro">在 Dealism，商家用 AI 接住社交平台上的询价。我负责从评论转私信到销售接手的产品设计，也追踪商家用了多久、是否愿意续费。</p>
    <div class="work-rail">{rows}</div></section>"""
