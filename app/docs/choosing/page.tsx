import { DocsNav } from "@/components/docs/docs-nav";

export default function ChoosingPage() {
  return (
    <div className="docs">
      <DocsNav current="choosing" />
      <article className="article prose">
        <h1>Kiezen</h1>
        <p className="lead">Kies het item waarvan de taak klopt, niet het item dat er het meest op lijkt.</p>
        <h2>Eerst de laag</h2>
        <ul>
          <li>Eén bediening: een component.</li>
          <li>Een flow op een pagina: een blok.</li>
          <li>Een hele view met navigatie: een scherm.</li>
        </ul>
        <h2>Daarna de taak</h2>
        <ul>
          <li>Iets doen: Knop. Een gevaarlijke actie: Vasthouden om te bevestigen.</li>
          <li>Korte tekst: Invoerveld. Een keuze uit een lijst: Keuzelijst, of Combobox als de lijst lang is.</li>
          <li>Een datum: Kalender in een formulier, Datumkiezer als de datum naast andere velden staat.</li>
          <li>Een beslissing die aandacht vraagt: Dialoog. Werk naast de pagina: Lade.</li>
          <li>Niets te tonen: Lege staat, met de actie om het eerste item te maken.</li>
        </ul>
        <h2>Hetzelfde werk, hetzelfde item</h2>
        <p>Gebruik in een product één bevestiging, één menu en één tabel. Wissel niet van patroon per pagina.</p>
      </article>
    </div>
  );
}
