"""Generate the public, local-only portfolio search index."""
import json


def build(out, career, abilities, films):
    rows = []

    def add(path, kind, title, subtitle, keywords=''):
        rows.append(dict(path=path, kind=kind, title=title, subtitle=subtitle, keywords=keywords))

    for path, title, subtitle, keywords in [
        ('product/', 'AI 产品', 'Dealism 的五项产品决策', '产品经理'),
        ('build/', '独立开发', '从达人接入到品牌复盘', 'Dealism Team Agency'),
        ('resume/', '完整履历与作品', '按工作经历浏览项目和结果', '简历 resume cv'),
        ('video/', '内容创作', 'Code to Video 样片与个人账号', 'MakMok'),
        ('gov/', '政企项目', '从文件审查到省级交付', '政务 数字浙江 工会')
    ]:
        add(path, '专题', title, subtitle, keywords)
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
        add('#'+key, '首页', title, subtitle)
    from spotlight import stories
    for s in stories:
        add('#work-'+s.slug, '代表项目', s.title, s.choice, ' '.join((s.owner,s.signal,s.slug)))
    for key,title,subtitle in [
        ('metrics','激活','首次跑通 Instagram'),
        ('metrics-repeat','次周复用','原规则是否继续执行'),
        ('metrics-paid','首订','积分迁移前后'),
        ('metrics-renew','续费','两种续扣口径与净收款')
    ]:
        add('product/#'+key, '数据复盘', title, subtitle, 'Dealism 数据')
    aliases = {
        'payments':'巴西 billing Pix dLocal Stripe', 'credits':'积分制 商业化 续费 计费 净收款 收入 首订 转化 billing',
        'instagram':'ins ig 评论转私信 关键词 按钮 跟进 复用', 'agency':'agency 达人 规则分发 协作',
        'assistant':'Copilot Pilot', 'outreach':'自动邮件 获客', 'evaluation':'老客 followup 定时任务',
        'attribution':'UTM GA4', 'bilibili':'B站', 'social':'梦梦茶话会', 'studio':'数字人 看板',
        'makmok':'code to video', 'benchmark':'离线评测集 多轮 转人工', 'review-ai':'RAG'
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
