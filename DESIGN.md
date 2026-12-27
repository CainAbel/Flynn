# Flynn · 作品集视觉规范

**阅读顺序**　首页介绍 Flynn、产品与创作。访客从精选作品进入四个专题，从产品手记深读一项决策，也可以直接浏览样片、个人账号、开发中的 minip 和个人经历。完整的工作档案保留在 /resume/。

**颜色与字形**　首页纸色 #F7F7F2，正文 #191A1C，交互蓝 #2445EB，强调色 #FA5426。产品手记与四个专题的头部使用深色背景和薄荷色。中文使用苹方或微软雅黑，章节索引用系统等宽字体。

**画面**　首页最大宽度 1260px。桌面端左右分列，手机端依次显示身份、作品入口、可换片的播放器。首页展示四支样片，完整片库包含十一支。滑过页头后，可随时返回首页或复制正在读的案例。

**操作**　播放必须可以暂停。片库只在点选后发起视频加载。打开影片时暂停其他播放器，关闭时释放片源。注意键盘焦点、Esc、减少动态效果和手机横屏。

参考了 [Impeccable](https://github.com/pbakaus/impeccable) 的排版与交互检查方法、[Brittany Chiang](https://github.com/bchiang7/v4) 的项目与履历层次，以及 [Bruno Simon](https://github.com/brunosimon/folio-2019) 让交互本身展示开发能力的设计思路。本站独立实现。

## Motion studies

- [Anime.js](https://github.com/juliangarnier/anime/tree/v3.2.2) drives the decision timeline. The pinned build and its MIT license are in public/vendor.
- [React Flow animated edges](https://reactflow.dev/examples/edges/animating-edges) informed the first prototype. The final version follows a single shop through each task, with one clear next action and a visible outcome.
- [Three.js point waves](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_points_waves.html) inspired the changing field of signals. The site draws its own paths with Canvas 2D.
- No interaction sends a message, processes an order or stores visitor input. System reduced motion keeps all outcomes available immediately.
