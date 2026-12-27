# Flynn · 作品集视觉规范

**首屏**　先看个人角色与三项结果。桌面双栏，手机单栏。通用能力和业务能力使用同一种可逐层选中的六边形玻璃。用层的位置区分能力，用索引栏显示案例数。每层独立接受点击和键盘焦点，色散效果与位移只作用在材质上。

**视觉**　纸白 #FAFAFA、墨黑 #0A0A0B 和钴蓝 #102AFA。宽版英文配中文无衬线体，少量等宽字排索引。放映室用黑底和青色选片框。两套无文字玻璃材质来自为本站生成的原创设计，概念图里的数字、片名和界面文案不参与发布。

**项目交互**　参考 [Codrops Rapid Image Hover Menu](https://github.com/codrops/RapidImageHoverMenu/) 和 [Dennis Snellenberg](https://www.dennissnellenberg.com/about) 的微动效做法，项目名称悬停时跟随指针显示本人案例中的结果。手机端点开独立加号，键盘也能展开。内页提供阅读位置和可复核的数据对照。

**交互参考**　借鉴 [Pentagram 的作品目录](https://www.pentagram.com/work) 按专业或行业组织相同作品的思路，以及 [Bruno Simon](https://www.bruno-simon.com/) 将探索机制融入个人作品的做法。保留网址直达、键盘与触屏操作，入口无需等待动画。

**操作**　播放必须可以暂停。播放器进入视口后可静音播放，开启减少动态效果时等待用户手动播放。打开影片时暂停其他播放器，关闭时释放片源。注意键盘焦点、Esc、减少动态效果和手机横屏。

参考了 [Impeccable](https://github.com/pbakaus/impeccable) 的排版与交互检查方法、[Brittany Chiang](https://github.com/bchiang7/v4) 的项目与履历层次，以及 [Bruno Simon](https://github.com/brunosimon/folio-2019) 让交互本身展示开发能力的设计思路。本站独立实现。

## Motion studies

- [Anime.js](https://github.com/juliangarnier/anime/tree/v3.2.2) drives the decision timeline. The pinned build and its MIT license are in public/vendor.
- [React Flow animated edges](https://reactflow.dev/examples/edges/animating-edges) informed the first prototype. The final version follows a single shop through each task, with one clear next action and a visible outcome.
- [Three.js point waves](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_points_waves.html) inspired the changing field of signals. The site draws its own paths with Canvas 2D.
- No interaction sends a message, processes an order or stores visitor input. System reduced motion keeps all outcomes available immediately.
