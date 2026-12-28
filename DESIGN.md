# Flynn · 作品集视觉规范

**首屏**　先看 Flynn 的工作方向和三项结果。将六项通用能力画成一个由六片曲面合成的图形。选择中央的「拆开」可以同时查看六个问题，点任一片能打开对应的项目记录。六片大小一致，位置与颜色固定。手机端先显示职责与结果，再显示交互图形。短屏优先显示项目、履历和样片入口。

**视觉**　主页使用近黑背景与冷白文字，六种颜色只标记能力和选中状态。原始曲面由参数方程生成，同一套几何用于首页、项目图标、履历索引、页签和分享图。放映区每部短片只显示一张选片海报，履历以白底打印。

**能力与行业**　六项通用能力集中在首屏图形，点击任一部分可查看项目、取舍与验证。下方只按行业浏览，六层电路板中，每个亮点对应一个关联案例。画布离开可视区域或打开弹窗时停止绘制，减少动效偏好下仅在切换或更改尺寸时重绘。

**搜索**　选择放大镜、按 ⌘ K、Ctrl K 或 / 即可检索公开索引。上、下键选择，回车跳转，Esc 关闭。搜索词只在浏览器内处理。

**目录**　所有页面共用能力地图、产品项目、内容作品、职业经历四个栏目，每栏先提供总览，再放具体项目。手机在同一份目录中按组展开，标题栏保留当前位置、搜索、复制和目录。演示步骤、评测对照和影片选择只操作当前内容。

**项目交互**　七个项目通过实际案例编号关联六项能力。进入项目可切换相应的判断和案例，共 19 组。桌面端整行展开，移入项目和任职经历时页眉亮起对应部分。手机端用有独立地址的阅读面板，支持横扫换篇、下拉关闭、回到原阅读位置，也保留可见的触屏按钮。动画可以暂停，开启减少动态效果时直接显示切换结果。

**交互参考**　借鉴 [Pentagram 的作品目录](https://www.pentagram.com/work) 按专业或行业组织相同作品的思路，以及 [Bruno Simon](https://www.bruno-simon.com/) 将探索机制融入个人作品的做法。保留网址直达、键盘与触屏操作，入口无需等待动画。

**操作**　播放必须可以暂停。播放器进入视口后可静音播放，开启减少动态效果时等待用户手动播放。打开影片时暂停其他播放器，关闭时释放片源。注意键盘焦点、Esc、减少动态效果和手机横屏。

参考了 [Impeccable](https://github.com/pbakaus/impeccable) 的排版与交互检查方法、[Brittany Chiang](https://github.com/bchiang7/v4) 的项目与履历层次，以及 [Bruno Simon](https://github.com/brunosimon/folio-2019) 让交互本身展示开发能力的设计思路。本站独立实现。

## Motion studies

- [Anime.js](https://github.com/juliangarnier/anime/tree/v3.2.2) drives the decision timeline. The pinned build and its MIT license are in public/vendor.
- [React Flow animated edges](https://reactflow.dev/examples/edges/animating-edges) informed the first prototype. The final version follows a single shop through each task, with one clear next action and a visible outcome.
- [Three.js point waves](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_points_waves.html) inspired the changing field of signals. The site draws its own paths with Canvas 2D.
- No interaction sends a message, processes an order or stores visitor input. System reduced motion keeps all outcomes available immediately.

## 阅读路径与动效

首页的六片图形支持横向拖动拆合，点选和键盘也可直接打开案例。时间线用一束光线串起四个阶段，切换内容时为最长的段落留足高度。在时间线上展开七段任职，按公司核对日期、成果与履历。五项 Dealism 工作之后直接进入交互演示，每个演示都可打开对应随笔与案例。履历中，十组有共同决策的案例可以双向阅读。

[Patrick Collison](https://patrickcollison.com/questions) 用问题组织长期兴趣。这里将三个产品判断写成[可切换比较口径的随笔](https://flynn-works.pages.dev/writing/)。[Yichen Xie](https://tympanus.net/codrops/2026/10/06/yichen-xie-portfolio/) 的交互开场和 [Mathias Adolfsson](https://tympanus.net/codrops/2026/11/05/mathias-adolfsson-portfolio/) 的曲线画廊分别启发了首屏拆合与样片选片。视觉、示例和动效由本站独立实现。

从 minip 的主号选择目标受众后，插画跟随所选账号进入制作流程。插件负责定位与生产，看板接续素材、签审和排期。代发人仍要在平台执行发布并核对回执。时间线、工作流和选片均保留可见按钮，减少动态效果时直接呈现状态。
