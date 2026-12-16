# Gus Stone

个人网站：https://gusstone0729.github.io

主页和目录上的文字来自 [《信息抽象理论》](https://github.com/gusstone0729/Theory_of_Information_Abstraction)。中文在 `/`，英文在 `/en`。章节正文在 `/writing`，阅读不再跳到 GitHub。

文稿副本在 `content/theory`。理论仓库改完之后：

```bash
npm run sync:theory
```

然后再部署，网站上的文字就会跟上。

作品集在 `/portfolio`，只有中文。左上角的标识和名字链到这一页，进去要口令。口令写在 `src/data/gate.ts`。站点是静态的，这把锁只能挡住随手打开。

网链组件在 `packages/concept-graph`。平面图用 xyflow，立体图用 Three.js，读的是同一份 `public/graph.json`。换后端时，把组件的 `source` 改成接口地址，JSON 形状保持不变。说明见该目录下的 README。

## 本地

需要 Node.js 22。

```bash
npm install
npm run dev
```

`npm run check` 做类型检查，`npm run build` 生成静态文件到 `dist/`。

## 发布

GitHub Pages 用 Actions 构建。合并到 `main` 后会部署。
