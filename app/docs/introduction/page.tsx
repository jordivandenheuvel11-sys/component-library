import { DocsNav } from "@/components/docs/docs-nav";

export default function IntroductionPage() {
  return (
    <div className="docs">
      <DocsNav current="introduction" />
      <article className="article prose">
        <h1>Introductie</h1>
        <p className="lead">Lumen is een React-bibliotheek. Je installeert de broncode, dus de code blijft in je project.</p>
        <h2>Wat je krijgt</h2>
        <ul>
          <li>Componenten voor één taak, gegroepeerd op wat ze doen.</li>
          <li>Blokken die die stukken tot een complete flow maken.</li>
          <li>Schermen voor instellingen, overzicht, inbox en contacten.</li>
          <li>Eén set tokens voor kleur, ruimte, letter en beweging.</li>
          <li>CSS-modules, dus de bibliotheek werkt met of zonder Tailwind.</li>
        </ul>
        <h2>Een pagina lezen</h2>
        <p>Elk item heeft een live voorbeeld, wanneer je het wel en niet gebruikt, en de bron. Druk op / of ⌘K om te zoeken.</p>
        <p><a href="/docs/choosing">Lees hoe je kiest</a> tussen een component, een blok en een scherm.</p>
      </article>
    </div>
  );
}
