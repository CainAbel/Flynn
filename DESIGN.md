# Flynn · 作品集视觉规范

**阅读顺序**　左侧先看 Flynn 负责的产品、三项决策与结果。右侧通用能力图按各维度关联的案例数绘制，切换到业务能力后按行业领域查找项目。选中后先看一项取舍与可核对的结果，再看职业经历与作品。支持直接分享单项能力。放映室使用无边框 9:16 播放器，完整履历保留在 /resume/。

**颜色与字形**　纸白 #F7F7F2，深墨 #191A1C，群青 #2445EB，橘红 #FF663B，青柠 #DAF276 和淡紫 #C8B8FF。名称使用粗体 Arial，中文使用苹方或微软雅黑，不用进度条给自己打分。

**画面**　首页最大宽度 1260px。桌面端左右分列，手机端先看三项结果，再看六边图。标签和顶点都能打开对应的能力详情。切换至业务能力查看六组行业项目。首页主视觉由播放器换成职业能力索引，打开的档案沿用同一颜色和图案，易于辨认返回的位置。项目链接可以直接跳到案例或演示。

**交互参考**　借鉴 [Pentagram 的作品目录](https://www.pentagram.com/work) 按专业或行业组织相同作品的思路，以及 [Bruno Simon](https://www.bruno-simon.com/) 将探索机制融入个人作品的做法。保留网址直达、键盘与触屏操作，入口无需等待动画。

**操作**　播放必须可以暂停。片库只在点选后发起视频加载。打开影片时暂停其他播放器，关闭时释放片源。注意键盘焦点、Esc、减少动态效果和手机横屏。

参考了 [Impeccable](https://github.com/pbakaus/impeccable) 的排版与交互检查方法、[Brittany Chiang](https://github.com/bchiang7/v4) 的项目与履历层次，以及 [Bruno Simon](https://github.com/brunosimon/folio-2019) 让交互本身展示开发能力的设计思路。本站独立实现。

## Motion studies

- [Anime.js](https://github.com/juliangarnier/anime/tree/v3.2.2) drives the decision timeline. The pinned build and its MIT license are in public/vendor.
- [React Flow animated edges](https://reactflow.dev/examples/edges/animating-edges) informed the first prototype. The final version follows a single shop through each task, with one clear next action and a visible outcome.
- [Three.js point waves](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_points_waves.html) inspired the changing field of signals. The site draws its own paths with Canvas 2D.
- No interaction sends a message, processes an order or stores visitor input. System reduced motion keeps all outcomes available immediately.
