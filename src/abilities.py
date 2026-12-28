"""Index the same portfolio by transferable skills and business domain."""
from typing import NamedTuple
from results import results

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

ai = Path('ai','AI 落地','销售 Agent · 多轮对话','benchmark',
    '顾客问价，AI 该回答还是转人工？',
    '一个版本更愿意转接，连有价目表的商品也交给了销售。我另建约 200 条多轮用例，推动调整回复规则。资料充分就回答，缺条件就追问，涉及越权承诺再转人工。',
    (('客服通过率','原版','调整版','约 60%','约 78%','同一批客服题，比较原版和调整版。'),
     ('商品问答','强化转接版','调整版','约 13%','约 80%','同一组商品题。减少误转后，能直接回答的更多了。'),
     ('应转命中','强化转接版','调整版','约 96%','约 85%','在本应转人工的题里，调整版也漏掉了更多请求。')),
    '商品问答恢复了，但漏转风险上升。我会单独复查退款、投诉和明确要求人工的对话，再决定能否扩大使用。',
    (('review-ai','数字浙江','我把法规指引拆成审查事项，疑点可回查原文和依据。一期达标事项范围内，精准率约 70%。'),
     ('reception','有赞 ZanAI','我为企微商家和内部销售分别设计首轮接待，区分顾客问价与销售线索。'),
     ('evaluation','Dealism','我把验收从回答延伸到实际操作。一次老客跟进测试中，收件人还没确定，我把自动通过改判为失败。')),
    ('product/#case6','试三种接待判断'),
    (('agent','销售 Agent'),('knowledge','知识校验'),('inbox','人工接管'),('assistant','商家助手'),('evaluation','任务评测'),('studio','数字人制作')))

review = Path('growth','结果复盘','Instagram · 评论转私信','instagram',
    '注册量少了，为什么用起来的商家却多了？',
    '我先把评论转私信做成关键词、开场模板和按钮跟进，让店主能配好第一条规则。复盘时，我用 SQL 顺着同一渠道查授权、建规则、首周执行和次周复用。',
    (('授权后建规则','9 月','11 月','约 41%','约 73%','分母是首周关联 Instagram 的外部新注册账号。'),
     ('首周激活','9 月','11 月','不足一成','约 23%','全部外部新注册账号中，首周在同一渠道完成关联、创建、执行的占比。'),
     ('次周运行','9 月','11 月','约 40%','约 59%','只看已经激活的账号，第二周是否还有原来的规则成功运行。')),
    '改善集中在授权后建规则，首订没有同步改善。我又追到顾客端。11 月新规则首 14 天内，带跟进的开场私信中约 37% 记录到按钮触发，触发后约 96% 跟进成功。',
    (('homework','高途微师','我把大课带来的单日高峰与回访分开看。微师作业用户超 7 万，次周留存超过 25%。'),
     ('schools','有赞教育','我回访已经卖课却没开始用教务的机构，沿订单追到履约人。'),
     ('instagram','Dealism','我把首周第一次成功执行当作激活，再追同一条规则下一周是否还在跑。')),
    ('product/#module-automation','试一次评论触发'),
    (('merchant','商家增长'),('outreach','筛客与推广'),('attribution','访问归因'),('social','账号复盘'),('credits','分币种净收款')))

decision = Path('business','产品决策','积分计量 · 首订与续费','credits',
    '试用额度都用完了，商家为什么还没买？',
    '一周抽样里，约七成用完额度的账号没打开过付费页。导入历史消息也扣量，商家此时可能还没接待过顾客。我建议基础接待单卖，实际落地保留订阅周期，按任务计积分。我设计明细和旧权益迁移，参与改写扣费公式。',
    (('新客首订','迁移前','迁移后','约 0.5%','约 0.5%','7 月和 9 月外部注册组，两周内首次订阅实付。8 月分批迁移。'),
     ('首次续费','迁移前','迁移后','约 50%','约 52%','同一渠道月付，按预期到期日各取 31 天，只看第一次续扣。'),
     ('整体续费','迁移前','迁移后','约 44%','约 58%','同渠道全部可追踪月付周期。后期已有续费记录的订阅占比也更高。')),
    '整体续扣上升，首次续费变化较小。外部账号订阅净收款按雷亚尔计约增 9%，美元约降 50%。我不会把这次改造汇报成整体增收。',
    (('ring','科大讯飞','我拆开选铃与办理，分别优化推荐和订购路径。任内订购率相对提升约 25%。'),
     ('payments','Dealism · 巴西支付','我负责 Stripe、dLocal 接入，支持 Pix，把渠道确认、权益生效和下一次扣款拆开。'),
     ('credits','Dealism · 计费改造','我把用量拆到具体任务，核对约 5 万个历史账号的分批迁移结果，分开复盘首订和续费。')),
    ('product/#module-billing','看计费方案取舍'),
    (('permissions','审批权限'),('knowledge','知识范围'),('inbox','人机交接'),('assistant','跨端方案'),('risk','审核成本'),('minip','栏目还是新号')))

build = Path('build','独立交付','Dealism Team · 从原型到推广','agency',
    '一位运营怎样服务多个品牌和达人？',
    '机构想复用品牌知识，达人需要各自改话术。我沿用主产品的渠道和消息服务，把配置做成独立副本。Team 的需求验证、设计、前后端开发、演示推广和维护由我独立完成。',
    (('至少跑通一次','全部接收账号','双方均为外部账号','约 69%','约 91%','下发成功且观察满两周的接收账号。外部样本只含项目负责人和接收方均通过筛选的账号。'),
     ('两周都跑通','全部接收账号','双方均为外部账号','约 56%','约 83%','要求同一条下发规则连续两周都有成功记录。两列是不同样本，外部样本集中在少数项目。')),
    '约 48% 的接收账号在送达后 14 天里，至少有 7 天跑通同一条规则。样本含代建和测试。能证明配置持续在用，确认机构采购还需要关联项目订单。',
    (('supervision','数字浙江','我独立负责法治监督应用，跟进基层试用，完成全省培训和项目初验。'),
     ('agency','Dealism Team','我从客户演示用的原型开始做，写前后端和多语言指南，上线后继续维护。'),
     ('attribution','Dealism Team','我把加入项目、渠道授权、分发和执行分开记录，修正访问量重复归因，交付品牌只读报告。')),
    ('build/#build','模拟达人活动交付'),
    (('studio','AIUGC 工具'),('makmok','样片与工作流'),('bilibili','个人创作'),('minip','插件与 Web 看板')))

# Every mark has its own geometry, like the printed artwork on a jacket.
def motif(k):
    if k=='insight':
        art=''.join(f'<ellipse rx="68" ry="27" transform="rotate({n*9})"/>' for n in range(20))
    elif k=='business':
        art=''.join(f'<path d="M-81 {n*4-5} Q-49 {n*4-47} -16 {n*4-29} T54 {n*4-44} L82 {n*4-83}"/>' for n in range(22))
    elif k=='ai':
        art=''.join(f'<ellipse cx="{n*4-39}" cy="{17-n*2}" rx="32" ry="59" transform="rotate(-24)"/>' for n in range(20))
    elif k=='build':
        art=''.join(f'<path transform="translate(0 {n*5-44})" d="M-75 0 0 -33 75 0 0 33Z"/>' for n in range(19))
    elif k=='collab':
        art=''.join(f'<circle cx="{j*18}" cy="0" r="{n*3}"/>' for j in [-1,1] for n in range(2,20))
    else:
        art=''.join(f'<rect x="-50" y="-50" width="100" height="100" rx="10" transform="rotate({n*5}) scale({1-n*.038:.3f})"/>' for n in range(24))
    return f'<svg class="etching" aria-hidden="true" viewBox="-85 -85 170 170"><g>{art}</g></svg>'

insight = Path('insight','业务洞察','从配置助手到第一位真实顾客','agent',
    '商家已经和 AI 聊过了，为什么还没开始接待？',
    '我把商家和配置助手的对话、顾客与销售 Agent 的对话拆开看。有人看到“已学会”就离开，有人试问价格却被转人工。前者没看到下一步，后者还不敢把顾客交给 AI。',
    (('新手路径','用过配置助手','接待过真实顾客','接近全部','约 7%','5 月新账号抽样。两种对话的对象不同，这次排查用于定位问题。'),
     ('知识搜索','试聊用户','收件箱用户','约 91%','约 31%','7 月两组用户各自去重，比较用过知识搜索的比例。两组人不同，不能直接算成流失。')),
    '我在 PC 上让商家对照资料试问报价，App 先收集经营目标。试聊结束后可以继续验证，也可以连接渠道。后续要追踪商家何时完成第一次真实接待。',
    (('schools','有赞教育','我沿售课订单回访美育机构，排查售课后没有启用教务的原因。迭代后，教务激活率相对提升约 12%。'),
     ('reception','有赞 ZanAI','我区分商家售前与内部 SDR 的线索接待，让两种入口分别留下销售下一步需要的信息。'),
     ('agent','Dealism','我把完成配置和接待真实顾客分开，重新设计商家试聊、验证报价和连接渠道的顺序。')),
    ('product/#module-agent','看顾客询价与销售接手'),
    (('merchant','商家首次使用'),('knowledge','试聊与实聊'),('outreach','目标客户筛选'),('solutions','政企岗位调研'),('agency','机构需求'),('minip','矩阵账号定位')))
collab = Path('collab','协作推进','工福科技 · 业务评审与交接','delivery',
    '两个处室都说要“会员审批”，需求真的一样吗？',
    '我组织业务处室和项目经理共同评审原型，沿一笔申请逐步确认谁能发起、谁能看、谁能批。组织和会员数据共用，审批权限跟着角色和办理节点走。评审中确认的差异写回文档，再按月同步进展。',
    (('两地交付','浙江省总工会','鄂州市总工会','移交投用','移交投用','两套系统分别完成评审、培训与移交。两地使用规模分开看。'),
     ('上线维护','职工入口','工作入口','浙里办','浙政钉','我负责两个入口的发布维护。会员看不到待办时，先核对归属、角色与流程节点。')),
    '我把办理过程录成视频教程，让接手人能按步骤排查。下一步我会让新同事只看教程完成一次审批，记录仍需项目组介入的位置。',
    (('delivery','工福科技','协调处室和项目经理，把原型评审中的角色差异写进培训教程，完成两地交接。'),
     ('supervision','数字浙江','我向业务处室汇报阶段结果，根据基层试用意见调整流程，随后组织全省培训。'),
     ('agency','Dealism Team','为机构和达人编写多语言操作指南，演示从成员邀请、账号授权到分发规则的完整过程。')),
    ('resume/#cv-permissions','看审批权限设计'),
    (('permissions','工会角色'),('schools','共同确定激活指标'),('attribution','向品牌交付报告')))
paths = [insight, decision, ai, build, collab, review]

class Sector(NamedTuple):
    key: str
    title: str
    context: str
    short: str
    question: str
    text: str
    cases: tuple
    work: tuple

sectors = [
 Sector('sales','AI 销售与商家 SaaS','有赞 ZanAI · Dealism','AI 销售','谁来接住下一条顾客消息？',
    '在有赞，我为企微商家和内部销售分别设计首轮接待。到 Dealism，我把 Instagram 的评论转入私信，让销售 Agent 根据店铺资料回答、追问或交接。销售从 Inbox 接手后，AI 只拟稿，发送权回到人手里。',
    ('agent','reception','knowledge','inbox','benchmark','assistant','evaluation','instagram','outreach'),('product/#module-agent','体验销售接待')),
 Sector('payments','海外订阅与支付','Dealism · Stripe · dLocal · Pix','支付','巴西商家付完款，什么时候能用上权益？',
    '我负责 Stripe 和 dLocal 支付接入，支持巴西本地 Pix。渠道确认到账、账号获得权益和未来续费是三个独立状态。改造计费时，我又把导入消息、自动接待和跟进拆成任务，设计用量明细与存量权益迁移。',
    ('payments','credits'),('product/#module-billing','体验计费方案')),
 Sector('creators','达人营销与创作工具','Dealism Team · AIUGC · MakMok','营销','一次品牌活动，怎样交到多个达人手里？',
    '机构要统一品牌知识，达人要保留各自话术。我独立开发 Team，让运营批量分发可修改的规则，再交给品牌一份按帖核对的报告。我还开发了 AIUGC 数字人工具与数据看板，为 MakMok 提供多语种样片和制作工作流。个人项目 minip 从 IP 主号拆解矩阵分工，按账号组织制作、审稿与代发布排期。',
    ('agency','attribution','studio','makmok','minip'),('video/#films','看 11 支样片')),
 Sector('public','数字政务与工会','数字浙江 · 工福科技','政务','一条审查意见，业务人员怎么复核？',
    '工会项目里，我负责组织、会员与审批权限，协调业务处室完成两地交付。到数字浙江，我把法规定义的审查事项拆成可验证任务，给人大审查人员保留原文与依据，给司法厅业务人员提供可回查的监督线索。',
    ('review-ai','supervision','solutions','permissions','delivery'),('gov/#gov','查看演示与报道')),
 Sector('education','教育 SaaS','高途微师 · 有赞教育','教育','老师卖出了课，教务人员会继续用吗？',
    '在高途微师，我负责商家增长、作业工具与内容审核。转到有赞教育后，我沿着一笔线下课订单回访美育机构，排查课程售出后未启用教务的原因。卖课、启用教务和持续履约分别跟踪。',
    ('schools','merchant','homework','risk'),('resume/#job-education-saas','看线下课履约')),
 Sector('media','消费内容与个人创作','科大讯飞 · B 站 · 小红书 · 视频号','内容','用户为什么点进来，又为什么留下？',
    '做酷音彩铃时，我把内容推荐和订购路径分开测试。经营自己的账号时，我从选题、封面追到观看表现。B 站历史推演用代码同步地图和时间线，小红书和视频号按各自的曝光与观看口径复盘。',
    ('ring','bilibili','social'),('#channel','看我的账号与作品'))
]

def field_for(key):
    return next(s for s in sectors if key in s.cases)

# The radius is a count, the centre is a case result. Never score a person.
proofs = {
    'insight': ('+12%', '教务激活率相对提升', '有赞教育 · 线下课履约'),
    'business': ('5 万', '迁移历史账号', 'Dealism · 积分计费改造'),
    'ai': ('78%', '客服离线通过率', 'Dealism · 销售 Agent 评测'),
    'build': ('56%', '同一规则两周均跑通', 'Dealism Team · 接收账号'),
    'collab': ('2 套', '工会系统移交投用', '工福科技 · 浙江与鄂州'),
    'growth': ('+14', '首周激活提高的百分点', 'Instagram · 9 月与 11 月注册组')
}

# Tie the visible figure to the actual case it describes, including career examples.
examples = {'insight':'schools', 'business':'credits', 'ai':'benchmark',
            'build':'agency', 'collab':'delivery', 'growth':'instagram'}

def radar():
    from math import pi, sin, cos, ceil
    def xy(i,r):
        return f'{300+sin(i*pi/3)*r:.2f},{270-cos(i*pi/3)*r:.2f}'
    def hexagon(r):
        return ' '.join(xy(i,r) for i in range(6))

    labels,spokes,ticks = [],[],[]
    max_cases = max(len(p.cases) for p in paths)
    scale = 190 / (5 * ceil(max_cases/5))
    coords = [xy(i,len(p.cases)*scale) for i,p in enumerate(paths)]
    profile = ' '.join(coords)
    pos = [(50,5.7),(90,32.4),(90,67.6),(50,94.3),(10,67.6),(10,32.4)]
    for i,row in enumerate(paths):
        value,unit,project = proofs[row.key]
        selected = ' selected' if i==2 else ''
        n = len(row.cases)
        lx,ly = pos[i]
        labels.append(f"""<a class="axis{selected}" style="left:{lx}%;top:{ly}%" href="#skill-{row.key}" aria-haspopup="dialog"
            data-i="{i}" data-label="{project}" data-proof="{examples[row.key]}" data-count="{n}" data-result="{value}" data-unit="{unit}"
            aria-label="{row.title}，{n} 个关联案例，{project}，{unit}{value}">
            <strong>{row.title}</strong><small>{n} <span>个案例</span></small></a>""")
        # A four-sided hit area connects both edge midpoints with the axis and centre.
        area = ' '.join([xy(i,0),xy(i-.5,176),xy(i,214),xy(i+.5,176)])
        spokes.append(f"""<g class="spoke{selected}" data-beam="{i}">
           <path class="ray" d="M300,270 L{xy(i,190)}"/>
           <path class="signal" d="M300,270 L{coords[i]}" pathLength="1"/>
           <g transform="translate({coords[i]})"><circle class="halo" r="14"/><circle class="pin" r="6.2"/><circle class="dot" r="2.8"/></g>
           <polygon class="slice" points="{area}"/></g>""")
        for j in range(21):
            width = 10 if j==0 else 6 if j%5==0 else 3
            ticks.append(f'M{xy(i+j/21,204)}L{xy(i+j/21,204+width)}')
    mesh = ''.join(f'<polygon points="{hexagon(scale*level)}"/>' for level in range(2,round(190/scale)+1,2))
    v,u,_ = proofs[paths[2].key]
    return f"""<div id="skill-map" class="optics radar" data-scale="{scale}">
        <canvas class="trace-view" aria-hidden="true"></canvas>
        <svg viewBox="0 0 600 540" class="optical-chart" aria-hidden="true">
          <path d="{''.join(ticks)}" class="calibration"/>
          <g class="chart-grid">{mesh}</g>
          <polygon class="rim" points="{profile}"/>
          {''.join(spokes)}
          <ellipse class="radar-core" cx="300" cy="270" rx="77" ry="50"/>
        </svg>
        <div class="focus-proof" aria-hidden="true"><b>{v}</b><span>{u}</span></div>
        <div class="layers radar-labels">{''.join(labels)}</div>
        </div>"""

def index():
    plates=''
    for i,row in enumerate(sectors):
        plates+=f"""<a class="jacket facet{' selected' if i==2 else ''}" data-i="{i}" href="#field-{row.key}" aria-haspopup="dialog"
             style="--i:{i}" data-label="{row.context}" data-proof="{row.cases[0]}" data-count="{len(row.cases)}">
             <span class="legend"><strong>{row.title}</strong><small>{len(row.cases)} 个案例</small></span></a>"""
    return f"""<div class="cabinet" id="skills">
      <div class="capline"><div class="mode"><a href="#skills" aria-controls="skill-map" aria-current="true"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 1 18 5.5V14.5L10 19 2 14.5V5.5Z M10 5 14 7.5V12.5L10 15 6 12.5V7.5Z"/></svg>通用能力</a><a href="#industries" aria-controls="field-map"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M1 6 10 1 19 6 10 11Z M1 10 10 15 19 10 M1 14 10 19 19 14"/></svg>业务能力</a></div><span id="mode-note">轴长代表关联案例数</span></div>
      {radar()}
      <div id="field-map" class="optics rack" hidden><canvas class="trace-view" aria-hidden="true"></canvas><div class="layers">{plates}</div></div>
      <div class="optics-line"><b>03 / 06</b><span>{proofs[paths[2].key][2]}</span><small>{len(paths[2].cases)} 个案例</small></div>
      <div class="dial"><label><span>滑动预览</span>
        <input type="range" min="0" max="5" step="1" value="2" aria-label="切换能力或业务案例" aria-valuetext="AI 落地"/></label>
        <a href="./resume/#cv-benchmark"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 5q4-2 8 1 4-3 8-1v12q-4-1-8 1-4-2-8-1zM11 6v12"/></svg>读对应案例</a>
      </div>
      </div>"""



def sheet(r,i):
    charts=''.join(f'<button type="button" aria-pressed="{str(j==0).lower()}" data-chart="{j}">{row[0]}</button>' for j,row in enumerate(r.comparison))
    stats=''.join(f"""<div class="vs"{' hidden' if j else ''}><div><small>{a}</small><b>{x}</b></div><div><small>{b}</small><b>{y}</b></div><p>{caption}</p></div>"""
                  for j,(_,a,b,x,y,caption) in enumerate(r.comparison))
    steps=''.join(f'<a href="./resume/#cv-{key}"><b>{name} </b><span>{text}</span></a>' for key,name,text in r.history)
    others=''.join(f'<a href="./resume/#cv-{key}">{label}</a>' for key,label in r.links)
    return f"""<article class="spread tint-{i}" id="skill-{r.key}" data-skill="{r.key}" hidden>
      <div class="spread-title"><span>0{i+1}</span><h2>{r.title}</h2><canvas width="250" height="250" data-pieces="{r.key}" aria-hidden="true"></canvas></div>
      <div class="spread-body">
      <div class="judgment"><small>{r.context}</small><h3>{r.question}</h3><p>{r.decision}</p>
      <div class="card-comparison"><div class="switch-data" role="group" aria-label="选择对照项">{charts}</div>
      <div aria-live="polite">{stats}</div></div>
      <p>{r.take}</p><div class="read-work"><a href="./resume/#cv-{r.case}">完整案例与数据</a><a href="./{r.work[0]}">{r.work[1]}</a></div></div>
      <div class="origins"><h3>这项能力是怎么练出来的</h3><div class="through">{steps}</div>
      <div class="related">{others}</div></div>
      </div></article>"""

def sector_sheet(s,i,work):
    entries=''
    for key in s.cases:
        r=results[key]
        entries+=f'<a href="./resume/#cv-{key}"><div><b>{work[key].field}</b><small>{r.metric}</small></div><strong>{r.value}</strong></a>'
    cta=f'./{s.work[0]}' if not s.work[0].startswith('#') else s.work[0]
    return f"""<article class="spread tint-{i}" id="field-{s.key}" data-field="{s.key}" hidden>
      <div class="spread-title"><span>0{i+1}</span><h2>{s.title}</h2>{motif(paths[i].key)}</div>
      <div class="spread-body sector-body">
      <div class="judgment"><small>{s.context}</small><h3>{s.question}</h3><p>{s.text}</p>
        <div class="read-work"><a href="{cta}">{s.work[1]}</a></div>
      </div><div class="sector-list"><h3>项目与成果</h3>{entries}</div>
      </div></article>"""

def reader(work):
    lookup={c.id:c for items in work.values() for c in items}
    assert set(lookup)==set.union(*(p.cases for p in paths))==set.union(*(set(s.cases) for s in sectors))
    assert len(lookup)==sum(len(s.cases) for s in sectors)
    quick=''.join(f'<a href="#skill-{r.key}">{label}</a>' for r,label in zip(paths,['洞察','决策','AI 落地','交付','协作','复盘']))
    industries=''.join(f'<a href="#field-{s.key}">{s.short}</a>' for s in sectors)
    return f"""<dialog class="folio" id="folio" aria-label="能力与作品">
       <div class="folio-tools"><div class="quick-pick" aria-label="切换通用能力">{quick}</div><div class="quick-pick" aria-label="切换业务领域" hidden>{industries}</div><button class="share-skill">复制链接</button>
       <button aria-label="关闭详情" class="leave" autofocus>×</button></div>
       {''.join(sheet(r,i) for i,r in enumerate(paths))}
       {''.join(sector_sheet(s,i,lookup) for i,s in enumerate(sectors))}
       </dialog>"""
