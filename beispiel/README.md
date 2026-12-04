# Beispiel-Website (Demo) – Dachdeckerei DAVIDACH

> **Demo, kein Produktionscode, nicht öffentlich hosten.** Zeigt die professionelle Gestaltung
> (Vollbild-Hero, dünne Headline, Blaugrau mit Hellblau, Liquid Glass) mit interaktiven Elementen, mit ruhiger Animation (nur „dezent“).

## Ansehen
Wegen Video und Schriften über einen lokalen Webserver öffnen (nicht per Doppelklick):
```bash
python3 -m http.server 8000 --directory beispiel
```
Dann `http://localhost:8000` im Browser.
Hinweis: Der einfache Python-Server unterstützt keine Range-Anfragen; im Video kann dort nicht gesprungen werden (es spielt trotzdem).
Cloudflare Pages unterstützt sie.

## Was interaktiv ist
Es gibt nur eine ruhige Animationsstufe („dezent“). Kein Umschalter, nichts wird im Browser gespeichert.

| Element | Verhalten |
|---|---|
| Hero | nur Schrift: Überschrift, Text, unterstrichene Textlinks (Telefon, WhatsApp, Anfrage); kein Knopf |
| Hintergrundvideo | läuft ruhig und pausiert außerhalb des Sichtbereichs; Steuerung als kleiner Textlink unten rechts im Hero |
| Inhalte beim Scrollen | blenden sanft ein |
| Dachform-Auswahl | Tabs, auch per Pfeiltasten |
| Leistungskarten | Details immer sichtbar |
| Ablauf | vier Karten, die beim Scrollen hervorgehoben werden |
| Vorher/Nachher | den runden Pfeil im Bild direkt ziehen (Maus, Touch, Stift) oder per Pfeiltasten/Home/End; auch Klick ins Bild |
| Anfrage-Assistent | 3 Schritte (Attrappe); Übergabe an WhatsApp/E-Mail mit vorausgefülltem Text |

**Immer:** Bei „Bewegung reduzieren“ im Betriebssystem sind alle Animationen aus und das Video steht.
Ohne JavaScript ist alles sichtbar und bedienbar (Assistent als normales Formular, alle Dachformen untereinander).

## Sicherheit
`_headers` enthält Beispiel-Header für die geschützte Vorschau (Cloudflare Pages): strenge CSP (`script-src 'self'`,
kein Inline-Skript, `form-action 'none'`), `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `noindex`.
Die Seite wurde mit dieser CSP getestet (keine Verstöße). HSTS erst auf der Live-Domain ergänzen.

## Geprüft (Playwright, Chromium)
Kein horizontales Scrollen bei 320/390/768/1024/1440 px · kein Fokus von der Navigation verdeckt ·
Menü, Tabs, Regler, Assistent (Fehlerfall, Erfolg, URL bleibt leer) · 0 JS-Fehler · 0 externe Anfragen beim Laden ·
reduzierte Bewegung · ohne JavaScript.

## Platzhalter und Herkunft
- `video/startseite.*` + `bilder/startseite-video-poster.jpg`: **KI-generiertes Video (Higgsfield)** des Auftraggebers, 1280×720,
  ohne Ton, zur nahtlosen Schleife gerechnet (letzte Sekunde blendet in den Anfang, 5 s). **Nutzungsrechte des Higgsfield-Tarifs
  vor einer Veröffentlichung prüfen** und auf der Seite als KI-generiert kennzeichnen (Fußzeile und gelber Hinweis im Hero).
  Es zeigt kein echtes Projekt des Betriebs.
- Gelbe Marker `[…]`: Angaben, die der Betrieb liefern oder bestätigen muss.
- Firmendaten (Name, Inhaber, Adresse, Telefon, WhatsApp, E-Mail, Leistungen): davidach.de, Stand 30.11.2026.

## Gestaltung
- **Hero:** Vollbild-Video mit neutralem, fast schwarzem Schleier. Kleine gesperrte Zeile, sehr große dünne Headline, nur Textlinks (keine Buttons), darunter ein Glas-Panel mit großen Kennzahlen. Navigation als schlanke Glas-Pille.
- **Kennzahlen:** „5 Leistungen“ ist belegbar (fünf Leistungsbereiche der bisherigen Website); „Projekte“ und „Gegründet“ sind gelbe Platzhalter, bis der Betrieb Zahlen liefert.
- **Farben:** Blaugrau `#222d38` (dunkel), `#eef2f5` (hell), Text `#2a3744`; Akzent Hellblau `#9dcdf3` (auf Dunkel), `#cfe6f9` (kleine Schrift auf dem Video), `#1f5c8a` (Links/Ziffern auf Hell).
- **Runde Buttons** (alle Pillenform) überall außer im Hero: Dachform-Auswahl, Konfigurator, Anfrage-Assistent. (Die feste Handy-Leiste wurde am 2026-12-04 auf Wunsch entfernt.)
- **Liquid Glass:** Navigation, Hero-Panel, Leistungs-Karten, Konfigurator-Karte (halbtransparent, Weichzeichner, helle Kante).
- **Kontrast:** Jeder Text wurde gegen den echten Hintergrund gemessen (Video zu vier Zeitpunkten, Glas auf weichgezeichnetem Foto, Navigation über hellen Flächen): niedrigster Wert 4,8:1 (Soll 4,5:1).

## Schriften
Inter (Rasmus Andersson, SIL OFL 1.1), Stärken 200–500, lokale Latin-Teilmenge aus `@fontsource/inter` 5.3.0 – Lizenz und Herkunft in `fonts/inter/`.
