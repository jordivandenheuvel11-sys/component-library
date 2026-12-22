import { CodeBlock } from "@/registry/components/code-block/code-block";
import { DocsNav } from "@/components/docs/docs-nav";
import { PreviewPanel } from "@/components/docs/preview-panel";
import { InstallCommand } from "@/components/docs/install-command";
import { itemHref, kindLabel, type CatalogItem } from "@/lib/catalog";

export function ItemPage({ item }: { item: CatalogItem }) {
  const base = itemHref(item).replace(`/${item.id}`, "");
  return (
    <div className="docs">
      <DocsNav current={item.id} />
      <article className="article">
        <p className="crumb"><a href={base}>{kindLabel(item.kind)}</a> › {item.title}</p>
        <h1>{item.title}</h1>
        <p className="lead">{item.description}</p>
        <div style={{ marginTop: 16 }}>
          <InstallCommand id={item.id} />
        </div>
        <PreviewPanel id={item.id} usage={item.usage} />
        <div className="prose">
          <h2>Wanneer gebruiken</h2>
          <p>{item.whenToUse}</p>
          <h2>Wanneer niet</h2>
          <p>{item.whenNotToUse}</p>
          <h2>Installatie</h2>
          <p>Installeer eerst de tokens, daarna dit item. De bestanden komen in je project en blijven van jou.</p>
          <h2>Gebruik</h2>
          <CodeBlock code={item.usage} />
          {item.props.length ? (
            <>
              <h2>API</h2>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Prop</th>
                      <th>Type</th>
                      <th>Standaard</th>
                      <th>Beschrijving</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.props.map((prop) => (
                      <tr key={prop.name}>
                        <td>{prop.name}</td>
                        <td>{prop.type}</td>
                        <td>{prop.defaultValue}</td>
                        <td>{prop.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
          <h2>Toetsenbord en beweging</h2>
          <p>Bediening werkt met het toetsenbord. Beweging volgt prefers-reduced-motion.</p>
          <h2>Voor AI</h2>
          <p>
            De Markdown-versie staat op{" "}
            <a href={`${itemHref(item)}/markdown`}>{itemHref(item)}/markdown</a>.
          </p>
        </div>
      </article>
    </div>
  );
}

export function itemMarkdown(item: CatalogItem) {
  return `# ${item.title}

${item.description}

## Wanneer gebruiken

${item.whenToUse}

## Wanneer niet

${item.whenNotToUse}

## Installatie

\`\`\`bash
npx shadcn@latest add https://your-lumen-host/r/${item.id}.json
\`\`\`

## Gebruik

\`\`\`tsx
${item.usage}
\`\`\`
`;
}
