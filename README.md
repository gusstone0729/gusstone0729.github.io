# Gus Stone

个人网站：https://gusstone0729.github.io

主页呈现 [《信息抽象理论》](https://github.com/gusstone0729/Theory_of_Information_Abstraction) 的 README。中文在 `/`，英文在 `/en`，两套正文不混在同一页里。目录分别在 `/writing` 和 `/en/writing`。

作品集在 `/portfolio`，只有中文。入口要口令，当前口令写在 `src/data/gate.ts`。站点是静态的，这把锁只能挡住随手打开。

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
