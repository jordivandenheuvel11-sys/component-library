---
name: Lumen
description: Een eigen React-bibliotheek in wit, grijs, zwart en één blauw accent.
colors:
  background: "#f5f5f5"
  surface: "#ffffff"
  foreground: "#111111"
  text-secondary: "#525252"
  border: "#e5e5e5"
  accent: "#2563eb"
  accent-subtle: "#eff4ff"
  danger: "#111111"
  dark-background: "#0a0a0a"
  dark-surface: "#171717"
typography:
  display:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 500
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
rounded:
  control: "12px"
  panel: "16px"
  surface: "20px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.control}"
    height: "44px"
---

# Design System: Lumen

## Overview

Lumen is een bibliotheek voor productschermen. De pagina is koel grijs, vlakken zijn wit, tekst is zwart, en blauw markeert alleen actie, selectie en focus. Hiërarchie komt uit ruimte en lettergrootte. Kaarten hebben een volledige haarlijn, geen schaduw als decoratie.

## Colors

- Koel grijs (#f5f5f5) is de paginakleur.
- Zuiver wit (#ffffff) is het vlak van kaarten, velden en panelen.
- Lichtgrijs (#eeeeee) is de gedempte vulling van tabs, stages en geselecteerde rijen.
- Zwart (#111111) is primaire tekst en de inktknop.
- Grijs (#525252 en #737373) is secundaire en gedempte tekst.
- Blauw (#2563eb) is de primaire actie, de geselecteerde staat en de focusring.
- Een fout of een destructieve actie blijft in zwart, met een sterkere rand en een duidelijk label.
- In het donkere thema is de pagina #0a0a0a, het vlak #171717 en het accent #60a5fa.

## Typography

Manrope draagt zowel koppen als lopende tekst. Koppen zijn 500, lopende tekst is 400 op 16px. IBM Plex Mono is alleen voor code en sneltoetsen. Koppen hebben een strakke letterspatiëring, nooit strakker dan -0.04em.

## Layout

Ruimte volgt 4, 8, 12, 16, 24, 32, 48, 64 en 96. Een groep zit dicht op elkaar; tussen secties zit meer lucht. De documentatie gebruikt een zijbalk van 240px en een leeskolom. Op 375px valt de zijbalk weg en blijft de inhoud binnen 16px marge.

## Elevation & Depth

Rustende vlakken zijn vlak, met een haarlijn. Een zwevend menu of een dialoog krijgt een zachte schaduw met een verticale verschuiving. Er is geen gekleurde gloed en geen achtergrondverloop.

## Shapes

Bediening heeft hoeken van 12px. Panelen hebben 16px. Grotere vlakken hebben 20px. Een kind binnen een vlak volgt de buitenradius min de tussenruimte, zolang die uitkomst groter is dan 2px.

## Motion

Beweging legt uit waar iets vandaan komt en wat er veranderde. Binnenkomen gebruikt opacity en transform, met ease-out `cubic-bezier(0.23, 1, 0.32, 1)`. Er is geen stuiter en geen ease-in.

- 140ms voor hover, drukken, tooltip en vertrek.
- 180ms voor menu, tab, schakelaar en lijstkeuze.
- 240ms voor dialoog, lade, blad en pagina-inhoud.
- Grafieken tekenen in 480 tot 640ms, van de basis of van links, zodat de waarde leesbaar blijft.
- Lijsten en kaarten komen kort na elkaar binnen, met 40ms tussenstappen.
- Een lade schuift van rechts. Een blad komt van onder. Een menu groeit vanaf de knop.
- Bij verminderde beweging verdwijnt de verplaatsing en blijft de wissel direct.

## Components

- Knoppen zijn 44px hoog, met een primaire blauwe vulling, een witte secundaire knop, een spookknop en een inktknop. Indrukken schaalt naar 0.98. Laden houdt de breedte vast.
- Velden zijn 44px hoog, met tekst van 16px, een zichtbaar label en een blauwe rand bij focus.
- Kaarten zijn wit, met een volledige rand van 1px en 16px radius. Er zijn gewone kaarten, cijferkaarten, beeldkaarten, profielkaarten en keuzekaarten.
- Overlagen komen binnen in 240ms en gaan weg in 140ms. Beweging gebruikt transform en opacity. Bij verminderde beweging blijft alleen een korte opacity-wissel.

## Do's and Don'ts

- Gebruik blauw voor de ene primaire actie op een scherm.
- Zet hover alleen aan als de aanwijzer kan zweven.
- Noem een knop naar de actie: "Bewaar wijzigingen", niet "Verstuur".
- Gebruik geen verloop, geen eenzijdige rand en geen stuiterende beweging.
- Gebruik geen nep-logo's, nep-cijfers of verzonnen testimonials.
