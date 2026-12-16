import type { ConceptEdgeData, ConceptGraphData, ConceptNodeData, Localized } from "./types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function localized(value: unknown): Localized | null {
  if (!isRecord(value) || typeof value.zh !== "string" || typeof value.en !== "string") return null;
  return { zh: value.zh, en: value.en };
}

function nodeOf(value: unknown): ConceptNodeData | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  const label = localized(value.label);
  const summary = localized(value.summary);
  if (!label || !summary || !isRecord(value.position)) return null;
  const { x, y, z } = value.position;
  if (typeof x !== "number" || typeof y !== "number" || typeof z !== "number") return null;
  const fields = Array.isArray(value.fields)
    ? value.fields.flatMap((field) => {
        if (!isRecord(field)) return [];
        const fieldLabel = localized(field.label);
        const fieldValue = localized(field.value);
        return fieldLabel && fieldValue ? [{ label: fieldLabel, value: fieldValue }] : [];
      })
    : undefined;
  return { id: value.id, label, summary, fields, position: { x, y, z } };
}

function edgeOf(value: unknown): ConceptEdgeData | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  if (typeof value.source !== "string" || typeof value.target !== "string") return null;
  if (typeof value.weight !== "number" || typeof value.color !== "string") return null;
  const label = value.label === undefined ? undefined : localized(value.label);
  if (value.label !== undefined && !label) return null;
  return {
    id: value.id,
    source: value.source,
    target: value.target,
    weight: value.weight,
    color: value.color,
    label: label ?? undefined,
  };
}

/** 读取一份网链。url 可以是站点上的 JSON，也可以换成后端接口，形状要一致。 */
export async function loadGraph(url: string): Promise<ConceptGraphData> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`graph ${response.status}`);
  const body: unknown = await response.json();
  if (!isRecord(body) || !Array.isArray(body.nodes) || !Array.isArray(body.edges)) {
    throw new Error("graph shape");
  }
  const nodes = body.nodes.flatMap((item) => {
    const node = nodeOf(item);
    return node ? [node] : [];
  });
  const ids = new Set(nodes.map((node) => node.id));
  const edges = body.edges.flatMap((item) => {
    const edge = edgeOf(item);
    if (!edge || !ids.has(edge.source) || !ids.has(edge.target)) return [];
    return [edge];
  });
  if (nodes.length === 0) throw new Error("graph empty");
  return { nodes, edges };
}
