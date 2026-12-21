# Flynn · 作品集视觉规范

**阅读顺序**　首屏标出方向、工作范围和一个主要动作。顶部切换投递方向，页内目录直达案例、样片和经历。产品入口先给决策，独立开发入口先给可操作的接入流程，创作入口先给成片，政企入口先给应用与报道。

**颜色与字形**　首屏底色 #080E1E，重点色 #89F9DC，正文底色 #F2F5FA，正文 #111B39，交互蓝 #2948C8，放映区 #10192F。中文使用苹方或微软雅黑，英文 Helvetica Neue。章节索引用系统等宽字体，正文限制行长，标题不覆盖作品图像。

**画面**　最大宽度 1240px。首页为非对称双栏，电脑端六列电影海报，窄屏两列。手机顶部四个方向保持可见。演示使用轻微的透视感，原片在播放器内按比例完整显示。正文用留白和细线组织。

**操作**　播放必须可以暂停。片库只在点选后发起视频加载。打开影片时暂停其他播放器，关闭时释放片源。注意键盘焦点、Esc、减少动态效果和手机横屏。

参考了 [Impeccable](https://github.com/pbakaus/impeccable) 的排版与交互检查方法、[Brittany Chiang](https://github.com/bchiang7/v4) 的项目与履历层次，以及 [Bruno Simon](https://github.com/brunosimon/folio-2019) 让交互本身展示开发能力的设计思路。本站独立实现。

## Motion studies

- [Anime.js](https://github.com/juliangarnier/anime/tree/v3.2.2) drives the decision timeline. The pinned build and its MIT license are in public/vendor.
- [React Flow animated edges](https://reactflow.dev/examples/edges/animating-edges) informed the first prototype. The final version follows a single shop through each task, with one clear next action and a visible outcome.
- [Three.js point waves](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_points_waves.html) inspired the changing field of signals. The site draws its own paths with Canvas 2D.
- No interaction sends a message, processes an order or stores visitor input. System reduced motion keeps all outcomes available immediately.
