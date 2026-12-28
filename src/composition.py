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
topics_by_case = {
 'agent':{'insight':'试聊设计','business':'报价边界','ai':'评测标准'},
 'inbox':{'business':'跨端交接','ai':'漏回排查'},
 'automation':{'insight':'推广获客','growth':'四周留存'},
 'team':{'insight':'话术副本','build':'开发范围','collab':'授权流程','growth':'报告归因'},
 'billing':{'business':'扣费核验','growth':'续费复盘'},
 'aiugc':{'ai':'音画核对','build':'开发交付'},
 'gov':{'business':'工会权限','ai':'审查依据','build':'法治监督','collab':'交付培训'}
}
notes = {
 'agent': {
    'insight':'店主看到“学会了”就离开，没验证能否接待。我让他问一次真实价格，答错时就地补资料，重问后再选择继续测试或连接渠道。',
    'business':'例如顾客要租帐篷，先问人数和日期，再查本店价表。品牌活动价未必适用，库存也要店员确认。我把单条错价留在试聊里修改，把多处资料冲突集中到设置页。',
    'ai':'每条用例都写明已知信息、必须动作、禁止行为和最终状态。强化转接版常把能答的商品题交给人，调整版则漏掉更多该转人工的对话。我会把投诉和退款单列复查。'},
 'inbox':{
    'business':'手机上，销售先看到哪些顾客正等人接手。PC 上，联系人和对话状态放在一起，方便核对之前的承诺，再决定是否发送 Copilot 拟好的回复。',
    'ai':'排查“AI 没回”时，我先看来信是否进了系统、销售是否已接手。若 Autopilot 仍开启，再分开查生成、提交和渠道回执，防止把渠道故障当成模型没回答。'},
 'automation':{
    'insight':'我搭建每日筛客流程，从数千个去重账号中筛选粉丝过万、有询价或预约需求的商家，约一成入选。经飞书查重后按语种发信。另在自动接待中，我开发了失败日报和有条件的批量重试。',
    'growth':'首周已激活账号中，连续四周跑通原规则的比例从 9 月约 19% 升到 11 月约 35%。11 月组约 17% 在第 2 至 4 周又跑通了新规则。两组有重叠。'},
 'team':{
    'insight':'同一场露营推广，亲子号先问家庭人数，户外号先问出行场景。价目表可以共用，开场白却要各自修改。我让新副本默认停用，核对后再上线。',
    'build':'我用 Codex 和 Claude 辅助开发项目邀请、批量分发和按帖报告，独立完成前后端和维护。从验证机构需求、做原型，到给客户演示和编写多语言指南，都由我负责。',
    'collab':'加入项目的达人可能还没授权渠道。我把注册和授权拆成两步，允许复用邀请链接。达人保留账号控制权，品牌拿到可撤销的只读报告。',
    'growth':'多篇帖子共用跟踪参数，一次到站就可能被重复认领。我在配置时拦截重复参数，汇总时按跟踪参数去重，把商品链接点击和实际到站分开，并显示各来源的同步时间。'},
 'billing':{
    'business':'我逐条比对记账金额和操作前后的余额。9 至 11 月，数千条外部账号流水中，知识上传等五类配置动作的扣分均为零，余额保持不变。',
    'growth':'两期月付样本中，已有续费记录的订阅占比从约一成升到约三成，整体续扣会受影响。下一步我会测试在付费页同时展示有效咨询和余额，跟踪首订、退款和首次续费。'},
 'aiugc':{
    'ai':'同一条口播换语言，先复用角色和音色，再按脚本预览各版成片。语速变化时，运营能回查对应音轨和剪辑模板。',
    'build':'我在 AIUGC 合入了数十项前端代码变更，覆盖素材管理、音色复用、批量上传、剪辑模板和看板。评估制作耗时还需要同类任务的工时记录。'},
 'gov':{
    'business':'在浙江工会项目里，会员属于哪个组织、谁能看、谁能批是三个问题。我把组织归属与审批角色分别配置。',
    'ai':'我把审查分成检索和判断。先筛出适用的法规依据，再让模型对照政策原文标出疑点，业务人员逐条复核。',
    'build':'我独立负责全域数字法治监督应用，跟进基层试用和线索反馈，把实际操作中的问题带到全省培训与项目验收。',
    'collab':'交付时，我带业务处室和项目经理沿一笔申请核对权限，把各岗位的操作差异写进教程。'}
}

def crosslinks(slug,found):
    assert topics_by_case[slug].keys()==notes[slug].keys()=={p.key for i,p,cid,name in found}
    tabs=readings=''
    for i,p,cid,name in found:
        key=p.key
        tabs+=f'<button type="button" data-facet="{key}" title="{p.title}" aria-label="{topics_by_case[slug][key]}，{p.title}" aria-pressed="false" style="--tint:{colors[i]}"><b>0{i+1}</b>{topics_by_case[slug][key]}</button>'
        readings+=f'<div data-reading="{key}" hidden>{escape(notes[slug][key])} <a href="./resume/#cv-{cid}">{escape(name)}</a></div>'
    return f'<div class="formed-by"><div role="group" aria-label="项目中的能力与判断">{tabs}</div><div class="facet-copy" aria-live="polite">{readings}</div></div>'
