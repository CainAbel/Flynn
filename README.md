# Flynn · 左逸飞的产品作品集

[打开作品集](https://yifei-zuo.pages.dev/) · [体验产品](https://yifei-zuo.pages.dev/#projects) · [看个人创作](https://yifei-zuo.pages.dev/#channel)

我是左逸飞，做 AI 产品，也独立开发和运营内容。这个网站用几个能直接操作的小例子，讲我做过的产品决策。

- **Dealism Team**　同一个项目，播放量更高的账号会带来更多咨询吗？切换账号，打开具体对话。
- **Dealism**　点选一条评论，看看适合自动私信、交给销售，还是不打扰用户。
- **AIUGC**　切换目标市场，查看口播、声音和下一次选题实验。
- **MakMok**　切换光线和天气，看看同一段代码如何画出不同的杭州。

演示中的品牌、对话和业务数据都是虚构示例。个人账号数据是页面标注日期的快照。

## 本地预览

直接打开 `public/index.html`，或在仓库根目录执行下列命令后访问 [本地页面](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory public
```

## 代码和素材

网站用原生 HTML、CSS、JavaScript 和 Canvas 实现，无需构建。首页的便携播放器可以切换像素动画、视频节选和产品频道。

| 文件 | 用途 |
| --- | --- |
| `public/index.html` | 个人介绍、作品链接、创作数据和经历 |
| `public/app.js` | 播放器按键、屏幕透视变换、四个交互案例 |
| `public/lake.js` | 像素山水、倒影与渡船动画 |
| `public/style.css` | 页面布局、响应式样式与减少动态效果适配 |
| `art/deck.py` | 生成播放器外壳及屏幕、按键坐标的 Blender 脚本 |
| `public/media/` | 渲染好的外壳、个人视频节选与封面 |

## 部署

当前使用 Cloudflare Pages 直接上传，只发布 `public/`。在已登录对应 Cloudflare 账号的环境中运行 `npm run deploy` 即可更新。GitHub 提交和线上发布是两个独立步骤。
