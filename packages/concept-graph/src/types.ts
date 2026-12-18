export type Locale = "zh" | "en";

export type Localized = {
  zh: string;
  en: string;
};

export type ConceptField = {
  label: Localized;
  value: Localized;
};

/** 一个点。里面装着要读的信息，坐标同时给平面图和立体图用。 */
export type ConceptNodeData = {
  id: string;
  label: Localized;
  summary: Localized;
  fields?: ConceptField[];
  position: {
    x: number;
    y: number;
    z: number;
  };
};

/** 一条有方向的线。weight 是粗细，color 是颜色，都由数据决定。 */
export type ConceptEdgeData = {
  id: string;
  source: string;
  target: string;
  weight: number;
  color: string;
  label?: Localized;
};

export type ConceptGraphData = {
  nodes: ConceptNodeData[];
  edges: ConceptEdgeData[];
};

export type GraphVariant = "space" | "flow";

export type GraphTone = "paper" | "ink";
