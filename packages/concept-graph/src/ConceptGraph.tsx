import { useEffect, useState } from "react";
import { ConceptFlow } from "./ConceptFlow";
import { ConceptSpace } from "./ConceptSpace";
import { loadGraph } from "./load";
import type { ConceptGraphData, GraphTone, GraphVariant, Locale } from "./types";
import { ui } from "./ui";
import "./style.css";

export function ConceptGraph({
  source,
  locale,
  variant,
  picks = true,
  detail = true,
  tone = "paper",
}: {
  source: string | ConceptGraphData;
  locale: Locale;
  variant: GraphVariant;
  picks?: boolean;
  detail?: boolean;
  tone?: GraphTone;
}) {
  const [data, setData] = useState<ConceptGraphData | null>(typeof source === "string" ? null : source);
  const [failed, setFailed] = useState(false);
  const copy = ui[locale];

  useEffect(() => {
    if (typeof source !== "string") {
      setData(source);
      setFailed(false);
      return;
    }
    let live = true;
    setFailed(false);
    setData(null);
    loadGraph(source).then(
      (graph) => {
        if (live) setData(graph);
      },
      () => {
        if (live) setFailed(true);
      },
    );
    return () => {
      live = false;
    };
  }, [source]);

  if (failed) return <p className="cg-status">{copy.error}</p>;
  if (!data) return <p className="cg-status">{copy.loading}</p>;
  return variant === "flow" ? (
    <ConceptFlow data={data} locale={locale} picks={picks} detail={detail} tone={tone} />
  ) : (
    <ConceptSpace data={data} locale={locale} picks={picks} detail={detail} tone={tone} />
  );
}
