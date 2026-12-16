const repository = "https://github.com/gusstone0729/Theory_of_Information_Abstraction";

export const tocZh = `${repository}/blob/main/zh/index.md`;
export const tocEn = `${repository}/blob/main/en/index.md`;
export const licenseUrl = "https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans";
export const licenseNotes = `${repository}/blob/main/LICENSE_NOTES.md`;
export const repositoryUrl = repository;

export const aims = [
  "明确并结构化人抽象地理解事物的方式，并以多个信息点相互连接的形式，模仿复杂的思维与记忆。",
  "在这一结构之上，再将认知、目标、分析、转化、实践等人类日常逻辑推理方\u2060式固定下来，用以处理复杂事件。",
  "这些日常逻辑处理方式数量庞大。先借用中式传统分类方式将它们归类，之后再系统化它们的前后关系。",
];

export type Entry = {
  title: string;
  summary: string;
  href: string;
};

export type Chapter = {
  id: string;
  label: string;
  title: string;
  note: string;
  entries: Entry[];
};

function entry(title: string, file: string, summary: string): Entry {
  return {
    title,
    summary,
    href: `${repository}/blob/main/zh/${encodeURIComponent(file)}`,
  };
}

export const chapters: Chapter[] = [
  {
    id: "foundations",
    label: "第一章",
    title: "理论基础",
    note: "后续章节的推理，完全基于这一章。",
    entries: [
      entry(
        "基础抽象",
        "1.1 基础抽象.md",
        "人从所接受的信息总和之中抽起一部分、留下一部分，并将这些概念连接起来保存。",
      ),
      entry(
        "概念结构",
        "1.2 概念结构.md",
        "概念是信息节点与关系权重构成的总合。二者单独存在无意义，所以基础单位仍是概念。",
      ),
      entry(
        "关联与因果",
        "1.3 关联与因果.md",
        "抽取时节点已带有关系；每个关系权重都应有方向，方向所表示的就是因果。",
      ),
      entry(
        "记忆结构",
        "1.4 记忆结构.md",
        "记忆保存的是网链结构；这条结构会增多，也容易因干扰而改变。",
      ),
    ],
  },
  {
    id: "methods",
    label: "第二章",
    title: "核心方法",
    note: "这五种方法没有先后，也不能单独运行。页面开场五个更深的点，指的就是它们。",
    entries: [
      entry(
        "复杂的抽象",
        "2.1 复杂的抽象.md",
        "用已相信的概念去匹配和抓取，完成一次抽取；匹配不上则降低权重，或新建概念。",
      ),
      entry(
        "命名与隔离",
        "2.2 命名与隔离.md",
        "命名给概念加上边界，隔离出可单独处理的单位，以便看清和传递。",
      ),
      entry(
        "动态目标",
        "2.3 动态目标.md",
        "抽象必须有目的；常通过转换间接目标去达成，并以相信判断是否达成。",
      ),
      entry(
        "因果转化",
        "2.4 因果转化.md",
        "在网链上拆开、合并并替换关系，把已有因果转化成能达成目标的新结构。",
      ),
      entry(
        "相信的力量",
        "2.5 相信的力量.md",
        "相信是关系权重的强弱，既是行动的抓手，也是结构运行的动力，并可通过因果转化传递。",
      ),
    ],
  },
  {
    id: "technique",
    label: "第三章",
    title: "拟人技术",
    note: "将操作方法加以分类，并模拟人类的行为系统，为其排序、增加功能。",
    entries: [
      entry("有趣的分类", "3.1 中式分类.md", "用五行作为一种粗的、能用的中式分类框架，而非医学定律。"),
      entry("顺序逻辑", "3.2 顺序逻辑.md", "身体、实践、经验、认知、相信与判断按顺序衔接，并循环反哺。"),
      entry("动态均衡", "3.3 动态均衡.md", "思维以自洽维持可运行的结构，并随新的反馈改写均衡。"),
      entry("暂存空间", "3.4 暂存空间.md", "当前被加载到工作位置上的那一部分概念网，边缘等待验证。"),
      entry("假设与预判", "3.5 假设与预判.md", "用已有经验推演未来；假设与预判是同一机制的不同跨度。"),
      entry("相信过载", "3.6 相信过载.md", "相信过强会覆盖判断、加重遗失，并把欲求误认为必要。"),
      entry("本能隔离", "3.7 本能与隔离.md", "自我可以把本能暂时分开，并选择是否遵从。"),
      entry("实践能力", "3.8 实践能力.md", "驱动、执行与反馈构成最基本的行动循环。"),
      entry("经验与记忆", "3.9 经验与记忆.md", "经验积成模糊认知，记忆在调取中被改写。"),
    ],
  },
  {
    id: "cases",
    label: "第四章",
    title: "实例探讨",
    note: "运用各种例子与理论结合，验证观点。",
    entries: [
      entry("我们的感官", "4.2 结构与规律.md", "四种物理感受之外，还有把感受织成概念的识别。"),
      entry("自我是最简单的隔离", "4.1 自我是最简单的隔离.md", "自我是把「我」与「非我」分开的基础能力。"),
      entry(
        "意识是现实的",
        "4.5 意识是现实的也是真实的.md",
        "意识所对的是抽象之后的现实，而非无法还原的真实。",
      ),
      entry("模糊的概念", "4.4 清晰和模糊的概念.md", "概念以相近程度被匹配，以几率被总结，并在时间里走宽。"),
      entry("时间也是概念", "4.3 两种知识.md", "时间是对变化的归类，是抽象的一个角度。"),
      entry("情感的分类", "4.6 情感的分类.md", "情感分为身体反应、感性判断，以及有相信参与的付出。"),
      entry("简述艺术", "4.7 简述艺术.md", "用技术封装感性，以克服感受难以直接传递的限度。"),
      entry("工具概念", "4.8 工具概念.md", "工具是抽象封装的功能单位，其用途由使用者的目标赋予。"),
      entry("好坏与善恶", "4.9 好坏与善恶.md", "善恶是对错在共同生活这一目标上的展开；给与拿是粗的方向。"),
      entry("自由意志", "4.10 自由意志.md", "自由是求生本能的泛化，须分清生存所需与自我欲求。"),
    ],
  },
];
