import Link from "next/link";
import { catalog, componentCategories, itemHref } from "@/lib/catalog";

export function DocsNav({ current }: { current?: string }) {
  return (
    <aside className="sidebar">
      <h2>Documentatie</h2>
      <Link href="/docs/introduction" aria-current={current === "introduction" ? "page" : undefined}>Introductie</Link>
      <Link href="/docs/installation" aria-current={current === "installation" ? "page" : undefined}>Installatie</Link>
      <Link href="/docs/theming" aria-current={current === "theming" ? "page" : undefined}>Thema</Link>
      <Link href="/docs/choosing" aria-current={current === "choosing" ? "page" : undefined}>Kiezen</Link>
      {componentCategories.map((category) => (
        <div key={category}>
          <h2>{category}</h2>
          {catalog
            .filter((item) => item.kind === "component" && item.category === category)
            .map((item) => (
              <Link key={item.id} href={itemHref(item)} aria-current={current === item.id ? "page" : undefined}>
                {item.title}
              </Link>
            ))}
        </div>
      ))}
      <h2>Blokken</h2>
      {catalog.filter((item) => item.kind === "block").map((item) => (
        <Link key={item.id} href={itemHref(item)} aria-current={current === item.id ? "page" : undefined}>{item.title}</Link>
      ))}
      <h2>Schermen</h2>
      {catalog.filter((item) => item.kind === "screen").map((item) => (
        <Link key={item.id} href={itemHref(item)} aria-current={current === item.id ? "page" : undefined}>{item.title}</Link>
      ))}
    </aside>
  );
}
