"""Front door. Keep project data and interactive case histories on their own pages."""
from html import escape

# Links work before the artwork loads or when scripts are disabled.
pieces = [
    ('talk', 'Dealism 销售助手', '顾客想留货，AI 能替店员答应吗？', './explore#file-agent',
     'M9 22 4 26l1-8a11 11 0 1 1 4 4Z'),
    ('stack', 'minip 创作工具', '一个相机品牌，两个号各发什么？', './explore#minip',
     'M2 10 14 4 26 10 14 16Z M2 15 14 21 26 15 M2 20 14 26 26 20'),
    ('film', '代码短片', '先看 34 秒的《雨夜公交站》。', './explore#films',
     'M7 6Q7 2 11 4L25 12Q28 14 25 16L11 24Q7 26 7 22Z'),
]

def render(host):
    title='Flynn 左逸飞'
    bio='我是 AI 产品经理，也用代码拍短片。'
    works=''.join(f'''<a href="{link}" data-form="{key}">
        <svg aria-hidden="true" viewBox="0 0 28 28"><path d="{path}"/></svg>
        <span><strong>{escape(name)}</strong>{'<em>独立开发中</em>' if key=='stack' else ''}<small>{escape(sentence)}</small></span></a>''' for key,name,sentence,link,path in pieces)
    return f'''<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/>
<title>{title} · 产品与创作</title>
<meta name="description" content="Flynn 左逸飞。{bio}"/>
<meta name="theme-color" content="#0b0c10"/>
<meta property="og:title" content="{title}"/><meta property="og:description" content="{bio}"/>
<meta property="og:image" content="{host}media/home.jpg"/><meta property="og:url" content="{host}"/>
<link rel="icon" href="./mark.svg"/>
<script src="./entry.js"></script>
<link rel="stylesheet" href="./finder.css"/><link rel="stylesheet" href="./home.css"/>
<script defer src="./finder.js"></script><script defer src="./silk.js"></script></head>
<body data-view="landing" data-base="./" id="home">
<header>
  <a class="identity" href="./" aria-label="Flynn 左逸飞"><img width="27" height="27" src="./mark.svg" alt=""/>左逸飞</a>
  <nav aria-label="主页导航">
    <a href="./explore#projects">项目</a><a href="./writing/">随笔</a><a href="./resume/">经历</a>
    <button class="open-search" type="button" title="搜索作品与经历" aria-label="搜索作品与经历" disabled>
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.4" cy="10.4" r="7.1"/><path d="m16 16 5 5"/></svg>
    </button>
  </nav>
</header>
<main>
  <div class="intro"><h1>Flynn</h1><p>{bio}</p></div>
  <div class="surface">
    <button class="silk" type="button" aria-label="切换图形" disabled>
      <img src="./mark.svg" alt=""/><canvas aria-hidden="true"></canvas>
    </button>
  </div>
  <nav class="pieces" aria-label="我的作品">{works}</nav>
</main>
<footer>
  <a href="./explore#channel">个人账号</a>
  <a href="https://github.com/CainAbel/Flynn" rel="noopener noreferrer" target="_blank">GitHub</a>
  <a href="./explore#skills">能力地图</a>
  <span>杭州 <time id="local-time"></time></span>
</footer>
</body></html>'''
