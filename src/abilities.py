"""A second index into the same work, grouped by decisions instead of employers."""
from typing import NamedTuple

class Path(NamedTuple):
    key: str
    title: str
    context: str
    case: str
    question: str
    decision: str
    comparison: tuple
    take: str
    history: tuple
    work: tuple
    links: tuple
    @property
    def cases(self):
        return {self.case} | {row[0] for row in self.history+self.links}

paths = [
 Path('ai','AI 产品与评测','销售 Agent · 多轮对话','benchmark',
    '顾客问价，AI 该回答还是转人工？',
    '一个版本更愿意转接，连有价目表的商品也交给了销售。我另建约 200 条多轮用例，推动调整回复规则。资料充分就回答，缺条件就追问，涉及越权承诺再转人工。',
    (('客服通过率','原版','调整版','约 60%','约 78%','同一批客服题，比较原版和调整版。'),
     ('商品问答','强化转接版','调整版','约 13%','约 80%','同一组商品题。减少误转后，能直接回答的更多了。'),
     ('应转命中','强化转接版','调整版','约 96%','约 85%','在本应转人工的题里，调整版也漏掉了更多请求。')),
    '商品问答恢复了，但漏转风险上升。我会单独复查退款、投诉和明确要求人工的对话，再决定能否扩大使用。',
    (('review-ai','数字浙江','我把法规指引拆成审查事项，每条疑点都要能回到原文和依据。'),
     ('reception','有赞 ZanAI','我为企微商家和内部销售分别设计首轮接待，区分顾客问价与销售线索。'),
     ('evaluation','Dealism','我把验收从回答延伸到实际操作。一次老客跟进测试中，收件人还没确定，我把自动通过改判为失败。')),
    ('product/#case6','试三种接待判断'),
    (('agent','销售 Agent'),('knowledge','知识校验'),('inbox','人工接管'),('assistant','商家助手'),('evaluation','任务评测'),('solutions','政企方案'),('supervision','法治监督'))),
 Path('growth','激活与留存','Instagram · 评论转私信','instagram',
    '注册量少了，为什么用起来的商家却多了？',
    '我先把评论转私信做成关键词、开场模板和按钮跟进，让店主能配好第一条规则。复盘时，我用 SQL 顺着同一渠道查授权、建规则、首周执行和次周复用。',
    (('授权后建规则','9 月','11 月','约 41%','约 73%','分母是首周关联 Instagram 的外部新注册账号。'),
     ('首周激活','9 月','11 月','不足一成','约 23%','全部外部新注册账号中，首周在同一渠道完成关联、创建、执行的占比。'),
     ('次周运行','9 月','11 月','约 40%','约 59%','只看已经激活的账号，第二周是否还有原来的规则成功运行。')),
    '改善主要集中在授权后建规则。按帖子去重解决的是另一件事，避免挡住顾客在新帖里的询价。首订没有同步改善。',
    (('merchant','高途微师','我把渠道、注册、首次使用分开看，区分投放人群变化和产品改动。'),
     ('schools','有赞教育','我回访已经卖课却没开始用教务的机构，沿订单追到履约人。'),
     ('instagram','Dealism','我把首周第一次成功执行当作激活，再追同一条规则下一周是否还在跑。')),
    ('product/#module-automation','试一次评论触发'),
    (('merchant','商家增长'),('homework','作业留存'),('schools','教务激活'),('outreach','筛客与推广'))),
 Path('business','商业化与支付','积分计量 · 首订与续费','credits',
    '试用额度都用完了，商家为什么还没买？',
    '一周抽样里，约七成用完额度的账号没打开过付费页。导入历史消息也扣量，商家此时可能还没接待过顾客。我建议基础接待单卖，实际落地保留订阅周期，按任务计积分。我设计明细和旧权益迁移，参与改写扣费公式。',
    (('新客首订','迁移前','迁移后','约 0.5%','约 0.5%','7 月和 9 月外部注册组，两周内首次订阅实付。8 月分批迁移。'),
     ('首次续费','迁移前','迁移后','约 50%','约 52%','同一渠道月付，按预期到期日各取 31 天，只看第一次续扣。'),
     ('整体续费','迁移前','迁移后','约 44%','约 58%','同渠道全部可追踪月付周期。后期已有续费记录的订阅占比也更高。')),
    '整体续扣上升，首次续费变化较小。外部账号订阅净收款按雷亚尔计约增 9%，美元约降 50%。我不会把这次改造汇报成整体增收。',
    (('ring','科大讯飞','我用订购实验区分两种放弃，没选到喜欢的铃声，或选好了却没办成。'),
     ('payments','Dealism · 巴西支付','我负责 Stripe、dLocal 接入，支持 Pix，把渠道确认、权益生效和下一次扣款拆开。'),
     ('credits','Dealism · 计费改造','我把用量拆到具体任务，核对约 5 万个历史账号的分批迁移结果，分开复盘首订和续费。')),
    ('product/#module-billing','看计费方案取舍'),
    (('ring','订购实验'),('payments','Stripe 与 Pix'),('credits','分币种净收款'))),
 Path('build','独立开发与交付','Dealism Team · 从原型到推广','agency',
    '一个运营怎样服务多个品牌和达人？',
    '机构想复用品牌知识，达人需要各自改话术。我沿用主产品的渠道和消息服务，把配置做成独立副本。Team 的需求验证、设计、前后端开发、演示推广和维护由我独立完成。',
    (('至少跑通一次','全部接收账号','双方均为外部账号','约 69%','约 91%','下发成功且观察满两周的接收账号。外部样本只含项目负责人和接收方均通过筛选的账号。'),
     ('两周都跑通','全部接收账号','双方均为外部账号','约 56%','约 83%','要求同一条下发规则连续两周都有成功记录。两列是不同样本，外部样本集中在少数项目。')),
    '下发规则累计成功执行近 5 万次。我能确认多账号持续使用。要证明多人协作需要不同成员的交接记录，机构付费还得与项目订单对应。',
    (('permissions','工福科技','我梳理工会的组织、会员与审批权限，明确加入组织后可以执行哪些操作。'),
     ('inbox','Dealism · Inbox','我区分账号授权和单次接管。销售回复以后，AI 退回拟稿。'),
     ('attribution','Dealism Team','我把加入项目、渠道授权、分发和执行分开记录，修正访问量重复归因，交付品牌只读报告。')),
    ('build/#build','模拟达人活动交付'),
    (('delivery','两地交付'),('risk','审核与风控'),('agency','Team 开发'),('attribution','协作与付费'),('outreach','获客推广'))),
 Path('creative','内容工具与创作','AIUGC · MakMok · 个人账号','makmok',
    '换一种语言，哪些镜头需要重做？',
    '我在 AIUGC 开发数字人制作工具和看板。为 MakMok 提供样片与工作流时，我把镜头、角色动作、配音和字幕的时间点拆开。替换语言后，重点复查停顿、口型与动作是否还在同一拍。',
    (('样片制作','样片','画风','11 支','5 种','MakMok 样片覆盖英语、西班牙语和葡萄牙语。我负责样片和工作流。'),
     ('个人 B 站','作品数','单条代表作','40 余条','超 6 万播放','日常解剖室，2026 年 12 月快照。播放量来自一条历史推演作品。'),
     ('个人小红书','30 天曝光','封面点击率','超 70 万','约 14%','小红看综艺，2026 年 11 月 20 日至 12 月 19 日，按平台统计。')),
    '运营自己的账号让我反复遇到同一个问题，选题和修改需要人判断。做 minip 时，我把选题确认、逐稿审核和镜头返工留给创作者。',
    (('studio','AIUGC','我把素材、音色、模板和成片版本关联起来，方便运营检查多语种交付。'),
     ('makmok','MakMok','我提供 Code to Video 样片和制作工作流。《雨夜公交站》里用车灯和走位引导视线。'),
     ('minip','个人项目 · minip','我把自己做账号时的选题和审稿流程做成交互原型，目前仍在开发。')),
    ('video/#film-bus','播放《雨夜公交站》'),
    (('studio','AIUGC 开发'),('bilibili','B 站推演'),('social','小红书与视频号'),('minip','minip 原型')))
]

# Every mark has its own geometry, like the printed artwork on a jacket.
def motif(k):
    if k=='ai':
        art=''.join(f'<ellipse rx="68" ry="27" transform="rotate({n*9})"/>' for n in range(20))
    elif k=='growth':
        art=''.join(f'<path d="M-81 {n*4-5} Q-49 {n*4-47} -16 {n*4-29} T54 {n*4-44} L82 {n*4-83}"/>' for n in range(22))
    elif k=='business':
        art=''.join(f'<ellipse cx="{n*4-39}" cy="{17-n*2}" rx="32" ry="59" transform="rotate(-24)"/>' for n in range(20))
    elif k=='build':
        art=''.join(f'<path transform="translate(0 {n*5-44})" d="M-75 0 0 -33 75 0 0 33Z"/>' for n in range(19))
    else:
        art=''.join(f'<rect x="-50" y="-50" width="100" height="100" rx="10" transform="rotate({n*5}) scale({1-n*.038:.3f})"/>' for n in range(24))
    return f'<svg class="etching" aria-hidden="true" viewBox="-85 -85 170 170"><g>{art}</g></svg>'

def index():
    cards=''.join(f"""<a class="jacket ink-{r.key}" href="#skill-{r.key}" aria-haspopup="dialog" style="--i:{i}">
        <span class="paper"><span class="jnum">0{i+1}</span><span class="jlabel"><strong>{r.title}</strong><small>{r.context}</small></span>
        {motif(r.key)}<span class="jopen" aria-hidden="true">↗</span></span></a>""" for i,r in enumerate(paths))
    return f"""<div class="cabinet" id="skills"><div class="capline"><h2>按能力看作品</h2><span>选择一项，查看经历与成果</span></div>
       <div class="jackets">{cards}</div></div>"""

def sheet(r,i):
    charts=''.join(f'<button type="button" aria-pressed="{str(j==0).lower()}" data-chart="{j}">{row[0]}</button>' for j,row in enumerate(r.comparison))
    stats=''.join(f"""<div class="vs"{' hidden' if j else ''}><div><small>{a}</small><b>{x}</b></div><div><small>{b}</small><b>{y}</b></div><p>{caption}</p></div>"""
                  for j,(_,a,b,x,y,caption) in enumerate(r.comparison))
    steps=''.join(f'<a href="./resume/#cv-{key}"><b>{name} <i>↗</i></b><span>{text}</span></a>' for key,name,text in r.history)
    others=''.join(f'<a href="./resume/#cv-{key}">{label} ↗</a>' for key,label in r.links)
    return f"""<article class="spread ink-{r.key}" id="skill-{r.key}" data-skill="{r.key}" hidden>
      <div class="spread-title"><span>0{i+1}</span><h2>{r.title}</h2>{motif(r.key)}</div>
      <div class="spread-body">
      <div class="judgment"><small>{r.context}</small><h3>{r.question}</h3><p>{r.decision}</p>
      <div class="card-comparison"><div class="switch-data" role="group" aria-label="选择对照项">{charts}</div>
      <div aria-live="polite">{stats}</div></div>
      <p>{r.take}</p><div class="read-work"><a href="./resume/#cv-{r.case}">完整案例与数据 ↗</a><a href="./{r.work[0]}">{r.work[1]} ↗</a></div></div>
      <div class="origins"><h3>这项能力是怎么练出来的</h3><div class="through">{steps}</div>
      <div class="related">{others}</div></div>
      </div></article>"""

def reader():
    quick=''.join(f'<a href="#skill-{r.key}">{label}</a>' for r,label in zip(paths,['AI 评测','增长','商业化','开发','创作']))
    return f"""<dialog class="folio" id="folio" aria-label="能力与作品">
       <div class="folio-tools"><div class="quick-pick" aria-label="切换能力">{quick}</div><button class="share-skill">复制链接</button>
       <button aria-label="关闭能力详情" class="leave" autofocus>×</button></div>
       {''.join(sheet(r,i) for i,r in enumerate(paths))}
       </dialog>"""
