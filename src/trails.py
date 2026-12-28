"""Short, shareable reading lists. The extended copy stays in career.work."""
from html import escape
from abilities import motif
import career
import navigation

# The short answers below explain what changed and what the observations can support.
routes = {
 'journey': ('过往经历','做销售 AI 之前，我怎样做产品','insight',
   '从彩铃订购到省级审查，五份工作教我分辨几件事。用户点了购买，钱收到了吗？模型答对了，业务人员能复核吗？这些问题也影响了我在 Dealism 的取舍。',
   [
     ('review-ai','一份政策里，哪些疑点值得交给人复核？',
      '做销售 Agent 时，我也按任务验收。客服总体表现变好，仍需把涉及退款和投诉的用例单独拿出来查，避免漏掉该转人工的对话。',
      '审查精准率','约 70%','限一期达标的十余项，约占重点模块的一半','../product/?baseline=handoff#tradeoff','看销售 Agent 如何验收'),
     ('permissions','同一个会员，为什么换个处室就要重新判断权限？',
      '在 Dealism Team，我把下发模板、启用规则和查看报告分给不同角色。机构能提供统一话术，达人仍要核对自己的帖子，品牌只读结果。',
      '浙里办与浙政钉','双端发布维护','另参与浙江省和鄂州市两套工会系统的交付与移交','../gov/#membership','试四种会员归属情况'),
     ('schools','课已经卖出去了，教务真的用起来了吗？',
      '同样地，商家接好 Instagram 只是起点。我沿着同一渠道查到首条规则成功执行，再检查接下来三周有没有新增并跑通其他规则。',
      '美育机构教务激活率','相对提升约 12%','关注售课后的首次履约，后续按模块查留存','../product/#metrics-repeat','看激活后的四周'),
     ('merchant','商家注册后没有启用，先查投放还是产品？',
      'Dealism 也遇到过相反的变化。对比 9 月和 11 月，新注册量减少约四分之一，激活账号却约翻倍。变化集中在授权后建规则，渠道构成的影响仍需分开看。',
      '任内新增激活商家用户','超 15 万','新注册用户激活率相对提高约三分之一，多个渠道和产品调整同期发生','../product/#metrics','拆开看授权与首次成功'),
     ('ring','用户愿意订购，是因为选得准，还是路径更短？',
      '到 Dealism，我把消耗额度、打开付费页、真实扣款和首次续费拆开看。导入消息也会消耗积分，额度用完本身不足以说明用户愿意付费。',
      '彩铃订购率','相对提升约 25%','推荐规则还节省了约一至两人的运营工作量','../product/#metrics-paid','看积分改造后的实付')
   ]),
 'ai': ('AI 产品','AI 销售、激活与商业化','ai',
   '我在有赞 ZanAI 设计企微与内部销售的自动接待，后来在交易哲学负责 Dealism 海外销售 Agent、自动化与商业化。三个项目分别看 AI 能不能答对、商家能不能用上，以及是否愿意付费。',
   [
     ('benchmark','顾客问价时，AI 该不该交给店员？',
      '我把约 200 条多轮用例按任务重测，推动改成有依据就回答、缺条件先追问。商品题恢复了，但退款和投诉的漏转风险仍需单查。',
      '客服离线通过率','约 60% 至 78%','同一批题，原版与调整版','../product/#tradeoff','比较三个版本的得失'),
     ('instagram','为什么先做评论模板？',
      '商家只想接住帖子下的询价。我先交付关键词、开场私信和跟进按钮，再追踪同一条规则。首周激活账号中，连续四周都跑通的比例从约 19% 到 35%，新客实付未同步改善。',
      '首周激活率','约增 14 个百分点','9 月与 11 月外部新注册账号','../product/#module-automation','模拟顾客重复留言'),
     ('credits','怎样让商家看懂哪一步扣了积分？',
      '我把配置操作和面向顾客的回复分开计量，改写回复扣分公式并验证上下限。商家能按任务查看消耗，既有订阅保留周期，历史余额分批迁移。',
      '历史余额迁移',career.results['credits'].value,'2026 年 8 月，按迁移账号去重','../product/#metrics-net','按币种复核净收款')
   ]),
 'indie': ('独立开发','把一个原型交到客户手里','build',
   '我在交易哲学独立完成 Dealism Team 的设计、前后端开发和推广演示，交付后继续追踪机构和达人的实际使用。工作之外，我正在开发 minip，为 IP 团队做矩阵账号规划、内容生产和代发布协作。',
   [
     ('agency','怎样让一位运营管理多个达人？',
      '我复用主产品的渠道授权和消息服务，为营销机构做了批量分发。每个达人拿到可修改的副本，确认帖子和话术再启用，避免把一个品牌的配置发错账号。',
      '同一规则跨周运行',career.results['agency'].value,'送达且满两周的接收账号，含代建和测试','../build/#walkthrough','试着交付一场活动'),
     ('attribution','品牌要知道哪篇帖子带来访问，怎样算？',
      '我修正了访问来源重复计数，把链接点击和进入站点分开，按帖子给品牌看只读报告。项目内有活跃账号，仍需另查机构订单和不同成员的实际操作。',
      '交付物','按帖只读报告','点击、访问与机构付费分别判断','../product/?step=report#module-team','比较两篇帖子的表现'),
     ('minip','一个 IP 主号，怎样带动多个账号持续出片？',
      '我把产品做成 Plugin + Web 看板。插件根据主号定位和观众提问拆解矩阵账号，为每个方向匹配工作流、制作内容。运营在看板里按号管理素材、签审成品和安排本地排期，代发人员手动发布后核对并登记回执。',
      '本地开发版','minip 0.21','从矩阵分工到制作、签审与代发布协作','../#minip','看矩阵账号怎么分工')
   ]),
 'creator': ('内容创作','从选题到成片，再回看观众反应','growth',
   '我运营自己的 B 站、小红书与视频号，也为 MakMok 提供 Code to Video 样片和工作流。这里把个人账号表现与为团队交付的作品分开呈现。',
   [
     ('bilibili','怎样让观众跟上一次历史推演？',
      '我在「日常解剖室」先确定变化的前提，再用时间线组织事件，让地图、字幕与旁白同步。回看时区分选题带来的点击与叙事本身的效果。',
      '个人 B 站单条作品','播放超 6 万','《假如 1945 年日本拒绝投降》','../#channel-bili','看账号和代表作'),
     ('makmok','换一种语言，哪些镜头要重新对齐？',
      '我将动作和镜头拆到时间点，换配音后重新对齐字幕、手部动作与台词停顿。在《那把钥匙》里，能直接跳到箱锁特写，看悬念是怎样建立的。',
      'MakMok 样片','11 支','5 种画风，3 种语言，仅负责样片及工作流','../video/?shot=24#film-key','直达 00:24 箱锁特写'),
     ('social','一条内容没跑出来，先改封面还是开头？',
      '我在小红书把曝光、点击和观看分开看。点进来的观众如果没及时看到封面承诺的内容，我会先调整开场，再用相近选题复测。',
      '个人小红书封面点击率','约 14%','30 天曝光超 70 万，观看约 10 万','../#channel-red','看个人账号数据')
   ])
}

def links(base='../', skip=None):
    return '<nav class="trails" aria-label="按方向浏览"><b>精选案例</b>'+''.join(
        f'<a href="{base}{slug}/">{d[0]}</a>' for slug,d in routes.items() if slug!=skip and slug!='journey')+'</nav>'

def render(slug,host):
    title,heading,intro_art,intro,entries=routes[slug]
    lookup={c.id:c for cases in career.work.values() for c in cases}
    page=host+slug+'/'
    og=host+('media/reel.jpg' if slug=='creator' else 'media/flynn.jpg')
    earlier=slug=='journey'
    art=motif(intro_art) if not earlier else ''.join(f'<div class="phase" aria-hidden="{str(i!=0).lower()}">{motif(m)}</div>' for i,m in enumerate(('ai','collab','insight','business','growth')))
    pair='' if earlier else '<a href="../journey/">过往五段工作</a>'
    cards=''
    for i,(k,question,choice,label,value,condition,demo,action) in enumerate(entries):
        c=lookup[k]
        r=career.results[k]
        field=escape(c.field)
        then=choice
        subhead=escape(c.kind)
        example=escape(c.example)
        if earlier:
            name=('数字浙江','工福科技','有赞教育','高途微师','科大讯飞')[i]
            field=name+'　'+career.jobs[i+2][1]
            then=escape(c.action)
            subhead='后来，在 Dealism'
            example=choice
        cards+=f"""<article id="cv-{k}" class="trail-case">
          <details><summary><span class="case-tag"><em>0{i+1}</em>{field}</span>
          <strong>{question}</strong><span class="trail-result"><b>{value}</b>{label}</span>
          <small>{condition}</small></summary>
          <div class="trail-answer"><p>{then}</p>
            <div class="trail-example"><b>{subhead}</b><p>{example}</p></div>
            <p>{escape(r.finding)}</p><small>{escape(r.source)}</small>
            <a href="../resume/#cv-{k}">完整经历与复盘</a>
          </div></details>
          <div class="trail-options"><button type="button" aria-expanded="false">看判断与依据</button><a href="{demo}">{action}</a></div>
        </article>"""
    return f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
    <title>Flynn 左逸飞 · {title}精选 | {heading}</title><meta name="description" content="{intro}"/>
    <meta property="og:title" content="Flynn · {heading}"/><meta property="og:description" content="{intro}"/>
    <meta property="og:type" content="website"/><meta property="og:url" content="{page}"/><meta property="og:image" content="{og}"/>
    <meta name="theme-color" content="#0c0d0f"/><meta name="referrer" content="no-referrer"/>
    <link rel="icon" href="../mark.svg"/><link rel="stylesheet" href="../style.css"/><link rel="stylesheet" href="../edition.css"/>
    <link rel="stylesheet" href="../finder.css"/><link rel="stylesheet" href="../navigation.css"/><link rel="stylesheet" href="../trails.css"/>
    <script defer src="../reader.js"></script><script defer src="../trails.js"></script><script defer src="../finder.js"></script>
    <script defer src="../edition.js"></script></head>
    <body class="trail" data-view="{slug}" data-base="../" data-url="{page}" id="home">
    {navigation.header(slug)}
    <main class="wrap"><div class="trail-cover">
      <div class="plate" aria-hidden="true">{art}</div>
      <div class="trail-kicker">Flynn 左逸飞　/　{title}</div>
      <h1>{heading}</h1><p>{intro}</p>
      <div class="trail-links"><button type="button" class="copy-route">复制本组链接</button><a href="../resume/">全部经历与作品</a></div>
    </div><div class="trail-stories">{cards}<div class="trail-end">{links(skip=slug)}{pair}<a href="../">回到个人主页</a></div></div></main>
    </body></html>"""
