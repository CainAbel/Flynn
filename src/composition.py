"""The six leaves of the mark represent the six transferable skills."""
from html import escape
import abilities

topics = [
    '试聊之后的第一位顾客', '订阅与积分的取舍', '报价和转人工的边界',
    '从原型到 Team 上线', '两地工会系统移交', '激活后的四周'
]
colors = ('#a7e4fc','#8eafff','#bfaaef','#ffb887','#ffe1b4','#b1c7ef')

def figure():
    nodes = ''
    for i, p in enumerate(abilities.paths):
        nodes+=f"""<a class="part part-{i}" data-part="{p.key}" href="#skill-{p.key}" aria-haspopup="dialog"
          style="--tint:{colors[i]}" aria-label="{p.title}，{topics[i]}">
          <span><b>0{i+1}</b>{p.title}</span><small>{topics[i]}</small></a>"""
    return f"""<div class="composition" role="group" aria-label="我的六项能力，选择任一部分查看项目">
      <div class="sculpture"><span class="pull-hint" aria-hidden="true"><i></i>横向拖动<i></i></span>
        <img class="still" src="./mark.svg" alt="" width="320" height="320"/>
        <canvas id="kinetic" aria-hidden="true"></canvas>
        <div id="pieces">{nodes}</div>
        <button hidden id="unfold" type="button" aria-controls="pieces" aria-expanded="false" aria-label="拆开六项能力">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true">
          <path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg><span>拆开</span>
        </button>
        <button class="still-life" hidden type="button" aria-label="暂停动效" aria-pressed="false"><i></i></button>
      </div>
    </div>"""

def facets(story):
    keys={item[0] for item in story.cases}
    found=[]
    for i,skill in enumerate(abilities.paths):
        # Use only actual overlapping case ids. The link leads to a matching artifact.
        options=[(cid,name) for cid,name in story.cases if cid in skill.cases]
        if not options: continue
        cid,name=next(((cid,n) for cid,n in options if cid==skill.case), options[0])
        found.append((i,skill,cid,name))
    assert found,story.slug
    return found

def icon(found):
    keys=' '.join(p.key for i,p,cid,name in found)
    return f'<canvas class="case-mark" aria-hidden="true" width="136" height="136" data-pieces="{keys}"></canvas>'


# Each pairing points to evidence shared by the project and the capability.
notes = {
 'agent': {
    'insight':'5 月抽样中，只有约 7% 的新账号留下过 AI 接待真实顾客的记录。我把商家试聊和顾客询价分开统计。',
    'business':'同样是问价，已确认的商品资料可以引用。缺规格时先补问，把无法核实的库存承诺交给店员。',
    'ai':'如果只看客服总分，会遗漏投诉无人接管的风险。我单独看商品问答和应转人工命中两个指标。'},
 'inbox':{
    'business':'顾客要求人工时需要一句交接提示。店员已在渠道里发言时再补一句，反而打断了对话。',
    'ai':'店员主动发言后，AI 仍能帮忙拟稿。把发送权交回销售，销售就能决定下一句是否发出。'},
 'automation':{
    'insight':'每天筛出的账号里约一成符合目标。粉丝过万只是第一步，我还要确认对方是否在接收询价或预约。',
    'growth':'11 月首周激活账号中，约 35% 连续四周跑通原规则，约 17% 在第 2 至 4 周又跑通新规则。两组有重叠。'},
 'team':{
    'insight':'同一场露营推广，亲子号先问家庭人数，户外号先问使用场景。两边共用一份价目表，开场白却要分开。',
    'build':'我复用已有的渠道授权和消息服务，把开发集中在项目邀请、配置分发和交付报告上。',
    'collab':'机构提供活动模板，达人核对绑定的帖子和话术，品牌通过只读报告查看表现。三方不必共用操作权限。',
    'growth':'同一人可能代管多个账号。我能验证接收账号持续运行，还需要项目订单和实际操作人来核对采购与协作。'},
 'billing':{
    'business':'用完额度却没看付费页的账号，人均消耗比看过的高约四成。我会先核对额度花在哪个任务上，再判断是不是价格太高。',
    'growth':'整体续扣上升，但首次续扣只相差约 2 个百分点。老订阅占比变化，会影响对新计费方案的判断。'},
 'aiugc':{
    'ai':'同一段口播换语言时，运营可以复用角色素材和音色，再核对每一版的脚本与成片。',
    'build':'我把数字人素材、生成任务和发布看板连起来。要验证节省了多少时间，还需要同类任务的工时记录。'},
 'gov':{
    'business':'会员属于哪个组织、谁能看、谁能批是三个问题。我把组织归属与审批角色分别配置。',
    'ai':'先检索适用的审查依据，再让模型对照政策原文指出疑点。业务人员可以逐项核对。',
    'build':'我独立负责全域数字法治监督应用，从基层试用和线索反馈跟到全省培训、项目初验。',
    'collab':'我带业务处室和项目经理沿一笔申请核对权限，把各岗位的操作差异写进交付教程。'}
}

def crosslinks(slug,found):
    assert notes[slug].keys()=={p.key for i,p,cid,name in found}
    tabs=readings=''
    for j,(i,p,cid,name) in enumerate(found):
        key=p.key
        tabs+=f'<button type="button" data-facet="{key}" aria-pressed="{str(not j).lower()}" style="--tint:{colors[i]}"><b>0{i+1}</b>{p.title}</button>'
        readings+=f'<div data-reading="{key}"{"" if not j else " hidden"}>{escape(notes[slug][key])} <a href="./resume/#cv-{cid}">{escape(name)}</a></div>'
    return f'<div class="formed-by"><div role="group" aria-label="项目中的能力与判断">{tabs}</div><div class="facet-copy" aria-live="polite">{readings}</div></div>'
