# Flynn · 作品集视觉规范

**首屏**　先看个人角色与三项结果。桌面双栏，手机单栏。通用能力使用正视六边形雷达，每条轴按关联案例去重计数，同一案例可跨能力。悬停扇区或聚焦标签时，中央显示对应案例中的一项结果，下方标明项目。点击轴、标签或中心读数均可打开详情。业务能力按行业和领域分层浏览，每层都支持触屏和键盘。

**视觉**　主页与五个内页用石墨黑 #0C0D0F 和深灰 #14161A，正文用暖白 #F1F1ED，主要操作用橙色 #FF9B54，参考链接用钢蓝 #A3C6ED。等宽字用于索引和署名，中文正文用系统无衬线字。首页最大宽度 1136px，桌面署名不超过 70px，正文 14–15px。手绘电脑、摄影机和小图标呼应独立开发和创作。打印履历保留白底。

**能力与行业**　六边形雷达的 SVG 前景固定数据点和触控位置，后景等高线随指针偏移。行业按六层电路板排列，每个亮点对应一个关联案例。画布离开可视区域或打开弹窗时停止绘制，减少动效偏好下仅在切换或更改尺寸时重绘。

**搜索**　选择放大镜、按 ⌘ K、Ctrl K 或 / 即可检索公开索引。上、下键选择，回车跳转，Esc 关闭。搜索词只在浏览器内处理。

**目录**　所有页面共用能力地图、产品项目、内容作品、职业经历四个栏目，每栏先提供总览，再放具体项目。手机在同一份目录中按组展开，标题栏保留当前位置、搜索、复制和目录。演示步骤、评测对照和影片选择只操作当前内容。

**项目交互**　桌面端整行展开。光标移入时重绘手绘图标，工作结果始终可见。手机端用有独立地址的阅读面板，支持横扫换篇、下拉关闭、回到原阅读位置，也保留可见的触屏按钮。首屏结果可以高亮雷达上对应的能力。电脑跟随指针，摄影机随播放状态转动。减少动态偏好下不需要动画也能读到全部结果。

**交互参考**　借鉴 [Pentagram 的作品目录](https://www.pentagram.com/work) 按专业或行业组织相同作品的思路，以及 [Bruno Simon](https://www.bruno-simon.com/) 将探索机制融入个人作品的做法。保留网址直达、键盘与触屏操作，入口无需等待动画。

**操作**　播放必须可以暂停。播放器进入视口后可静音播放，开启减少动态效果时等待用户手动播放。打开影片时暂停其他播放器，关闭时释放片源。注意键盘焦点、Esc、减少动态效果和手机横屏。

参考了 [Impeccable](https://github.com/pbakaus/impeccable) 的排版与交互检查方法、[Brittany Chiang](https://github.com/bchiang7/v4) 的项目与履历层次，以及 [Bruno Simon](https://github.com/brunosimon/folio-2019) 让交互本身展示开发能力的设计思路。本站独立实现。

## Motion studies

- [Anime.js](https://github.com/juliangarnier/anime/tree/v3.2.2) drives the decision timeline. The pinned build and its MIT license are in public/vendor.
- [React Flow animated edges](https://reactflow.dev/examples/edges/animating-edges) informed the first prototype. The final version follows a single shop through each task, with one clear next action and a visible outcome.
- [Three.js point waves](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_points_waves.html) inspired the changing field of signals. The site draws its own paths with Canvas 2D.
- No interaction sends a message, processes an order or stores visitor input. System reduced motion keeps all outcomes available immediately.
