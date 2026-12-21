# Flynn · 左逸飞

[AI 产品](https://flynn-works.pages.dev/product/) · [独立开发](https://flynn-works.pages.dev/build/) · [视频样片](https://flynn-works.pages.dev/video/) · [政企项目](https://flynn-works.pages.dev/gov/)

[完整履历](https://flynn-works.pages.dev/resume/) 提供七段经历的连续阅读版本，可以打印。

[首页](https://flynn-works.pages.dev/) 以三项产品决策为入口，可分别分享[独立交付](https://flynn-works.pages.dev/#file-team)、[评测取舍](https://flynn-works.pages.dev/#file-agent)和[商业化](https://flynn-works.pages.dev/#file-billing)。浏览者可以[对照客服转接策略](https://flynn-works.pages.dev/product/#case6)、[运行老客跟进测试](https://flynn-works.pages.dev/product/#agent)，体验评论转私信、团队接入和支付状态，观看 11 支 Code to Video 样片，也可以从项目旁的链接找到产品官网和公开报道。交互演示只使用虚构数据。

## 运行

使用 Python 3.10 以上版本，无需安装前端依赖。

```sh
python3 src/build.py
python3 -m http.server 8080 --bind 127.0.0.1 --directory public
```

打开 [本地站点](http://127.0.0.1:8080/)。内页有独立的路径、标题和分享摘要。单片链接形如 [那把钥匙](https://flynn-works.pages.dev/video/#film-key)。

## 实现

- `src/build.py` 由同一份内容生成各入口的静态 HTML，路由和顺序由 routes 管理。
- `src/cover.py`、`public/cover.js` 和 `public/cover.css` 管理首页项目切换，以及独立开发和政企项目的首屏。
- `src/career.py` 维护可展开的工作经历和完整履历，`src/lab.html` 提供模拟数据分析区。
- `src/links.json`、`src/player.html`、`src/accounts.html` 分别维护项目参考、便携播放器和个人账号。
- `public/app.js` 实现播放器的屏幕投影、按键、产品模拟、筛选、单片分享和播放互斥。
- `public/style.css` 与 `public/portfolio.css` 管理布局、排版及移动端交互。站点尊重系统的减少动画偏好。
- `art/deck.py` 使用 Blender 渲染视频页的播放器外壳并计算屏幕和按键坐标。
- `public/media/films/` 保存网页播放版本。长片按需加载，视频页只自动预览轻量无声混剪。

- `src/review.html`、`public/review.js` 和 `public/review.css` 是纯本地跟进判断演示。用例全部虚构，不连接模型或发送消息。

## 更新

修改源文件后运行 `npm run build`。在已登录对应 Cloudflare 账号的环境中运行 `npm run deploy`，只发布 public 目录。GitHub 推送与发布分开执行。

作品用于个人履历展示。公开项目报道仅供了解背景。视频与图像素材未授予第三方转载或商业使用许可。
