"""Small in-context comparisons. Derive each value from its archive table."""
from html import escape
from results import comparisons

# In each view both rows answer one question, with the same metric.
lenses = {
    'agent': ('benchmark', (2,3), ('强化转接','调整版'), '看转接命中',
        ('商品问答通过率','应转人工命中率'),
        ('对比强化转接版，调整版多答对了商品题，也漏掉了更多该转人工的请求。',
         '与强化转接版相比，调整版的转接命中率低约 11 个百分点。我会优先复查退款和投诉。')),
    'automation': ('instagram', (0,2), ('9 月','11 月'), '看次周复用',
        ('授权后建规则','原规则次周运行'),
        ('只看首周已关联 Instagram 的新客。首订率未同步改善。',
         '首周已激活账号中，原规则在第二周再次成功执行的比例。')),
    'team': ('agency',(0,1),('跑通过','两周都跑通'), '核对私信发送',
        ('规则执行成功','有发送记录'),
        ('送达满两周的接收账号，含代建和测试。自动执行无法证明机构付费。',
         '同一批接收账号，再查每次开场私信的发送记录。无法据此判断顾客是否已读。')),
    'billing': ('credits',(1,2),('迁移前','迁移后'), '含后续周期',
        ('月付首次续扣','月付整体续扣'),
        ('同一渠道月付订阅首次到期，迁移前后各 31 天。同期新客首订基本持平。',
         '包含已续过费的订阅。后一期老订阅占比更高，不能把升幅全归给计费改造。'))
}

def render(slug):
    if slug not in lenses:
        return ''
    source, indices, labels, control, names, notes = lenses[slug]
    _, rows = comparisons[source]
    def values(n):
        return [int(cell.split()[-1].strip('%')) for cell in rows[indices[n]][1:]]
    initial, alternate = values(0), values(1)
    lines = ''
    for name, a, b in zip(labels,initial,alternate):
        lines += f"""<div class="trace-line"><em>{name}</em><i aria-hidden="true" style="--percent:{a}%"></i>
            <strong data-a="{a}" data-b="{b}">约 {a}%</strong></div>"""
    return f"""<div class="trace" role="group" aria-label="对照数据">
      <div class="trace-head"><strong data-a="{names[0]}" data-b="{names[1]}">{names[0]}</strong>
      <button type="button" role="switch" aria-checked="false" disabled><i aria-hidden="true"></i>{control}</button></div>
      <div class="trace-lines">{lines}</div>
      <small role="status" data-a="{escape(notes[0])}" data-b="{escape(notes[1])}">{escape(notes[0])}</small>
    </div>"""
