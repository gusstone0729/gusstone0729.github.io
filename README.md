# Gus Stone

个人网站：https://gusstone0729.github.io

A personal record of thought and life.

站点用 Astro 和 TypeScript 写成，样式是 Tailwind CSS。开场的概念网络用 Three.js 绘制，滚动动画用 GSAP。正文仍是原来的个人记录；《信息抽象理论》的章节留在 [理论仓库](https://github.com/gusstone0729/Theory_of_Information_Abstraction)，这个站只做目录。

## 本地

需要 Node.js 22。

```bash
npm install
npm run dev
```

`npm run check` 做类型检查，`npm run build` 生成静态文件到 `dist/`。

## 发布

GitHub Pages 需要改成用 Actions 构建，而不是直接发布 `main` 根目录。

1. 合并到 `main`。
2. 打开仓库 Settings → Pages → Build and deployment，Source 选 **GitHub Actions**。
3. 如果 Deploy 那次没有成功，到 Actions 里重新运行 “Deploy to GitHub Pages”。

在改掉这个设置之前，Pages 仍会去找根目录的 `index.html`。合并之后、改设置之前，线上会暂时打不开。
