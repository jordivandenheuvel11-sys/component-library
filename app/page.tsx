import Link from "next/link";
import { Button } from "@/registry/components/button/button";
import { ChoiceCard } from "@/registry/components/choice-card/choice-card";
import { MetricCard } from "@/registry/components/metric-card/metric-card";
import { Demo } from "@/components/docs/demos";
import { catalog, itemHref } from "@/lib/catalog";

const featured = ["button", "choice-card", "dialog", "calendar", "login", "dashboard"];

export default function HomePage() {
  const components = catalog.filter((item) => item.kind === "component").length;
  const blocks = catalog.filter((item) => item.kind === "block").length;
  const screens = catalog.filter((item) => item.kind === "screen").length;
  const picks = featured.map((id) => catalog.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <main>
      <div className="hero-wrap">
        <section className="hero">
          <h1>Kies het stuk dat bij de taak hoort.</h1>
          <p>
            {components} componenten, {blocks} blokken en {screens} schermen. Gesorteerd op wat je aan het ontwerpen bent, niet op hoe het eruitziet.
          </p>
          <div className="hero-actions">
            <Link className="ink-link" href="/components">Bekijk componenten</Link>
            <Link className="ghost-link" href="/docs/choosing">Hoe je kiest</Link>
          </div>
          <div className="hero-specimen">
            <div style={{ width: 240 }}><MetricCard label="Open taken" value="14" hint="3 verlopen vandaag" /></div>
            <ChoiceCard options={[{ title: "Alleen ik", body: "Niemand anders ziet dit." }, { title: "Het team", body: "De werkruimte kijkt mee." }]} />
            <Button>Bewaar wijzigingen</Button>
          </div>
        </section>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Waar je mee begint</h2>
          <Link href="/components">Alle componenten</Link>
        </div>
        <div className="card-grid">
          {picks.map((item) => (
            <article key={item.id} className={item.id === "dashboard" ? "item-card item-card-wide" : "item-card"}>
              <div className="item-stage"><Demo id={item.id} /></div>
              <Link href={itemHref(item)}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Drie lagen</h2>
        </div>
        <div className="card-grid">
          <Link className="item-card" href="/components">
            <div className="item-stage">Eén taak</div>
            <strong>Componenten</strong>
            <span>Een knop, een veld, een dialoog. Gebruik dit voor één beslissing op het scherm.</span>
          </Link>
          <Link className="item-card" href="/blocks">
            <div className="item-stage">Eén flow</div>
            <strong>Blokken</strong>
            <span>Inloggen, instellingen, een paginakop. Een afgerond stuk van een pagina.</span>
          </Link>
          <Link className="item-card" href="/screens">
            <div className="item-stage">Eén scherm</div>
            <strong>Schermen</strong>
            <span>Instellingen, overzicht, inbox en contacten. Hele views die je kunt aanpassen.</span>
          </Link>
        </div>
      </section>

      <section className="section faq">
        <div>
          <h2>Vragen</h2>
          <p className="index-lead">Installeren, kiezen en aanpassen.</p>
        </div>
        <div>
          <details open>
            <summary>Hoe voeg ik iets toe?</summary>
            <p>Kopieer de bron, of installeer het item met de shadcn-CLI. De bestanden blijven in je project.</p>
          </details>
          <details>
            <summary>Component, blok of scherm?</summary>
            <p>Een component doet één taak. Een blok is een flow. Een scherm is een hele view met navigatie en inhoud.</p>
          </details>
          <details>
            <summary>Kan ik het uiterlijk wijzigen?</summary>
            <p>Ja. Pas de tokens aan, of wijzig het bestand zelf. Blauw markeert actie, selectie en focus.</p>
          </details>
        </div>
      </section>

      <footer className="site-footer">
        <span>Lumen. Bron die je houdt.</span>
        <nav>
          <Link href="/docs/installation">Installatie</Link>
          <Link href="/components">Componenten</Link>
          <Link href="/blocks">Blokken</Link>
          <Link href="/screens">Schermen</Link>
        </nav>
      </footer>
    </main>
  );
}
