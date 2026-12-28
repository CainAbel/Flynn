"""Small in-context comparisons. Derive each value from its archive table."""
from html import escape
from results import comparisons

# In each view both rows answer one question, with the same metric.
lenses = {
    'agent': ('benchmark', (2,3), ('强化转接','调整版'), '看转接命中',
        ('商品问答通过率','应转人工命中率'),
        ('同一批离线用例。放宽接管限制后，普通商品问题能直接回答了。',
         '该转给店员的情况，调整版反而漏掉更多。只看商品题会高估效果。')),
    'automation': ('instagram', (0,2), ('9 月','11 月'), '看次周复用',
        ('授权后建规则','原规则次周运行'),
        ('两批新客中，只看首周已关联 Instagram 的账号。',
         '改看首周已激活账号。原规则次周再次成功运行，商家不必重新登录。')),
    'team': ('agency',(0,1),('跑通过','两周都跑通'), '只看外部项目',
        ('全部接收账号','双方均为外部'),
        ('按送达账号去重，观察满两周。含代建和测试账号。',
         '负责人和接收账号都来自外部，样本集中在少数项目。不能外推机构付费率。')),
    'billing': ('credits',(2,1),('迁移前','迁移后'), '只看首次续扣',
        ('月付整体续扣','月付首次续扣'),
        ('同一渠道，迁移前后各 31 天。后一期已续过费的订阅占比更高。',
         '把老订阅的后续扣款剔除，差距缩至约 2 个百分点。尚不能把改善归给积分制。'))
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
