export type ToolNote = {
  id: string;
  name: string;
  icon: string;
  edge: string;
  level: string;
  sense: string;
};

export type ToolGroup = {
  id: string;
  title: string;
  note: string;
  tools: ToolNote[];
};

export const toolGroups: ToolGroup[] = [
  {
    id: "design",
    title: "艺术设计",
    note: "平面和矢量。把看见的东西收成可以交付的画面。",
    tools: [
      {
        id: "photoshop",
        name: "Photoshop",
        icon: "/folio/tools/photoshop.svg",
        edge: "#1277b8",
        level: "日常在用。图层、蒙版、修补和调色这些基本动作是顺的，能把一张图收到能交出去的程度。",
        sense: "它是把已经看见的东西修清楚的地方。合成可以做，但不会拿它从零画矢量。",
      },
      {
        id: "illustrator",
        name: "Illustrator",
        icon: "/folio/tools/illustrator.svg",
        edge: "#c46a00",
        level: "用来做标志、图标和放大之后仍然干净的线。钢笔和路径熟悉，复杂图案要慢慢搭。",
        sense: "它管的是边界。一个形一旦画准，放大、上色、复用都从这里出发。",
      },
    ],
  },
  {
    id: "video",
    title: "视频制作",
    note: "运动、剪辑和颜色。时间要有理由，颜色后定。",
    tools: [
      {
        id: "aftereffects",
        name: "After Effects",
        icon: "/folio/tools/aftereffects.svg",
        edge: "#6a6ad4",
        level: "能做关键帧、遮罩和一层一层的运动。表达式和很深的合成还在学。",
        sense: "它不是剪辑台，是让一张画动起来的地方。没有理由的运动，只是在抖。",
      },
      {
        id: "premiere",
        name: "Premiere",
        icon: "/folio/tools/premiere.svg",
        edge: "#6a6ad4",
        level: "能把素材剪成一条片子，处理剪切、字幕、简单转场和输出。",
        sense: "剪辑是在选时间。留下的每一段都要能接上下一段，而不是把素材堆满。",
      },
      {
        id: "davinci",
        name: "达芬奇",
        icon: "/folio/tools/davinci.svg",
        edge: "#000000",
        level: "调色的基本流程用过。节点和一级校色能把一场戏的颜色拉齐。精细的二级和降噪还不算熟。",
        sense: "颜色是后面才定的一层。先把剪辑定下来，再用它把光线和气氛说清楚。",
      },
    ],
  },
  {
    id: "code",
    title: "程序",
    note: "初、中级。把说得清的步骤写成可以再跑一遍的东西。",
    tools: [
      {
        id: "python",
        name: "Python",
        icon: "/folio/tools/python.svg",
        edge: "#c9a227",
        level: "初、中级。能写脚本处理文件、整理目录，把重复的步骤交给程序。",
        sense: "它适合把一件说得清的事做成可以再跑一遍的步骤。界面不是我用它的主场。",
      },
      {
        id: "typescript",
        name: "TypeScript",
        icon: "/folio/tools/typescript.svg",
        edge: "#1d4f8f",
        level: "正在用来做这个网站。类型、组件和页面结构能读写，复杂的类型还要停下来查。",
        sense: "它让页面上的数据和结构先说清楚，再动手写。错会在运行之前露出来。",
      },
    ],
  },
  {
    id: "ai",
    title: "人工智能",
    note: "用来一起改、对照和把散的想法收成句子。判断仍要自己做。",
    tools: [
      {
        id: "grok",
        name: "Grok Build",
        icon: "/folio/tools/grok.svg",
        edge: "#000000",
        level: "用它一起改这个网站。能把要求说清楚，看它改出来的页面，再指出哪里要重来。",
        sense: "它是一起干活的，不是替我做决定的。页面最后长什么样，还是要自己看过。",
      },
      {
        id: "hermes",
        name: "Hermes",
        icon: "/folio/tools/hermes.svg",
        edge: "#000000",
        level: "用来对话、整理一段想法，或让它先起草再自己改。还没有把它嵌进固定的流程。",
        sense: "它适合把散的想法收成能读的句子。对不对，仍然要自己看。",
      },
      {
        id: "deepseek",
        name: "DeepSeek Harness",
        icon: "/folio/tools/deepseek.svg",
        edge: "#24306e",
        level: "用来对照另一种模型的回答，看同一件事会不会被说偏。",
        sense: "多一个模型，是为了看见差别，不是为了多收集一种说法。",
      },
    ],
  },
];
