"""One site index and one navigation depth model, shared by all entry pages."""
import career
import abilities
import emblem

groups = [
    ('ability','能力地图','通用能力与行业经验',
     'M12 2 21 7 21 17 12 22 3 17 3 7Z M12 6 17 9 17 15 12 18 7 15 7 9Z M12 12 21 7',
     [('六项通用能力','#skills'),('业务领域','#industries')]+[(p.title,'#skill-'+p.key) for p in abilities.paths]),
    ('project','产品项目','AI 销售、开发与交付',
     'M3 6Q3 4 5 4H10L13 7H21V20H3Z M3 10H21 M8 15H14',
     [('代表项目','#projects'),('交互演示','#notes'),('产品随笔','writing/'),('Dealism 产品演示','product/'),('AI 产品精选','ai/'),('独立开发精选','indie/'),('销售 Agent','#work-agent'),('Inbox 接管','#work-inbox'),('Instagram 自动化','#work-automation'),('商业化复盘','#work-billing'),('三版离线评测','product/#tradeoff'),('激活与留存','product/#metrics'),
      ('Team 独立开发','build/'),('AIUGC 生产工具','#work-aiugc'),('政务与工会','gov/'),('minip · 开发中','#minip')]),
    ('creative','内容作品','样片、工作流与个人账号',
     'M4 3H20V21H4Z M4 7H20 M4 17H20 M10 10 14 12 10 14Z',
     [('全部内容作品','video/'),('短片放映室','#films'),('创作精选','creator/'),('MakMok 制作方法','resume/#cv-makmok'),
      ('B 站 · 日常解剖室','#channel-bili'),('小红书 · 小红看综艺','#channel-red'),('视频号 · 梦梦茶话会','#channel-wx')]),
    ('career','职业经历','七段经历与项目档案',
     'M20 12A8 8 0 1 1 12 4 M13 1 16 4 13 7 M12 8V13L16 15',
     [('我的八年','#path'),('完整经历与作品','resume/'),('过往五段工作','journey/'),('七段任职与工具','#about')]+
     [(name,'resume/#job-'+j[0]) for j,name in zip(career.jobs, ['交易哲学','有赞 ZanAI','数字浙江','工福科技','有赞教育','高途微师','科大讯飞'])])
]

labels = dict(writing='产品随笔',journey='过往经历',ai='AI 产品精选',indie='独立开发精选',creator='创作精选',studio='左逸飞',product='Dealism',video='内容作品',gov='政企项目',build='Dealism Team',resume='职业经历')

def header(view):
    base = './' if view=='studio' else '../'
    home = base
    context = '<a href="#directory" title="打开履历目录">职业经历</a>' if view=='resume' else f'<span>{labels[view]}</span>'
    place = '<span class="at-home">杭州 <time id="local-time"></time></span>' if view=='studio' else ''
    stamp=emblem.stamp.replace('<svg ', '<svg class="tracked-mark" aria-hidden="true" ') if view=='studio' else f'<img src="{base}mark.svg" width="26" height="26" alt=""/>'
    groups_html=''
    for key,title,desc,path,rows in groups:
        def href(target):
            return target if view=='studio' and target.startswith('#') else base+target
        links=''.join(f'<a href="{href(target)}">{name}</a>' for name,target in rows)
        groups_html+=f"""<div class="library-chapter" data-section="{key}">
        <button type="button" aria-expanded="true" aria-controls="nav-{key}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="{path}"/></svg>
          <strong>{title}</strong><small>{desc}</small><i aria-hidden="true"></i></button>
        <div class="library-list" id="nav-{key}">{links}</div></div>"""
    return f"""<header class="reader" aria-label="全站导航"><div class="station">
       <a class="reader-brand" href="{home}" aria-label="Flynn 个人主页">{stamp}Flynn</a>
       <div class="place">{context}</div>{place}
       <button disabled class="open-search find-shortcut" aria-label="搜索案例、能力与短片" title="搜索">
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><kbd>⌘ K</kbd></button>
       <button disabled class="link-here" type="button" aria-label="复制当前链接" title="复制当前链接">
         <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M5 15H4V4H15V5"/></svg><span>复制链接</span></button>
       <button disabled class="library-switch" aria-haspopup="dialog" aria-expanded="false" aria-controls="library">
         <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5H20M4 12H15M4 19H18"/></svg>目录</button></div>
       <div class="copy-feedback" role="status" hidden>已复制</div>
    </header>
    <dialog id="library" aria-labelledby="library-name"><div class="library-top"><b id="library-name">Flynn　/　站点目录</b>
       <button type="button" aria-label="关闭目录" autofocus>关闭</button></div>
       <nav aria-label="站点目录">{groups_html}</nav></dialog>"""
