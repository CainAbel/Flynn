# Flynn · 左逸飞

[AI 产品](https://flynn-works.pages.dev/product/) · [独立开发](https://flynn-works.pages.dev/build/) · [视频样片](https://flynn-works.pages.dev/video/) · [政企项目](https://flynn-works.pages.dev/gov/)

[完整履历](https://flynn-works.pages.dev/resume/) 按七段经历整理 25 个工作案例和 3 项个人实践。先看结果，展开查看业务背景、个人决策、改写的场景或实测案例、脱敏数据与复盘。单个案例可复制链接，打印自动展开全部内容。

[首页](https://flynn-works.pages.dev/) 只保留个人简介和三件作品。选择 [Dealism](https://flynn-works.pages.dev/#file-agent) 可以模拟顾客问价，[minip](https://flynn-works.pages.dev/#minip) 可体验账号分工和代发布，[代码短片](https://flynn-works.pages.dev/#films) 可以直接观看。

可从[时间线](https://flynn-works.pages.dev/#path)展开七段任职。五个 Dealism 项目共用[交互演示](https://flynn-works.pages.dev/#notes)，每个场景都附有决策随笔和对应案例。可以浏览[个人账号](https://flynn-works.pages.dev/#channel)，体验个人项目 [minip](https://flynn-works.pages.dev/#minip) 的矩阵账号与代发布排期演示，或单独分享[独立交付](https://flynn-works.pages.dev/#file-team)、[评测取舍](https://flynn-works.pages.dev/#file-agent)和[商业化](https://flynn-works.pages.dev/#file-billing)。浏览者可以[对照客服转接策略](https://flynn-works.pages.dev/product/#case6)、[运行老客跟进测试](https://flynn-works.pages.dev/product/#agent)，体验评论转私信、团队接入和支付状态，观看 11 支 Code to Video 样片，也可以从项目旁的链接找到产品官网和公开报道。虚构情境与脱敏复盘分别标注。

按阅读方向分享 [AI 产品精选](https://flynn-works.pages.dev/ai/)、[独立开发精选](https://flynn-works.pages.dev/indie/) 或 [创作精选](https://flynn-works.pages.dev/creator/)。每组含三篇，项目索引与完整履历保留详细案例。站内搜索只读取静态索引。[我的八年](https://flynn-works.pages.dev/#path) 可以拖动时间线，也能单独分享其中一段。[产品随笔](https://flynn-works.pages.dev/writing/) 支持切换数据对照组。分享链接只接受预设的章节、对照、图表或 minip 步骤。默认播放进度只保留在当前标签页，也可以主动分享[某个镜头](https://flynn-works.pages.dev/video/?shot=24#film-key)。

[过往五段工作](https://flynn-works.pages.dev/journey/) 将早期项目与今天的决策放在一起。可直接体验[数字工会会员归属](https://flynn-works.pages.dev/gov/#membership)，或对照[转人工策略](https://flynn-works.pages.dev/product/?baseline=handoff#tradeoff)、[首周激活后的持续运行与新增配置](https://flynn-works.pages.dev/product/#metrics-repeat)。

在[能力地图](https://flynn-works.pages.dev/#skills)中点「拆开」，选择一片查看对应能力。[七个代表项目](https://flynn-works.pages.dev/#projects)各自点亮用到的部分。展开项目，切换能力可以对照判断依据与实际案例。

## 运行

使用 Python 3.10 以上版本，无需安装前端依赖。

```sh
python3 src/build.py
python3 src/serve.py
```

打开 [本地站点](http://127.0.0.1:8080/)。内页有独立的路径、标题和分享摘要。单片链接形如 [那把钥匙](https://flynn-works.pages.dev/video/#film-key)。

## 实现

- `src/build.py` 生成首页、作品浏览页、四个专题、完整经历和三组精选。每个专题聚焦自己的内容。
- `src/home.py`、`public/home.css` 与 `public/silk.js` 生成单屏个人主页。作品链接可以直接访问，图形根据悬停、键盘焦点或轻触变形。
- `public/entry.js` 保留已分享的首页锚点和演示参数。`public/explore.js` 与 `public/explore.css` 让作品浏览页只展示当前主题。
- `src/studio.py`、`public/studio.js`、`public/studio.css` 管理作品浏览页。`thread` 负责四段时间线，`writing` 负责三篇随笔和对照图。`case-flow.css` 和 `pocket.js` 支持项目间切换与阅读位置恢复。
- `public/reader.js` 保留当前章节的分享入口，`public/app.js` 将旧的跨页锚点引导到对应专题。
- `src/composition.py` 与 `src/emblem.py` 生成能力和项目的关联、图标与页眉标志。`public/composition.js` 绘制六片曲面，`src/skill_evidence.py` 维护能力和行业实例。
- `src/cover.py`、`public/cover.js` 和 `public/cover.css` 管理项目演示切换，以及独立开发和政企项目的首屏。
- `src/career.py` 维护项目正文。 `src/results.py` 保存逐项审核过的公开量级、约数、样本说明与复盘，`public/cv.js` 与 `public/archive.css` 处理逐项展开、分享和打印，`src/scorebook.py` 从同一份数据生成产品页的阶段对照。
- `src/links.json`、`src/player.html`、`src/accounts.html` 分别维护项目参考、无边框竖屏播放器和个人账号。
- `public/app.js` 实现产品模拟、筛选、单片分享和播放互斥。
- `public/style.css` 与 `public/portfolio.css` 管理布局、排版及移动端交互。站点尊重系统的减少动画偏好。
- `src/abilities.py`、`public/abilities.js` 和 `public/abilities.css` 维护[通用能力](https://flynn-works.pages.dev/#skills)和[业务领域索引](https://flynn-works.pages.dev/#industries)。六项通用能力只在能力地图拆解，可跨能力引用同一案例。六个行业各有对应的项目、结果和示例，每个案例只归入一个行业。
- `public/phone.js` 和 `public/phone.css` 实现 9:16 播放器、手势换片、声音和进度控制。
- `public/media/films/` 保存网页播放版本。放映室和视频专题共用同一组原比例样片，单片分享跳转到完整片库。

- `src/review.html`、`public/review.js` 和 `public/review.css` 是纯本地跟进判断演示。用例全部虚构，不连接模型或发送消息。

## 更新

修改源文件后运行 `npm run build`。在已登录对应 Cloudflare 账号的环境中运行 `npm run deploy`，只发布 public 目录。GitHub 推送与发布分开执行。

作品用于个人履历展示。公开项目报道仅供了解背景。视频与图像素材未授予第三方转载或商业使用许可。

## 交互

- `src/navigation.py`、`public/navigation.css` 与 `public/reader.js` 提供全站目录、位置与当前章节分享。
- `src/spotlight.py` 提供七个代表项目。桌面直接展开，手机端 `public/pocket.js` 复用相同文案和链接。单个项目以 `#work-team` 等地址分享。
- [激活与复用](https://flynn-works.pages.dev/product/#metrics)、[首订](https://flynn-works.pages.dev/product/#metrics-paid)和[续费](https://flynn-works.pages.dev/product/#metrics-renew)分别说明样本人群和观察期。使用情况与经营结果独立解读。

- `public/scope.js` 绘制对应六个业务领域的电路板，`public/terminal.css` 管理作品浏览页的深色主题与手绘元素。所有能力与行业都可以点击、用键盘操作和独立分享。
- `src/finder.py` 构建公开搜索索引 `public/find.json`。点击放大镜或按 ⌘ K、Ctrl K、/ 即可搜索专题、案例、能力和短片。搜索词只在浏览器内处理。
- `src/screening.py` 读取统一的样片清单，`screening.js` 负责选片、说明和单片分享。播放器位于 `src/player.html` 和 `phone.js`。
- `src/offhours.html`、`offhours.css` 和 `offhours.js` 管理个人账号、作品链接和折叠笔记。可通过 `#channel-bili`、`#channel-red`、`#channel-wx` 单独分享。`minip.js` 和 `minip.css` 演示虚构品牌从主号到矩阵分工、制作、素材管理、人工签审和本地排期。演示不连接发布平台。内页统一使用 `edition.css` 和 `edition.js`。
