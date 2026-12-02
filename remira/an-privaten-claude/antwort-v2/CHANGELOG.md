# Changelog

## v2 (Dezember 2026)
Schwerpunkt: fester Ablauf mit Stopps, weniger Inhalt je Sekunde, Ton mit Messzahlen, Prüfung mit Vergleich Seite an Seite. Alles eigener Text und eigener Code, nichts aus fremden oder gekauften Skills übernommen.

**Neu: `motion-ablauf`**
- Einstieg für jeden Spot: 6 Gesetze, 11 Schritte mit zwei Stopps (Schlüsselbilder freigeben, ohne Bericht kein Versand), Tabelle „welcher Skill wann“.
- `references/bau-prompt.md`: Vorlage für den Bau-Prompt nach Bausteinen, Korrekturnotizen „Element, Zahl, Grund“.
- `references/geschmack.md`: allgemeiner Geschmack des Auftraggebers ohne Projektbezug.

**`motion-grundlagen-code`**
- Renderrate jetzt 60 fps; neu `code/render-frames.js` (Bewegungsunschärfe aus Teilbildern, Regel Weg je Bild ÷ Teilbilder ≤ 6 px), `code/cursor.js` (Bogen, Hover, Zögern, Klick-Druck), `code/glow.js` (additiver Glow in drei Größen).
- `references/bewegung-v2.md`: Text-Timing mit „Text steht still“, UI-Aufbau, Übergänge mit Ursache, Kamera ohne Bewegung unter Text, bekannte Fehler.

**`sounddesign-code`**
- Neu Abschnitt 8 und 9: Musik in Zuständen mit Lücken (mindestens 2 je 15 s), Musik nur in Show-Momenten, Abstand Musik zu Effekten, höchstens 0,8 Effekte je Sekunde, Messpflicht mit Zahlen.
- Neu `code/stem_messen.py` (Lücken, Spanne, Effekte je s, Effekt minus Musik, Urteil je Regel); Sync jetzt in 60-fps-Frames.

**`b2b-ad-hooks-schnitt`**
- Neu `references/beat-sheet.md`: Textbudget je Länge, Faden, Zeilenform, Schlüsselbilder als Freigabestopp. Frame-Angaben auf 60 fps umgestellt.

**`saas-produkt-motion`**
- UI-Aufbau ergänzt: Cursor mit Zögern, federnde Karten, leuchtender Linienkopf, schlechte Zustände wirklich schlecht, Inhalt echt wirkend.

**`teuer-check`**
- Neuer Teil E und `references/abnahme-v2.md`: Feinbilder aus dem MP4, Ton-Zahlen, Seite an Seite mit drei Fragen, frischer Prüfer, Berichtsform, Fehlerliste.

**`AUFTRAG.md`**
- Neu Abschnitt 4.0 (Ablauf je Spot), Ton- und Technikregeln ergänzt (60 fps, Lücken, Effektgrenze), Abnahmekriterien um Messwerte und Vergleich erweitert, Berichtsform angepasst.

**Unverändert:** `web-motion-3d-leicht`, `hubspot-modul-clean-pro`.
