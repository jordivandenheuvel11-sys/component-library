# Lumen

React-componenten, blokken en schermen. Je installeert de bron, dus de code blijft van jou.

Lumen is een eigen bibliotheek in dezelfde vorm als copy-paste registries zoals [Arc UI](https://uiarc.dev) en [shadcn/ui](https://ui.shadcn.com): live documentatie, CSS-modules, gedeelde tokens en een registry die met de shadcn-CLI werkt. De stukken hier zijn voor deze repository geschreven. De catalogus is gesorteerd op taak, zodat je kiest wat je aan het ontwerpen bent.

## Wat erin zit

- Componenten voor acties, invoer, navigatie, overlagen, feedback, gegevens en tekst
- Blokken voor account, app-schil en paginastukken
- Schermen voor instellingen, overzicht, inbox en contacten
- Tokens in `registry/foundation.css`, met een licht en een donker thema
- Een documentatiesite met live voorbeelden, zoeken en Markdown-pagina’s
- `public/llms.txt` voor code-assistenten

## Documentatie starten

```bash
npm install
npm run registry
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Een item installeren

```bash
npx shadcn@latest add /r/lumen-foundation.json
npx shadcn@latest add /r/button.json
```

Importeer de tokens één keer:

```tsx
import "@/components/lumen/foundation.css";
```

Gebruik daarna een component:

```tsx
import { Button } from "@/components/lumen/components/button/button";
```

Zet `data-theme="dark"` op `<html>` voor het donkere thema. De pagina is bijna wit of bijna zwart. Blauw markeert de primaire actie, selectie en focus. Zwarte knoppen zijn voor de landingsactie.

## Indeling

```text
registry/foundation.css     tokens
registry/components/<id>/   componenten
registry/blocks/<id>/       blokken
registry/screens/<id>/      schermen
public/r/<id>.json          registry-items
app/                        documentatiesite
```

## Licentie

MIT
