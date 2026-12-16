const repository = "https://github.com/gusstone0729/Theory_of_Information_Abstraction";

export const theoryRepository = repository;

type Link = { href: string; label: string; external?: boolean };

export type ReadmePage = {
  title: string;
  lede: string;
  author: string;
  note?: string;
  description: string;
  chainTitle: string;
  chainBody: string;
  sections: Array<
    | { kind: "items" | "numbered"; heading: string; items: string[] }
    | { kind: "links"; heading: string; note?: string; links: Link[] }
  >;
};

export const readme: { zh: ReadmePage; en: ReadmePage } = {
  zh: {
    title: "信息抽象理论",
    lede: "本理论介于哲学、神经网络学、人工智能之间，是一套知识整合理论，帮助解决特定的疑问。本文稿可供免费阅读。未经许可，不得用于商业用途。",
    author: "作者：Gus Stone",
    description: "介于哲学、神经网络学与人工智能之间的知识整合理论，供免费阅读。",
    chainTitle: "网链",
    chainBody:
      "每个点里是一条信息，线从一点指向另一点。粗细是关系权重，颜色写在数据里。现在读的是站点上的一份 JSON。以后把地址换成后端接口，同一套组件会改读那一份。",
    sections: [
      {
        kind: "links",
        heading: "阅读入口",
        links: [
          { href: "/writing", label: "从目录开始阅读" },
          { href: `${repository}/blob/main/zh/index.md`, label: "在 GitHub 上读原文", external: true },
        ],
      },
      {
        kind: "items",
        heading: "公开说明",
        items: [
          "本理论部分论点非完全原创，许多借鉴了其他相关哲学家与科学家的相关理论观点。如有引用不当，欢迎指出，作者会修正。",
          "抽象理论部分与传统哲学中的抽象有较大区别，仅借用名字，仅为了方便大家快速理解的部分思路。",
          "本理论并非仅仅是观点假设，而是一套闭环的理论。只是作者的表达能力尚有欠缺，文稿将持续打磨。",
          "由个人总结、人工智能辅助，不涉及任何社会群体（不包含性别、组织、人群及政治相关内容）。",
          "理论完全免费开放阅读，代码系统正在个人研发，有任何疑问可互相交流。",
        ],
      },
      {
        kind: "numbered",
        heading: "理论目标",
        items: [
          "本理论旨在明确并结构化人抽象地理解事物的方式，并以多个信息点相互连接的形式，模仿复杂的思维与记忆。",
          "在这一结构之上，再将认知、目标、分析、转化、实践等人类日常逻辑推理方式固定下来，用以处理复杂事件。",
          "这些日常逻辑处理方式数量庞大，本理论将借用中国中式传统分类方式将它们归类，之后再系统化它们的前后关系。",
        ],
      },
      {
        kind: "items",
        heading: "关于代码实现",
        items: [
          "理论上可以写成完整的运行系统。这个系统与当前基于向量运算的人工智能有较大区别：非黑盒设计，所需计算更少。",
          "本人非编程专业，目前正在学习中，开发效率不高，有意合作的朋友可以联系我。",
          "目前借助现有的人工智能工具来编写代码。要达成可运行的系统，还需要更多细节设计。",
        ],
      },
      {
        kind: "links",
        heading: "授权",
        note: "本作品采用 CC BY-NC 4.0（署名-非商业性使用 4.0 国际）。可免费阅读、转载、翻译与非商业改编，但必须署名作者。任何商业使用须另行取得书面授权。",
        links: [
          {
            href: "https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans",
            label: "CC BY-NC 4.0",
            external: true,
          },
          { href: `${repository}/blob/main/LICENSE_NOTES.md`, label: "授权说明", external: true },
          { href: `${repository}/blob/main/LICENSE`, label: "完整法律文本", external: true },
          { href: "mailto:gusstone0729@gmail.com", label: "gusstone0729@gmail.com" },
        ],
      },
    ],
  },
  en: {
    title: "Theory of Information Abstraction",
    lede: "A systematic philosophical theory designed to work well together with artificial intelligence. The manuscript is free to read. Commercial use is not permitted without a license.",
    author: "Author: Gus Stone",
    note: "The English edition is still being translated. For now, the complete and authoritative text is the Chinese edition. This English page will be updated chapter by chapter. The English translation is AI-generated and may not be as precise as the Chinese original. In case of any discrepancy, the Chinese text prevails.",
    description:
      "A systematic philosophical theory designed to work well together with artificial intelligence. Free to read.",
    chainTitle: "The chain",
    chainBody:
      "Each point holds a piece of information, and each line runs from one point to another. Thickness is the relational weight, and color comes from the data. The page currently reads a JSON file on the site. Point the same component at a backend URL later, and it will read that instead.",
    sections: [
      {
        kind: "links",
        heading: "Where to start reading",
        links: [
          { href: "/en/writing", label: "Read the table of contents" },
          { href: `${repository}/blob/main/en/index.md`, label: "Read the original on GitHub", external: true },
        ],
      },
      {
        kind: "items",
        heading: "About this work",
        items: [
          "Not every idea here is wholly original. Many build on the theories of related philosophers and scientists. If any borrowing is improperly attributed, please point it out and the author will correct it.",
          "The abstraction portion of the theory differs considerably from the traditional philosophical notion of abstraction; only the name is borrowed, to help readers quickly grasp part of the idea.",
          "This theory is not merely a set of hypotheses; it is a closed-loop theory. The author's writing is still being refined, and the text will keep improving.",
          "The work is the author's own synthesis with assistance from AI. It concerns no social group and contains nothing about gender, organizations, demographics, or politics.",
          "The theory is open to read for free. A computational system based on it is under personal development, and discussion is welcome.",
        ],
      },
      {
        kind: "numbered",
        heading: "Aims of the theory",
        items: [
          "To clarify and structure the way humans abstract and understand things, and to model complex thought and memory as many interconnected information points.",
          "On top of that structure, to fix everyday human patterns of reasoning — cognition, goals, analysis, transformation, and practice — into forms that can handle complex situations.",
          "These everyday reasoning patterns are numerous. The theory organizes them using the traditional Chinese style of classification, and then systematizes how they relate to one another.",
        ],
      },
      {
        kind: "items",
        heading: "On a computational implementation",
        items: [
          "In principle it can be written as a complete runnable system. That system differs considerably from today's vector-based artificial intelligence: it is not a black-box design, and it needs less computation.",
          "The author is not a programmer by training and is still learning, so development is not very efficient. Anyone interested in collaborating is welcome to get in touch.",
          "Existing artificial-intelligence tools are being used only to help write the code. Reaching a runnable system still needs more detailed design.",
        ],
      },
      {
        kind: "links",
        heading: "License",
        note: "This work is licensed under CC BY-NC 4.0. You may read, repost, translate, and make non-commercial adaptations for free, as long as you credit the author. Any commercial use requires a separate written license.",
        links: [
          { href: "https://creativecommons.org/licenses/by-nc/4.0/", label: "CC BY-NC 4.0", external: true },
          { href: `${repository}/blob/main/LICENSE_NOTES.en.md`, label: "License notes", external: true },
          { href: `${repository}/blob/main/LICENSE`, label: "Full legal text", external: true },
          { href: "mailto:gusstone0729@gmail.com", label: "gusstone0729@gmail.com" },
        ],
      },
    ],
  },
};
