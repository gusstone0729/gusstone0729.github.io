const repository = "https://github.com/gusstone0729/Theory_of_Information_Abstraction";

export const tocEn = `${repository}/blob/main/en/index.md`;

export type EnglishChapter = {
  id: string;
  label: string;
  title: string;
  note: string;
  entries: { title: string; summary?: string }[];
};

export const englishChapters: EnglishChapter[] = [
  {
    id: "foundations",
    label: "Chapter 1",
    title: "Foundations",
    note: "This chapter lays out the foundational theory on which every later chapter builds.",
    entries: [
      {
        title: "Basic Abstraction",
        summary: "From the totality of information received, one draws out and retains concepts, forming a web of concepts.",
      },
      {
        title: "The Structure of a Concept",
        summary:
          "A concept consists of information nodes and relational weights. Neither can exist alone, so the basic unit remains the concept.",
      },
      {
        title: "Association and Causality",
        summary: "Every relational weight has a direction. The cause comes first, then the effect.",
      },
      {
        title: "The Structure of Memory",
        summary: "A complete understanding of a thing or event is a chain that can grow, and that can also become fragile.",
      },
    ],
  },
  {
    id: "methods",
    label: "Chapter 2",
    title: "Methods of Operation",
    note: "A summary of the everyday tools of human thought, with an account of why combining them with the foundational theory matters.",
    entries: [
      { title: "Complex Abstraction" },
      { title: "Naming and Isolation" },
      { title: "Dynamic Goals" },
      { title: "Causal Transformation" },
      { title: "The Power of Belief" },
      { title: "The Capacity for Practice" },
      { title: "Experience and Memory" },
    ],
  },
  {
    id: "classification",
    label: "Chapter 3",
    title: "Chinese-Style Classification",
    note: "The operational methods are classified, and a model of the human behavioral system is used to order them and give them functions.",
    entries: [
      { title: "An Interesting Kind of Classification" },
      { title: "Sequential Logic" },
      { title: "Dynamic Equilibrium" },
      { title: "The Scratch Space" },
      { title: "Hypotheses and Anticipation" },
      { title: "Belief Overload" },
      { title: "Instinctive Isolation" },
    ],
  },
  {
    id: "cases",
    label: "Chapter 4",
    title: "Worked Examples",
    note: "Various examples are combined with the theory to test its claims.",
    entries: [
      { title: "Our Senses" },
      { title: "The Self as the Simplest Isolation" },
      { title: "Consciousness Is of Reality" },
      { title: "Vague Concepts" },
      { title: "Time Is Also a Concept" },
      { title: "The Classification of Emotion" },
      { title: "A Brief Account of Art" },
      { title: "The Concept of Tools" },
      { title: "Good, Bad, Good and Evil" },
      { title: "Free Will" },
    ],
  },
];
