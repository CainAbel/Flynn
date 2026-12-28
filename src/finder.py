"""Generate the public, local-only portfolio search index."""
import json


def build(out, career, abilities, films):
    rows = []

    def add(path, kind, title, subtitle, keywords=''):
        rows.append(dict(path=path, kind=kind, title=title, subtitle=subtitle, keywords=keywords))

    for path, title, subtitle, keywords in [
        ('product/', 'AI 产品', 'Dealism 的五项产品决策', '产品经理'),
        ('build/', '独立开发', 'Dealism Team · 从达人接入到品牌复盘', '独立完成 独立负责 前后端 独立交付 独立开发者 一个人 0到1 OPC Agency'),
        ('resume/', '完整履历与作品', '按工作经历浏览项目和结果', '简历 resume cv'),
        ('video/', '内容创作', 'Code to Video 样片与个人账号', 'MakMok'),
        ('journey/', '过往五段工作', '政务 AI、数字工会、教育 SaaS、商家增长与订购', '过往经历 过往工作 历史项目 历史经历 行业 职业路径'),
        ('gov/#membership', '浙江数字工会', '按四种组织匹配情况推演入会与转会', '会员 权限 审批 小程序'),
        ('product/#tradeoff', '销售 Agent 三版评测', '切换对照版本，看回答与转人工如何取舍', '离线评测 误转 漏转 产品决策 AI 产品'),
        ('gov/', '政企项目', '从文件审查到省级交付', '政务 数字浙江 工会')
    ]:
        add(path, '专题', title, subtitle, keywords)
    for slug,title,desc in [('ai','AI 产品精选','评测、激活与商业化'),('indie','独立开发精选','独立交付、效果归因和 minip'),('creator','创作精选','个人账号、样片和工作流')]:
        add(slug+'/', '精选', title, desc, '作品精选 阅读路线')
    home_tags = {
        'films':'样片 作品集 短视频 Code to Video',
        'about':'工具 技能 Codex Claude SQL Figma Blender Remotion FFmpeg',
        'channel-bili':'Bilibili 哔哩哔哩',
        'channel-red':'小红书 个人账号',
        'minip':'在做 在建 一人公司 独立项目',
    }
    for key, title, subtitle in [
        ('minip', 'minip', '开发中的个人项目'),
        ('channel', '个人账号', 'B 站、小红书与视频号 · 梦梦茶话会'),
        ('channel-bili', '日常解剖室', 'B 站 · 历史推演与内容选题'),
        ('channel-red', '小红看综艺', '小红书 · 观看与封面点击'),
        ('channel-wx', '梦梦茶话会', '微信视频号 · 个人账号'),
        ('films', '短片放映室', 'MakMok · 样片与工作流'),
        ('projects', '代表项目', '产品、开发与政企交付'),
        ('notes', 'Dealism 决策手记', 'Team、销售 Agent 与商业化'),
        ('about', '职业经历', 'Flynn · 工作与工具'),
        ('skills', '通用能力', '按能力查看项目'),
        ('industries', '业务能力', '按行业与领域浏览')
    ]:
        add('#'+key, '首页', title, subtitle, home_tags.get(key,''))
    from spotlight import stories
    for s in stories:
        add('#work-'+s.slug, '代表项目', s.title, s.choice, ' '.join((s.owner,s.signal,s.slug)))
    terms = {
        'metrics':'首周激活 新用户 新客 转化漏斗 IG Instagram Automation 自动化',
        'metrics-repeat':'新增规则 再建规则 留存率 次周留存 次周复用 次周运行 复用率 连续四周 第四周 持续运行 IG Instagram Automation 自动化',
        'metrics-paid':'付费率 首订率 首次付费 转化率 付费转化率 商业化 订阅 积分制',
        'metrics-renew':'续费率 续扣率 续订 月付 商业化 首次续费 订阅',
        'metrics-net':'净收入 订阅收入 收入 营收 商业化 退款 美元 巴西雷亚尔 收款 归因'
    }
    for key,title,subtitle in [
        ('metrics','激活','新用户首次跑通 Instagram'),
        ('metrics-repeat','持续运行','比较原规则连续四周运行与新增规则'),
        ('metrics-paid','付费转化','积分迁移前后，新客首次订阅有变化吗？'),
        ('metrics-renew','续费','首次续扣与整体续扣对照'),
        ('metrics-net','订阅净收款','巴西市场增长了吗？按币种和统计范围看净收款')
    ]:
        add('product/#'+key, '数据复盘', title, subtitle, 'Dealism 数据 '+terms[key])
    aliases = {
        'payments':'巴西支付 巴西本地支付 海外支付 支付接入 支付渠道 退款 billing Pix dLocal Stripe', 'credits':'积分制 商业化 续费 计费 净收款 收入 首订 转化 billing',
        'instagram':'ins ig 评论转私信 自动化 关键词 按钮 跟进 复用',
        'assistant':'Copilot Pilot SA 定时任务 商家助手', 'outreach':'自动邮件 获客', 'evaluation':'老客 老客户 followup 定时任务 评测标准 对话数据分析',
        'bilibili':'B站', 'social':'梦梦茶话会', 'studio':'数字人 看板',
        'makmok':'code to video 样片 工作流', 'benchmark':'离线评测集 评测标准 多轮 转人工 人工接管 转接 策略 命中率', 'review-ai':'RAG',
        'agent':'销售代理 销售助手 移动端 跨端 产品设计 试聊',
        'agency':'agency 达人 规则分发 协作 独立开发 前后端 产品设计 推广',
        'attribution':'UTM GA4 协作 机构付费 机构采购 付费归因',
        'inbox':'收件箱 人工接管 转人工 会话',
        'merchant':'增长 商家激活',
        'homework':'教育 留存 次周留存',
        'reception':'企微助手 SDR',
    }
    companies = {job[0]:job[2] for job in career.jobs}
    for group, cases in career.work.items():
        for case in cases:
            tags = ' '.join([companies.get(group,''), group, case.id, aliases.get(case.id,'')])
            add('resume/#cv-'+case.id, '案例', case.field, case.title, tags)
    for path in abilities.paths:
        add('#skill-'+path.key, '通用能力', path.title, path.question, path.context)
    for field in abilities.sectors:
        add('#field-'+field.key, '业务能力', field.title, field.context, field.short)
    for key, title, style, language, duration, _ in films:
        add('video/#film-'+key, '短片', title, f'{style} · {language} · {duration}', 'MakMok 视频 样片')
    (out/'find.json').write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
