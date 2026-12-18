import { Fragment, useMemo, useState } from "react";
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { inkLine } from "./ink";
import type { ConceptGraphData, GraphTone, Locale } from "./types";
import { textOf, ui } from "./ui";
import { Detail } from "./Detail";

type CardData = { label: string; summary: string; on: boolean };
type CardNode = Node<CardData, "concept">;

function ConceptCard({ data }: NodeProps<CardNode>) {
  const sides = [Position.Top, Position.Right, Position.Bottom, Position.Left];
  return (
    <article className={data.on ? "cg-card is-on" : "cg-card"}>
      {sides.map((side) => (
        <Fragment key={side}>
          <Handle id={`in-${side}`} type="target" position={side} />
          <Handle id={`out-${side}`} type="source" position={side} />
        </Fragment>
      ))}
      <strong>{data.label}</strong>
      <p>{data.summary}</p>
    </article>
  );
}

function ends(from: { x: number; y: number }, to: { x: number; y: number }) {
  const horizontal = Math.abs(to.x - from.x) >= Math.abs(to.y - from.y);
  if (horizontal) {
    return to.x >= from.x
      ? { sourceHandle: "out-right", targetHandle: "in-left" }
      : { sourceHandle: "out-left", targetHandle: "in-right" };
  }
  return to.y >= from.y
    ? { sourceHandle: "out-bottom", targetHandle: "in-top" }
    : { sourceHandle: "out-top", targetHandle: "in-bottom" };
}

const nodeTypes = { concept: ConceptCard };

export function ConceptFlow({
  data,
  locale,
  picks = true,
  detail = true,
  tone = "paper",
}: {
  data: ConceptGraphData;
  locale: Locale;
  picks?: boolean;
  detail?: boolean;
  tone?: GraphTone;
}) {
  const [selected, setSelected] = useState(data.nodes[0]?.id ?? "");
  const copy = ui[locale];
  const node = data.nodes.find((item) => item.id === selected) ?? data.nodes[0];

  const nodes = useMemo<CardNode[]>(
    () =>
      data.nodes.map((item) => ({
        id: item.id,
        type: "concept",
        position: { x: item.position.x * 210, y: item.position.y * 150 },
        data: {
          label: textOf(item.label, locale),
          summary: textOf(item.summary, locale),
          on: item.id === selected,
        },
        draggable: false,
        connectable: false,
      })),
    [data.nodes, locale, selected],
  );

  const edges = useMemo<Edge[]>(
    () =>
      data.edges.map((edge) => {
        const from = data.nodes.find((item) => item.id === edge.source);
        const to = data.nodes.find((item) => item.id === edge.target);
        const handles =
          from && to ? ends(from.position, to.position) : { sourceHandle: "out-right", targetHandle: "in-left" };
        return {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          ...handles,
          style: { stroke: tone === "ink" ? inkLine(edge.color) : edge.color, strokeWidth: edge.weight },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: tone === "ink" ? inkLine(edge.color) : edge.color,
            width: 18,
            height: 18,
          },
          label: edge.label ? textOf(edge.label, locale) : undefined,
        };
      }),
    [data.edges, data.nodes, locale, tone],
  );

  if (!node) return <p className="cg-status">{copy.empty}</p>;

  return (
    <div className={tone === "ink" ? "cg-shell cg-ink" : "cg-shell"}>
      <p className="cg-hint">{detail ? copy.flow : copy.move}</p>
      <div className="cg-flow">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.35}
          maxZoom={1.5}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable
          onNodeClick={(_event, item) => setSelected(item.id)}
        >
          <Background color={tone === "ink" ? "#4a4338" : "#d8d0c2"} gap={28} size={1} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
      {detail ? <Detail data={data} locale={locale} selected={node.id} onSelect={setSelected} picks={picks} /> : null}
    </div>
  );
}
