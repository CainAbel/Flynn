"""The same rounded comparisons power the archive and the interactive product review."""
from results import comparisons

panels = [
    ('metrics','首次使用','instagram',[0,1], '商家卡在授权，还是第一条规则？',
     '我暂缓通用流程编辑器，先让商家只填关键词、开场私信和跟进按钮。验收时我把关联、建规则和首次执行串到同一条渠道上。',
     '变化最明显的是授权后建规则。首周激活率同期提高约 14 个百分点，获客来源也有变化，新客首次实付没有同步改善。',
     '2026 年外部注册组。第一行只看首周关联 Instagram 的账号，第二行看全部新注册账号，要求七个自然日内成功运行。'),
    ('metrics-repeat','持续运行','instagram',[2,3,4], '一条规则能连续跑四周吗？',
     '我从首周跑通的账号出发，按同一条规则逐周核对。只看第四周会把中间停过的规则也算进去，所以我再查每周都有成功记录的比例。',
     '连续四周都跑通的账号占比，9 月约 19%，10 月约 30%，11 月约 35%。这说明自动化在持续工作。商家是否回来处理询价，还要另看操作和回复记录。',
     '2026 年外部注册组。以首周激活账号为分母，按注册日起每七个自然日划分，按账号去重。'),
    ('metrics-paid','首次付费','credits',[0], '用完试用额度，就有理由付费吗？',
     '5 月一周里，数十个用完额度的新账号中约七成没看过付费页，人均消耗反而比看过的人高约 43%。导入消息也会扣量。我建议先让商家完成一次真实接待，再判断他是否愿意付费。',
     '8 月分批迁移约 5 万个历史账号。两组新客首订基本持平。我会在付费前展示实际接待的有效询价，再跟踪实付和退款。',
     '2026 年 7 月与 9 月外部新注册账号，观察注册后两周内的首次订阅实付。排除分批迁移的 8 月。'),
    ('metrics-renew','续费','credits',[2,1], '整体续扣上升，首月体验改善了吗？',
     '后一期到期样本里，已经续过费的订阅占比更高。我把同一订阅的首次到期单独拿出来，检查新付费商家有没有更愿意留下。',
     '限定第一次续扣后，两期只差约 2 个百分点。两期的订阅结构也有变化，无法从整体续扣的对比中拆出积分制的贡献。',
     '同一渠道迁移前后各 31 天，按月付订阅预期到期日分组。首期只看第一次到期，整体包含老订阅的后续周期。')
]

def receipts():
    # Same currency and cohort conventions as the archive. No FX or total inferred.
    groups=[('巴西雷亚尔','外部账号',9),('巴西雷亚尔','全部生产订单',-3),('美元','外部账号',-50)]
    chart=''
    for currency,scope,change in groups:
        side='gain' if change>0 else 'dip'
        chart+=f"""<div class="net-row"><em>{currency}<small>{scope}</small></em>
            <i aria-hidden="true" class="{side}" style="--delta:{abs(change)}%"></i>
            <b>约 {change:+}%</b></div>"""
    return f"""<div class="reading" id="read-metrics-net" hidden>
      <div><h3>巴西订阅收款增长了吗？</h3>
        <p>我先用相同的月份和币种复核收款。只看外部账号，雷亚尔净收款有增长。把范围扩大到全部生产订单，变化方向就反过来了。</p>
        <p class="verdict">美元订阅净收款同期也在下降。币种和样本都会影响结论，我没有把单一市场的变化记成这轮改造带来的增收。</p>
        <details class="net-plan"><summary>下一步怎样验证付费意愿？</summary>
          <p>我的实验方案是在同一市场和获客渠道内，将已完成首次有效接待的商家随机分组。两组价格、额度和购买入口相同。一组只看余额，另一组还能回看有效询价和预约。</p>
          <p>先比较两周内首次订阅实付率，再看退款、投诉和首次续费。若只有付费页访问增加，就回到结账路径查流失。该实验尚无结果。</p>
        </details>
        <a href="../resume/#cv-credits">查看计费决策和试用样本</a></div>
      <div class="paired"><div class="net-chart"><strong>9 月订阅净收款相对 7 月的变化</strong>
        {chart}
        <div class="net-scale" aria-hidden="true"><span>−50%</span><span>0</span><span>+50%</span></div></div>
        <small>2026 年收款月份，扣除退款，剔除加量包。横轴按各组 7 月净收款计算相对变化。前两行统计范围有重叠，币种之间未折汇。</small></div></div>"""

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
    buttons.append('<button type="button" data-slice="metrics-net" aria-pressed="false" aria-controls="read-metrics-net">净收款</button>')
    readings.append(receipts())
    return f"""<section id="metrics" aria-label="Dealism 数据复盘">
        <div class="book-tabs"><h2>Dealism 数据复盘</h2><div role="group" aria-label="按阶段看结果">{''.join(buttons)}</div></div>
        <div aria-live="polite">{''.join(readings)}</div></section>"""
