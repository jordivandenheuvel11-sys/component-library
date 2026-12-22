---
name: Lumen
description: Een eigen React-bibliotheek in wit, zwart en één blauw accent.
colors:
  background: "#f7f7f5"
  surface: "#ffffff"
  foreground: "#141414"
  text-secondary: "#5c5c58"
  border: "#e6e6e1"
  accent: "#1f5eff"
  accent-subtle: "#eef3ff"
  danger: "#8f2d2d"
  dark-background: "#000000"
  dark-surface: "#181818"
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

Lumen is een bibliotheek voor productschermen. De pagina is warm wit, tekst is bijna zwart, en blauw markeert alleen actie, selectie en focus. Hiërarchie komt uit ruimte en lettergrootte. Kaarten hebben een volledige haarlijn, geen schaduw als decoratie.

## Colors

- Warm papierwit (#f7f7f5) is de paginakleur.
- Zuiver wit (#ffffff) is het vlak van kaarten, velden en panelen.
- Bijna-zwart (#141414) is primaire tekst en de inktknop.
- Signaalblauw (#1f5eff) is de primaire actie, de geselecteerde staat en de focusring.
- Donkerrood (#8f2d2d) verschijnt alleen bij een fout of een destructieve actie.
- In het donkere thema is de pagina zwart (#000000) en het vlak #181818.

## Typography

Manrope draagt zowel koppen als lopende tekst. Koppen zijn 500, lopende tekst is 400 op 16px. IBM Plex Mono is alleen voor code en sneltoetsen. Koppen hebben een strakke letterspatiëring, nooit strakker dan -0.04em.

## Layout

Ruimte volgt 4, 8, 12, 16, 24, 32, 48, 64 en 96. Een groep zit dicht op elkaar; tussen secties zit meer lucht. De documentatie gebruikt een zijbalk van 240px en een leeskolom. Op 375px valt de zijbalk weg en blijft de inhoud binnen 16px marge.

## Elevation & Depth

Rustende vlakken zijn vlak, met een haarlijn. Een zwevend menu of een dialoog krijgt een zachte schaduw met een verticale verschuiving. Er is geen gekleurde gloed en geen achtergrondverloop.

## Shapes

Bediening heeft hoeken van 12px. Panelen hebben 16px. Grotere vlakken hebben 20px. Een kind binnen een vlak volgt de buitenradius min de tussenruimte, zolang die uitkomst groter is dan 2px.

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
