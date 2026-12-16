# @gusstone/concept-graph

网链组件。同一份数据可以画成两张图：

- `variant="flow"` 用 [xyflow](https://xyflow.com)（原来的 React Flow）把每个点展开成一块信息，线的粗细用 `weight`，颜色用 `color`。
- `variant="space"` 用 Three.js 把同一批点和线画成立体。xyflow 没有能直接用的正式 3D 渲染，所以立体这一层单独用 Three.js。

页面以外的地方要调用时，从这个包导入：

```tsx
import { ConceptGraph, loadGraph } from "@gusstone/concept-graph";

<ConceptGraph source="/graph.json" locale="zh" variant="flow" />
```

`source` 可以是地址，也可以是已经取到的对象。地址现在指向站点里的 `public/graph.json`。以后换成后端，只要那个接口返回同样的 JSON。

一个点：

```json
{
  "id": "concept",
  "label": { "zh": "概念结构", "en": "The Structure of a Concept" },
  "summary": { "zh": "……", "en": "……" },
  "fields": [{ "label": { "zh": "章节", "en": "Chapter" }, "value": { "zh": "理论基础", "en": "Foundations" } }],
  "position": { "x": 2.2, "y": 0.1, "z": 0.6 }
}
```

一条线从 `source` 指向 `target`。`weight` 是粗细，`color` 是颜色。`x` 和 `y` 是平面上的位置，`z` 是立体图里的前后。

这套形状对应理论里的说法：点是带着信息的概念，线是有方向、有权重的关系。组件不读取 Bios 仓库。
