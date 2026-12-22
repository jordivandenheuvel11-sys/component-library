import Link from "next/link";
import { Demo } from "@/components/docs/demos";
import { catalog, componentCategories, itemHref, type CatalogKind } from "@/lib/catalog";

export function LibraryIndex({
  kind,
  title,
  lead,
}: {
  kind: CatalogKind;
  title: string;
  lead: string;
}) {
  const items = catalog.filter((item) => item.kind === kind);
  const groups = kind === "component" ? componentCategories : [...new Set(items.map((item) => item.category))];

  return (
    <article className="index">
        <h1 className="index-title">{title}</h1>
        <p className="index-lead">{lead}</p>
        {groups.map((category) => {
          const group = items.filter((item) => item.category === category);
          if (!group.length) return null;
          return (
            <section key={category} className="group">
              <h2>{category}</h2>
              <div className="card-grid">
                {group.map((item) => (
                  <article key={item.id} className="item-card">
                    <div className="item-stage"><Demo id={item.id} /></div>
                    <Link href={itemHref(item)}>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
    </article>
  );
}
