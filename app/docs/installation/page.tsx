import { CodeBlock } from "@/registry/components/code-block/code-block";
import { DocsNav } from "@/components/docs/docs-nav";

export default function InstallationPage() {
  return (
    <div className="docs">
      <DocsNav current="installation" />
      <article className="article prose">
        <h1>Installatie</h1>
        <p className="lead">Gebruik een React 19-project met TypeScript en de alias @/*. Tailwind is optioneel.</p>
        <h2>Tokens</h2>
        <CodeBlock language="bash" code={`npx shadcn@latest add https://your-lumen-host/r/lumen-foundation.json`} />
        <p>Importeer de tokens één keer in de root:</p>
        <CodeBlock code={`import "@/components/lumen/foundation.css";`} />
        <h2>Een component</h2>
        <CodeBlock language="bash" code={`npx shadcn@latest add https://your-lumen-host/r/button.json`} />
        <h2>Handmatig kopiëren</h2>
        <p>Open de registry-JSON van een item, kopieer elk bestand, en installeer de genoemde npm-pakketten.</p>
      </article>
    </div>
  );
}
