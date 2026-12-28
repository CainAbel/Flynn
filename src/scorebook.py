"""The same rounded comparisons power the archive and the interactive product review."""
from results import comparisons

panels = [
    ('metrics','首次使用','instagram',[0,1], '商家卡在授权，还是第一条规则？',
     '我暂缓通用流程编辑器，先让商家只填关键词、开场私信和跟进按钮。验收时我把关联、建规则和首次执行串到同一条渠道上。',
     '变化最明显的是授权后建规则。首周激活率同期提高约 14 个百分点，获客来源也有变化，新客首次实付没有同步改善。',
     '2026 年外部注册组。第一行只看首周关联 Instagram 的账号，第二行看全部新注册账号，要求七个自然日内成功运行。'),
    ('metrics-repeat','次周复用','instagram',[2], '第一周跑通，第二周还在用吗？',
     '我只追踪首周已激活的账号，按规则核对第二周的执行记录。否则商家另建一条规则，也会让原来的规则看起来还在工作。',
     '11 月注册组中，近六成已激活账号次周仍跑通原规则。没再执行的账号还要排查帖子有没有新评论、规则是否停用。',
     '2026 年外部注册组。按已激活账号去重，衡量规则持续运行。商家是否回来操作需要另查。'),
    ('metrics-paid','首次付费','credits',[0], '用完试用额度，就有理由付费吗？',
     '5 月一周里，数十个用完额度的新账号中约七成没看过付费页，人均消耗反而比看过的人高约 43%。导入消息也会扣量。我建议先让商家完成一次真实接待，再判断他是否愿意付费。',
     '8 月分批迁移约 5 万个历史账号。两组新客首订基本持平。我会在付费前展示实际接待的有效询价，再跟踪实付和退款。',
     '2026 年 7 月与 9 月外部新注册账号，观察注册后两周内的首次订阅实付。排除分批迁移的 8 月。'),
    ('metrics-renew','续费','credits',[2,1], '整体续扣上升，首月体验改善了吗？',
     '后一期到期样本里，已经续过费的订阅占比更高。我把同一订阅的首次到期单独拿出来，检查新付费商家有没有更愿意留下。',
     '限定第一次续扣后，两期只差约 2 个百分点。我无法把整体变化归给积分制。外部账号的雷亚尔订阅净收款约增 9%，美元约降 50%，扩大到全部生产订单后雷亚尔也约降 3%。',
     '月付续扣比较同一渠道迁移前后各 31 天的到期订阅。净收款另比 2026 年 7 月和 9 月，扣退款、剔除加量包。')
]

def render():
    buttons, readings = [], []
    for n,(key,name,source,selection,title,decision,readout,scope) in enumerate(panels):
        buttons.append(f'<button type="button" data-slice="{key}" aria-pressed="{str(n==0).lower()}" aria-controls="read-{key}">{name}</button>')
        columns, rows = comparisons[source]
        if key == 'metrics-paid':
            columns = ('','7 月','9 月')
        pairs = ''
        for idx in selection:
            metric, *values = rows[idx]
            marks = ''
            for label,value in zip(columns[1:], values):
                width=float(value.removeprefix('约 ').rstrip('%')) if '%' in value else None
                # Do not impute a number for “不足一成”.
                bar=f'<i style="--share:{width}%"></i>' if width is not None else '<i class="bound"></i>'
                marks+=f'<div><span>{label}</span>{bar}<b>{value}</b></div>'
            pairs+=f'<div class="pair"><strong>{metric}</strong>{marks}</div>'
        more = '查看商业化与支付复盘' if source=='credits' else '查看激活与跟进数据'
        readings.append(f"""<div class="reading" id="read-{key}" {'' if n==0 else 'hidden'}>
        <div><h3>{title}</h3><p>{decision}</p><p class="verdict">{readout}</p>
        <a href="../resume/#cv-{source}">{more}</a></div>
        <div class="paired">{pairs}<small>{scope}</small></div></div>""")
    return f"""<section id="metrics" aria-label="Dealism 数据复盘">
        <div class="book-tabs"><h2>Dealism 数据复盘</h2><div role="group" aria-label="按阶段看结果">{''.join(buttons)}</div></div>
        <div aria-live="polite">{''.join(readings)}</div></section>"""
