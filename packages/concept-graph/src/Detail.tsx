import type { ConceptGraphData, Locale } from "./types";
import { textOf, ui } from "./ui";

export function Detail({
  data,
  locale,
  selected,
  onSelect,
  picks = true,
}: {
  data: ConceptGraphData;
  locale: Locale;
  selected: string;
  onSelect: (id: string) => void;
  picks?: boolean;
}) {
  const copy = ui[locale];
  const node = data.nodes.find((item) => item.id === selected) ?? data.nodes[0];
  if (!node) return <p className="cg-status">{copy.empty}</p>;
  const links = data.edges.filter((edge) => edge.source === node.id || edge.target === node.id);
  const nameOf = (id: string) => {
    const match = data.nodes.find((item) => item.id === id);
    return match ? textOf(match.label, locale) : id;
  };

  return (
    <div className="cg-shell">
      {picks ? (
        <div className="cg-picks" role="listbox" aria-label={copy.points}>
          {data.nodes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === node.id}
              onClick={() => onSelect(item.id)}
            >
              {textOf(item.label, locale)}
            </button>
          ))}
        </div>
      ) : null}
      <section className="cg-detail" aria-live="polite">
        <p className="cg-kicker">{copy.detail}</p>
        <h3>{textOf(node.label, locale)}</h3>
        <p>{textOf(node.summary, locale)}</p>
        {node.fields && node.fields.length > 0 ? (
          <ul className="cg-fields">
            {node.fields.map((field) => (
              <li key={textOf(field.label, locale)}>
                <span>{textOf(field.label, locale)}</span>
                <span>{textOf(field.value, locale)}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {links.length > 0 ? (
          <>
            <p className="cg-kicker">{copy.links}</p>
            <ul className="cg-links">
              {links.map((edge) => {
                const outbound = edge.source === node.id;
                const other = outbound ? edge.target : edge.source;
                return (
                  <li key={edge.id}>
                    <button type="button" onClick={() => onSelect(other)}>
                      <i className="cg-swatch" style={{ background: edge.color }} aria-hidden="true" />
                      {outbound ? copy.toward : copy.from} {nameOf(other)}
                      <span>
                        {" "}
                        · {copy.weight} {edge.weight}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}
      </section>
    </div>
  );
}
