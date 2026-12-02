---
name: hubspot-modul-clean-pro
description: Eigene HubSpot-Module (fields.json, meta.json, module.html mit HubL, module.css, module.js) im Child-Theme von CLEAN Pro bauen, lokal prüfen und per HubSpot CLI als Dateien übergeben. Nutzen, sobald ein Abschnitt der REMIRA-Website (Hero mit Ring, Scroll-Bühne, Produktkarten, Zahlen, Kontakt/Demo) als Modul entsteht oder ein Modul im Editor falsch aussieht, nicht ladet oder sich nicht bearbeiten lässt.
---
# HubSpot-Modul im CLEAN-Pro-Child-Theme

Ergänzt `website` (hubspot.md). Hier: Dateiaufbau, Felder, HubL-Muster, Arbeitsablauf und Fallstricke. Es gibt keinen HubSpot-Zugang; geliefert werden Dateien, die Marketing oder eine Agentur einspielt. Die HubSpot-Stufe ist unbekannt: Funktionen, die Stufen betreffen (z. B. Repeater, Memberships, Serverless), als „zu klären“ markieren. Details, die hier als „prüfen“ stehen, vor dem Einspielen in der aktuellen HubSpot-Entwicklerdoku gegenlesen.

## 1. Ordnerstruktur (Child-Theme)
```
remira-child/
├─ theme.json  fields.json  (Farben, Schrift als Theme-Felder)
├─ css/  js/  fonts/   (Source Sans 3 lokal als .woff2)
├─ templates/  (Start, Commerce, Produkt, Kontakt als Seitenvorlagen)
└─ modules/
   └─ remira-hero-ring.module/
      ├─ meta.json   fields.json   module.html   module.css   module.js
```
Alle eigenen Module tragen das Präfix `remira-` (Ordner und CSS-Klassen). So kollidieren sie nicht mit den 35 Modulen des Parent-Themes.

## 2. Dateien eines Moduls
- `meta.json`: `label` (Name im Editor), `host_template_types` (`["PAGE"]`), `icon`, `is_available_for_new_content: true`, `global: false`. Keine externen Skripte eintragen, wenn sie das Modul selbst mitbringt.
- `fields.json`: Liste der Felder. Jedes Feld mit `name`, `label`, `type`, `default`. Typen, die gebraucht werden: `text`, `richtext`, `image`, `link`, `choice`, `boolean`, `number`, `color`, `group` (Gruppierung), `repeater` über `"occurrence": {"min": 1, "max": 6, "default": 3}`. Beispiel in `code/beispiel-modul.module/fields.json`.
- `module.html`: HubL. Felder als `{{ module.feldname }}`, Gruppen als `{{ module.gruppe.feld }}`, Wiederholungen mit `{% for item in module.karten %}`. Bild: `{{ module.bild.src }}`, `{{ module.bild.alt }}`, `width`/`height` immer ausgeben.
- `module.css`: gilt je Seite einmal, auch bei mehreren Instanzen. Alles mit Präfix `.remira-…`; keine globalen Resets.
- `module.js`: läuft einmal je Seite am Ende. Mehrere Instanzen: alle `[data-remira-hero]` per Schleife initialisieren, nie `getElementById`.

## 3. Muster
- Instanz-ID für Scoping: `{% set uid = 'rr-' ~ name %}` oder `data-`-Attribute; HubSpot liefert den Modulnamen in `name`.
- Optionen aus Choice-Feldern als Klassen: `class="remira-hero remira-hero--{{ module.layout }}"`.
- Editor-Vorschau: Animationen im Editor ruhig halten (`{% if is_in_editor %}` prüfen, ob die Variable in der Stufe vorhanden ist) und Inhalte immer im Endzustand zeigen. Der Editor lädt das Modul in einem Rahmen, in dem Scroll-Bühnen nicht funktionieren.
- Fester Endzustand ohne JS: Inhalt steht im HTML, Animation nur ergänzen (`web-motion-3d-leicht`).
- Texte als Felder, nie im Code. Alle sichtbaren Texte mit Standardwerten, auf Deutsch; Englisch über HubSpot-Mehrsprachigkeit (Variante der Seite), nicht über Felder-Duplikate.
- Bilder: Feld `image` mit `responsive: true`, `loading: lazy` außer beim Hero (`fetchpriority="high"`).
- Farben: Theme-Felder des Child-Themes nutzen (`#41B6E6` als Akzent), keine festen Hex-Werte im Modul-CSS außer den Ringfarben.
- Schrift: Source Sans 3 lokal im Theme-Ordner (`@font-face` mit `font-display: swap`), nie Google Fonts.

## 4. Arbeitsablauf mit der HubSpot-CLI (ohne Zugang: nur lokal)
1. Lokal in einer Kopie des Child-Themes arbeiten (Dateien, Git).
2. HTML-Vorschau: `module.html` mit einem kleinen Stub (JSON mit Beispielwerten, ein Node-Skript ersetzt `{{ module.x }}`) im Browser öffnen; Standbilder bei 1440, 390, 360 px prüfen. Das ersetzt nicht den Editor, deckt aber Layout und Motion ab.
3. Übergabe: `remira-motion-module.zip` oder der Ordner `modules/`. Marketing oder Agentur spielt ein mit `hs auth` (Konto verbinden), `hs upload <lokaler Pfad> <Pfad im Design Manager>`, bei Entwicklung `hs watch`. Aus dem Konto holen: `hs fetch`. Neues Modul-Gerüst: `hs create module`. Ob die Stufe Entwicklungsdateien über CLI erlaubt, ist zu klären.
4. Nach dem Upload: Modul in einer Testseite einfügen, im Editor Felder befüllen, Vorschau, dann „Veröffentlichen“ nur durch Marketing nach Freigabe der Marketingleitung.

## 5. Fallstricke
- `module.js` läuft nur einmal je Seite; zwei Instanzen ohne Schleife teilen sich Zustand.
- Felder umbenennen löscht Inhalte auf bestehenden Seiten. Neue Felder anlegen, alte erst nach Migration entfernen.
- Felder in einer Gruppe mit Repeater: Tiefe klein halten (zwei Ebenen), sonst wird der Editor unübersichtlich.
- CSS des Parent-Themes ist spezifisch; eigene Regeln mit `.remira-…` plus Elternklasse, kein `!important`.
- Bilder ohne `width`/`height` verschieben das Layout (CLS).
- Große Videos und Galerien verschlechtern Lighthouse; Poster zuerst, Video lazy, `preload="none"`.
- Scroll-Bühnen: `overflow: hidden` auf Elternelementen bricht `position: sticky`; im Parent-Theme prüfen, ob ein Eltern-Wrapper `overflow` setzt (`overflow: clip` ist ein Ausweg).
- jQuery 1.12.4 und drei Slider-Bibliotheken aus der heutigen remira.com nicht ins Child-Theme übernehmen.
- Datenschutz: keine Drittanbieter-Skripte vor Einwilligung nachladen; Formular nur über das HubSpot-Formularmodul.
- CSS für Mega-Menü gehört ins Theme, nicht ins Modul.

## 6. Abnahme je Modul
- Felder vollständig, Standardwerte sinnvoll, Editor-Beschriftungen auf Deutsch, Hilfetexte bei Choice-Feldern.
- Datei- und Klassennamen mit `remira-` Präfix; keine Konsolenfehler.
- 1440, 390 und 360 px, `prefers-reduced-motion`, Lighthouse mobil ≥ 90 auf der Testseite.
- Modul funktioniert zweimal auf derselben Seite.
- Teuer-Check (`teuer-check`) Teil A und C bestanden.

## 7. Gelernt (Startseite v2, 02.12.2026)
- `position: sticky` in einem Modul wirkt nur innerhalb des HubSpot-Wrappers (`hs_cos_wrapper`), der so hoch ist wie das Modul: Kopfzeile deshalb `position: fixed` plus Abstandhalter im Modul; Bühnen dürfen sticky sein (Wrapper = ganze Bühne).
- Basis-Regeln wie `.remira-page a { color: inherit }` schlagen Knopfklassen (weiße Schrift auf #41B6E6, Kontrast 2,3 : 1): Basis immer mit `:where(.remira-page) a` schreiben.
- Ring in 3D: Vorderseite emissiv mit der Original-SVG als Textur, ohne Fase, dann ist der ruhende 3D-Ring pixelgleich zum Standbild (Übergabe ohne Sprung). three 0.170 bleibt mit WebGLRenderer bei rund 142 KB gzip, das Budget 140 KB ist damit knapp nicht zu halten.
- Vorschau aus den Modulen: `child-theme/tools/build-vorschau.mjs` (HubL-Teilmenge mit Defaults aus fields.json), Prüfseite mit jedem Modul zweimal.
