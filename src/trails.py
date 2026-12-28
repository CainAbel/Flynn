"""Three small, shareable reading lists. The extended copy stays in career.work."""
from html import escape
from abilities import motif
import career
import navigation

# The short answers below explain what changed and what the observations can support.
routes = {
 'ai': ('AI 产品','AI 销售、激活与商业化','ai',
   '我在有赞 ZanAI 设计企微与内部销售的自动接待，后来在交易哲学负责 Dealism 海外销售 Agent、自动化与商业化。三个项目分别看 AI 能不能答对、商家能不能用上，以及是否愿意付费。',
   [
     ('benchmark','顾客问价时，AI 该不该交给店员？',
      '我把约 200 条多轮用例按任务重测，推动改成有依据就回答、缺条件先追问。商品题恢复了，但退款和投诉的漏转风险仍需单查。',
      '客服离线通过率','约 60% 至 78%','同一批题，原版与调整版','../?compare=agent#work-agent','比较误转与漏转'),
     ('instagram','为什么先做评论模板？',
      '商家只想接住帖子下的询价。我先交付关键词、开场私信和跟进按钮，再追踪同一条规则。首周激活账号中，连续四周都跑通的比例从约 19% 到 35%，新客实付未同步改善。',
      '首周激活率','约增 14 个百分点','9 月与 11 月外部新注册账号','../product/#module-automation','模拟顾客重复留言'),
     ('credits','用完额度，为什么还没付费？',
      '导入消息也会消耗额度。我测算不同任务的成本，设计明细和旧权益迁移，最终方案保留订阅周期，按任务扣积分。整体续扣上升，只看首次续扣时差距很小。',
      '两周新客首订','均约 0.5%','迁移前后，7 月与 9 月注册组','../product/#metrics-net','按币种复核净收款')
   ]),
 'indie': ('独立开发','把一个原型交到客户手里','build',
   '我在交易哲学独立完成 Dealism Team 的设计、前后端开发和推广演示。交付后继续追踪机构和达人的实际使用。这里也能试用我正在做的个人项目 minip。',
   [
     ('agency','怎样让一位运营管理多个达人？',
      '我复用主产品的渠道授权和消息服务，为营销机构做了批量分发。每个达人拿到可修改的副本，确认帖子和话术再启用，避免把一个品牌的配置发错账号。',
      '同一规则跨周运行','约 56%','送达且满两周的接收账号，含代建和测试','../build/#walkthrough','试着交付一场活动'),
     ('attribution','品牌要知道哪篇帖子带来访问，怎样算？',
      '我修正了访问来源重复计数，把链接点击和进入站点分开，按帖子给品牌看只读报告。项目内有活跃账号，仍需另查机构订单和不同成员的实际操作。',
      '交付物','按帖只读报告','点击、访问与机构付费分别判断','../#file-team','比较两篇帖子的表现'),
     ('minip','不同栏目用同一份素材，怎样减少返工？',
      '我把选题确认留在写稿前面，再把修改范围缩小到单个镜头。可以选一种开场，改掉其中一镜，观察其他镜头是否保留。',
      '个人项目','开发中','交互原型，尚无正式用户数据','../#minip','试改《夜班邮局》')
   ]),
 'creator': ('内容创作','从选题到成片，再回看观众反应','growth',
   '我运营自己的 B 站、小红书与视频号，也为 MakMok 提供 Code to Video 样片和工作流。这里把个人账号表现与为团队交付的作品分开呈现。',
   [
     ('bilibili','怎样让观众跟上一次历史推演？',
      '我在「日常解剖室」先确定变化的前提，再用时间线组织事件，让地图、字幕与旁白同步。回看时区分选题带来的点击与叙事本身的效果。',
      '个人 B 站单条作品','播放超 6 万','《假如 1945 年日本拒绝投降》','../#channel-bili','看账号和代表作'),
     ('makmok','换一种语言，哪些镜头要重新对齐？',
      '我将动作和镜头拆到时间点，换配音后重新对齐字幕、手部动作与台词停顿。在《那把钥匙》里，能直接跳到箱锁特写，看悬念是怎样建立的。',
      'MakMok 样片','11 支','5 种画风，3 种语言，仅负责样片及工作流','../video/#film-key','看原片与镜头拆解'),
     ('social','一条内容没跑出来，先改封面还是开头？',
      '我在小红书把曝光、点击和观看分开看。点进来的观众如果没及时看到封面承诺的内容，我会先调整开场，再用相近选题复测。',
      '个人小红书封面点击率','约 14%','30 天曝光超 70 万，观看约 10 万','../#channel-red','看个人账号数据')
   ])
}

def links(base='../', skip=None):
    return '<nav class="trails" aria-label="按方向浏览"><b>精选案例</b>'+''.join(
        f'<a href="{base}{slug}/">{d[0]}</a>' for slug,d in routes.items() if slug!=skip)+'</nav>'

def render(slug,host):
    title,heading,intro_art,intro,entries=routes[slug]
    lookup={c.id:c for cases in career.work.values() for c in cases}
    page=host+slug+'/'
    og=host+('media/reel.jpg' if slug=='creator' else 'media/flynn.jpg')
    cards=''
    for i,(k,question,choice,label,value,condition,demo,action) in enumerate(entries):
        c=lookup[k]
        r=career.results[k]
        cards+=f"""<article id="cv-{k}" class="trail-case">
          <details><summary><span class="case-tag"><em>0{i+1}</em>{escape(c.field)}</span>
          <strong>{question}</strong><span class="trail-result"><b>{value}</b>{label}</span>
          <small>{condition}</small></summary>
          <div class="trail-answer"><p>{choice}</p>
            <div class="trail-example"><b>{escape(c.kind)}</b><p>{escape(c.example)}</p></div>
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
      <div class="plate" aria-hidden="true">{motif(intro_art)}</div>
      <div class="trail-kicker">Flynn 左逸飞　/　{title}</div>
      <h1>{heading}</h1><p>{intro}</p>
      <div class="trail-links"><button type="button" class="copy-route">复制本组链接</button><a href="../resume/">全部经历与作品</a></div>
    </div><div class="trail-stories">{cards}<div class="trail-end">{links(skip=slug)}<a href="../">回到个人主页</a></div></div></main>
    </body></html>"""
