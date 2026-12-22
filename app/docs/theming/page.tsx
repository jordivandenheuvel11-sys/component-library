import { DocsNav } from "@/components/docs/docs-nav";

export default function ThemingPage() {
  return (
    <div className="docs">
      <DocsNav current="theming" />
      <article className="article prose">
        <h1>Thema</h1>
        <p className="lead">Componenten lezen semantische tokens, geen losse kleuren.</p>
        <table className="table">
          <thead>
            <tr><th>Token</th><th>Gebruik</th></tr>
          </thead>
          <tbody>
            <tr><td>--background</td><td>De pagina achter alles</td></tr>
            <tr><td>--surface</td><td>Kaarten en velden</td></tr>
            <tr><td>--foreground</td><td>Primaire tekst</td></tr>
            <tr><td>--accent</td><td>Primaire actie, selectie en focus</td></tr>
            <tr><td>--radius-control</td><td>Knoppen en velden</td></tr>
          </tbody>
        </table>
        <h2>Donkere modus</h2>
        <p>Zet data-theme=&quot;dark&quot; op html.</p>
        <h2>Kleur</h2>
        <p>De pagina is wit of zwart. Blauw markeert de primaire actie, selectie en focus.</p>
      </article>
    </div>
  );
}
