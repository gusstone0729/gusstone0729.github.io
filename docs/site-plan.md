# 站点计划

这份文件记下目前已经说定的方向。线上页面按下面这版来改。

## 主页面

主页面呈现 [Theory of Information Abstraction](https://github.com/gusstone0729/Theory_of_Information_Abstraction) 的 README，不再用「思想与生活的个人记录」这一类仓库简介。

中文和英文分成两套页面。中文页只放中文 README，英文页只放英文 README。语言开关负责换页，不在同一页里中英对照。

目录和章节正文都在这个网站上读，不再跳到 GitHub。文稿副本在 `content/theory`，来自理论仓库。理论仓库改完之后，运行 `npm run sync:theory`，再把站点部署一次。

## 隐藏页

个人作品集，只有中文。左上角的圆形标识和 Gus Stone 链到这一页，进去要口令。导航里不再单列作品集。里面先放一版常见的作品集版式：占位肖像、占位作品，技术栈是 Adobe、Blender、Figma、Python，定位是设计师，程序在初、中级。

口令写在 `src/data/gate.ts`。站点发在 GitHub Pages 上，页面是静态的：这把锁能挡住从主页随便点进来的人，挡不住会查看网页文件的人。不能被陌生人看到的内容，不要放进这个页面。

它不是 Bios，也不展示 Bios 的代码。

## 网链组件

主界面的点线图改成可复用组件，放在 `packages/concept-graph`。

- 每个点里有信息。
- 每条线有方向、粗细和颜色，这些都写在数据里。
- 平面阅读用 xyflow（原先的 React Flow）。xyflow 没有能直接用的正式 3D 渲染，立体那一层用 Three.js 画同一份数据。
- 现在的数据是 `public/graph.json`。组件认的是这份 JSON 的形状。以后把 `source` 换成后端接口，就可以由数据库调整，不用改组件。

组件按理论里公开的说法来组织：点是带着信息的概念，线是有权重、有方向的关系。不把 Bios 仓库里的笔记或代码抄进这个公开网站。Bios 仍是私有的 Rust 后端，还在计划阶段。

## 还没做的

- 作品集里的肖像和四件作品是占位，等你换成自己的。
- 口令如果要换，改 `src/data/gate.ts`。
- 后端数据库还没接。组件已经按接口的形状留好了入口。
