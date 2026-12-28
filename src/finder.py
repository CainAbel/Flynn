"""Generate the public, local-only portfolio search index."""
import json


# Questions open the actual comparison or case, with no intermediate results page.
starting_points = (
    ('product/#tradeoff', '产品判断', '看评测', '商品题答对了，为什么还要查转人工？', '销售 Agent · 对照三版离线评测'),
    ('#work-billing', '产品判断', '读决策', '为什么保留订阅周期，改用积分计量？', '商业化 · 从试用额度到首次续费'),
    ('product/#metrics-repeat', '产品判断', '查留存', '首周激活后，多少商家继续用？', 'Automation · 原规则复用与新增规则'),
    ('#work-team', '交付与作品', '看项目', 'Team 版哪些部分由我独立开发？', '机构协作 · 从原型、开发到推广维护'),
    ('#films', '交付与作品', '看短片', '看我为 MakMok 做的样片', 'Code to Video · 11 支样片与工作流'),
    ('resume/', '交付与作品', '读履历', '按工作经历查案例', '从科大讯飞到交易哲学 · 七段经历'),
)


def build(out, career, abilities, films):
    rows = []

    def add(path, kind, title, subtitle, keywords='', preview=''):
        item = dict(path=path, kind=kind, title=title, subtitle=subtitle, keywords=keywords)
        if preview:
            item['preview'] = preview
        rows.append(item)

    for path, title, subtitle, keywords in [
        ('product/', 'AI 产品', 'Dealism 的五项产品决策', '产品经理'),
        ('build/', '独立开发', 'Dealism Team · 从达人接入到品牌复盘', '独立完成 独立负责 前后端 独立交付 独立开发者 一个人 0到1 OPC Agency'),
        ('resume/', '完整履历与作品', '按工作经历浏览项目和结果', '简历 履历 七段经历 工作经验 公司 resume cv'),
        ('video/', '内容创作', '按画风筛选 11 支 MakMok 样片', 'MakMok'),
        ('journey/', '过往五段工作', '政务 AI、数字工会、教育 SaaS、商家增长与订购', '过往经历 过往工作 历史项目 历史经历 行业 职业路径'),
        ('gov/#membership', '浙江数字工会', '按四种组织匹配情况推演入会与转会', '会员 权限 审批 小程序'),
        ('product/#tradeoff', '销售 Agent 三版评测', '对照原版、强化转接版和调整版的表现', '离线评测 误转 漏转 商品问答 人工转接 转人工 产品决策 AI 产品'),
        ('gov/', '政企项目', '从文件审查到省级交付', '政务 数字浙江 工会')
    ]:
        add(path, '专题', title, subtitle, keywords)
    for slug,title,desc in [('ai','AI 产品精选','评测、激活与商业化'),('indie','独立开发精选','独立交付、效果归因和 minip'),('creator','创作精选','个人账号、样片和工作流')]:
        add(slug+'/', '精选', title, desc, '作品精选 阅读路线')
    for slug,title,subtitle in [
        ('answer','多答对了问题，AI 就能接手销售吗？','比较商品问答与应转人工命中'),
        ('renewal','续扣率升到了 58%，积分制就做对了吗？','分开看新老订阅'),
        ('people','一个人管多个账号，算团队协作吗？','从工会审批到 Dealism Team'),
    ]:
        add('writing/#'+slug, '随笔', title, subtitle, '文章 写作 writing')
    home_tags = {
        'films':'样片 作品集 短视频 Code to Video',
        'about':'工具 技能 Codex Claude SQL Figma Blender Remotion FFmpeg',
        'channel-bili':'Bilibili 哔哩哔哩',
        'channel-red':'小红书 个人账号',
        'minip':'在做 在建 一人公司 独立项目 个人项目 本地插件 Plugin Web 看板 IP 主号 官方号 受众 矩阵号 矩阵账号 拆号 新账号 开新号 原号 栏目 观众提问 回访理由 工作流 内容生产 素材管理 代发布协作 排期 下一题 两期复盘 光屿相机 夜拍课堂 户外实测',
    }
    for key, title, subtitle in [
        ('minip', 'minip', '个人项目 · 从 IP 主号到矩阵账号、内容制作与代发布排期'),
        ('channel', '个人账号', 'B 站、小红书与视频号 · 梦梦茶话会'),
        ('channel-bili', '日常解剖室', 'B 站 · 历史推演与内容选题'),
        ('channel-red', '小红看综艺', '小红书 · 观看与封面点击'),
        ('channel-wx', '梦梦茶话会', '微信视频号 · 个人账号'),
        ('films', '短片放映室', 'MakMok · 样片与工作流'),
        ('projects', '代表项目', '产品、开发与政企交付'),
        ('notes', 'Dealism 交互演示', 'Team、销售 Agent 与商业化'),
        ('path', '我的八年', '职业路径 · 从产品增长到政务 AI、AI 销售和独立开发'),
        ('about', '职业经历', '七段任职 · 工作与工具'),
        ('skills', '通用能力', '按能力查看项目'),
        ('industries', '业务能力', '按行业与领域浏览')
    ]:
        add('#'+key, '首页', title, subtitle, home_tags.get(key,''))
    from spotlight import stories
    for s in stories:
        tags = ' '.join((s.role, s.question, s.signal, s.slug, s.decision, s.check, s.evidence))
        add('#work-'+s.slug, '代表项目', s.title, s.choice, tags, s.signal)
    terms = {
        'metrics':'首周激活 新用户 新客 转化漏斗 IG Instagram Automation 自动化',
        'metrics-repeat':'新增规则 再建规则 留存率 次周留存 次周复用 次周运行 复用率 连续四周 第四周 持续运行 IG Instagram Automation 自动化',
        'metrics-paid':'付费率 首订率 首次付费 转化率 付费转化率 商业化 订阅 积分制',
        'metrics-renew':'续费率 续扣率 续订 月付 商业化 首次续费 订阅',
        'metrics-net':'净收入 订阅收入 收入 营收 商业化 退款 美元 巴西雷亚尔 收款 归因'
    }
    readings = {
        'metrics': '首周激活率同期提高约 14 个百分点，获客来源也有变化。',
        'metrics-repeat': '按首周激活账号，区分连续四周运行与新增规则。',
        'metrics-paid': '迁移前后，两组新客两周首订率均约 0.5%。',
        'metrics-renew': '整体续扣上升，首次续扣只相差约 2 个百分点。',
        'metrics-net': '外部账号中，雷亚尔净收款增加，美元净收款下降。',
    }
    for key,title,subtitle in [
        ('metrics','激活','新用户首次跑通 Instagram'),
        ('metrics-repeat','持续运行','比较原规则连续四周运行与新增规则'),
        ('metrics-paid','付费转化','积分迁移前后，新客首次订阅有变化吗？'),
        ('metrics-renew','续费','首次续扣与整体续扣对照'),
        ('metrics-net','订阅净收款','巴西市场增长了吗？按币种和统计范围看净收款')
    ]:
        add('product/#'+key, '数据复盘', title, subtitle, 'Dealism 数据 '+terms[key], readings[key])
    aliases = {
        'payments':'巴西支付 巴西本地支付 海外支付 支付接入 支付渠道 退款 billing Pix dLocal Stripe', 'credits':'积分制 商业化 续费 计费 净收款 收入 首订 转化 billing',
        'instagram':'ins ig 评论转私信 自动化 关键词匹配 跨帖 同帖 去重 按钮 跟进 复用',
        'assistant':'Copilot Pilot SA 定时任务 商家助手', 'outreach':'自动邮件 邮件推广 获客 触达 运营 万粉 筛客', 'evaluation':'老客 老客户 老客跟进 followup 定时任务 评测标准 对话数据分析',
        'bilibili':'B站', 'social':'梦梦茶话会', 'studio':'数字人 看板',
        'minip':'IP 运营 账号定位 矩阵号 内容生产 素材管理 代发布协作 观众原问 回访率 两期复盘 版本排期 发布回执 下一题 新事实 人工签审 合成数据',
        'makmok':'code to video 样片 工作流', 'benchmark':'离线评测集 评测标准 多轮 转人工 人工接管 转接 策略 命中率', 'review-ai':'RAG 法规 政务 AI',
        'agent':'销售代理 销售助手 移动端 跨端 产品设计 试聊',
        'agency':'agency 团队版 达人 规则分发 协作 独立开发 前后端 产品设计 推广',
        'attribution':'UTM GA4 协作 机构付费 机构采购 付费归因 Team付费 团队付费',
        'inbox':'收件箱 人工接管 转人工 会话',
        'merchant':'增长 商家激活',
        'homework':'教育 留存 次周留存',
        'reception':'企微助手 SDR 企业微信',
        'ring':'订购率 推荐策略 AB测试', 'schools':'教育 教务激活 美育',
        'delivery':'浙江工会 鄂州 工会小程序', 'permissions':'浙江工会 审批角色',
    }
    companies = {job[0]:job[2] for job in career.jobs}
    for group, cases in career.work.items():
        for case in cases:
            tags = ' '.join([companies.get(group,''), group, case.id, aliases.get(case.id,''), case.action])
            add('resume/#cv-'+case.id, '案例', case.field, case.title, tags, case.outcome)
    for path in abilities.paths:
        add('#skill-'+path.key, '通用能力', path.title, path.question, path.context)
    for field in abilities.sectors:
        add('#field-'+field.key, '业务能力', field.title, field.context, field.short)
    for key, title, style, language, duration, _ in films:
        add('video/#film-'+key, '短片', title, f'{style} · {language} · {duration}', 'MakMok 视频 样片')
    by_path = {r['path']: r for r in rows}
    for order, (path, group, label, question, hint) in enumerate(starting_points):
        by_path[path]['start'] = dict(order=order, group=group, label=label, question=question, hint=hint)
    (out/'find.json').write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
