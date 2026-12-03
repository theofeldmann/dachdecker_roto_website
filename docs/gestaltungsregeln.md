# Gestaltungsregeln – Beispiel-Website Dachdeckerei DAVIDACH

Stand 2026-12-03, geprüft gegen den Code durch einen unabhängigen Agenten. Gilt für `beispiel/` (Entwurf mit Platzhaltern).
Alle Werte stammen aus `beispiel/stil.css`, `index.html` und `app.js`. Die Vorgaben des Auftraggebers stehen zusätzlich in
`CLAUDE.md`. Bei Widerspruch gilt, was der Auftraggeber zuletzt gesagt hat. **Wer die Gestaltung ändert, führt dieses Dokument nach.**

---

## 1. Grundsätze

1. **Professionell und ruhig:** Vollbild-Hero mit Video, sehr große dünne Headline, viel Weißraum, wenige Farben.
2. **Gedecktes Blaugrau mit hellblauem Akzent.** Kein Marineblau-Schleier über dem Video (der Schleier ist neutral fast schwarz).
3. **Rund:** Buttons sind Pillen, Karten haben große Rundungen (28 px), die Navigation ist eine Pille.
4. **Liquid Glass** nur dort, wo ein Bild oder Video dahinter liegt oder die Fläche dunkel genug ist (siehe Abschnitt 6).
5. **Hero nur Schrift:** Im oberen Bereich der Startseite gibt es keine Buttons (einzige Ausnahme: der winzige Textlink „Video anhalten“).
6. **Keine erfundenen Inhalte:** Zahlen, Bewertungen, Preise, Zusagen nur mit Beleg, sonst gelber Platzhalter.
7. **Barrierefrei vor schön:** Kontrast, Fokus, Tastatur, „Bewegung reduzieren“, ohne JavaScript nutzbar.

---

## 2. Navigation (schlanke Glas-Pille)

### Aussehen
| Eigenschaft | Wert |
|---|---|
| Form | Pille, Höhe 56 px (3,5 rem), Radius 999 px; Innenabstand links 1,4 rem, rechts 0,5 rem |
| Hintergrund | `rgba(24,31,39,.72)` + Weichzeichner 20 px + Sättigung 150 %, Rand 1 px `rgba(255,255,255,.18)`, helle Innenkante, weicher Schatten |
| Breite | höchstens 76 rem minus 2 × Seitenrand; Seitenrand 20 px am Handy, 40 px ab 50 rem (800 px) |
| Position | `sticky` oben, `z-index` 40. **Schwebt über dem Hero:** Der Hero beginnt unter der Pille (`margin-top` = −`--kopf-h` = −4,75 rem, Innenabstand oben `--kopf-h` + 3 rem, am Handy + 0,5 rem) |
| Klicks | Der äußere Rahmen (`.kopf`) hat `pointer-events:none`, nur die Pille nimmt Klicks an. Daneben bleibt der Hero anklickbar |
| Wortmarke links | „DAVIDACH“, 15 px, Gewicht 500, Großbuchstaben, Sperrung 0,24 em, weiß; für Screenreader steht der volle Name dahinter („Dachdeckerei e.K., Startseite“) |

### Inhalt
- **Mitte (ab 72 rem = 1152 px):** Leistungen · Referenzen · Über uns · Dachfenster-Konfigurator · Kontakt. Schrift 15 px, Gewicht 300, weiß, Abstand 1,6 rem, kein Umbruch, Hover hellblau, Trefferfläche 44 px hoch.
- **Rechts (ab 72 rem):** nur die Telefonnummer als unterstrichener Textlink (Gewicht 500, 15 px). **Ab 90 rem (1440 px)** kommen WhatsApp und Anfrage dazu, alle drei gleich gestaltet.
  Zwischen 1152 und 1439 px steht im Kopf bewusst nur das Telefon (Platzgründe). Im Hero und in der Handy-Leiste sind alle drei gleich stark sichtbar.
- **Unter 72 rem:** Statt der Links ein **Menü-Schalter** (44 px hoch, Icon + Text „Menü“, `aria-expanded` und `aria-controls`). Er öffnet ein Glas-Menü 0,5 rem unter der Pille über die volle Pillenbreite (`rgba(24,31,39,.92)`, Weichzeichner 20 px ohne Sättigung, Radius 28 px, Links Gewicht 400 mit feinen Trennlinien).
  Die Kopf-Kontaktlinks sind unter 72 rem ausgeblendet (dort stehen Hero-Links und Handy-Leiste).
- **Keine Buttons in der Navigation, nur Textlinks. Einzige Ausnahme: der Menü-Schalter am Handy.** Er ist ein Bedienelement ohne Ersatz und deshalb eine runde Pille.
  *Das ist eine Annahme und muss der Auftraggeber bestätigen (er hatte „im Kopf nur Textlinks“ gesagt, später „runde Buttons überall außer im Hero“).*
- **Eine Menüliste im Quelltext** (kein zweites Menü). Jeder Menüpunkt kommt einmal vor. Die Kontaktwege dürfen zusätzlich im Kopf, im Hero und in der Leiste stehen; „Kontakt“ und „Anfrage“ zeigen beide auf `#kontakt`.
- **Beschriftungen für Screenreader:** Menü `aria-label="Hauptmenü"`, Kopf-Kontaktgruppe „Direktkontakt“, Handy-Leiste „Schnellkontakt“ (jeder Name nur einmal).
- Der Menü-Schalter ist ohne JavaScript ausgeblendet.

### Verhalten (Handy-Menü)
- Schließt mit **Escape** (wirkt seitenweit; Fokus springt zurück auf den Schalter), per **Klick außerhalb**, per **Klick auf einen Link** und wenn der **Fokus per Tab auf ein Element außerhalb** wandert. Shift+Tab zurück auf den Schalter lässt es offen (gewollt).
- **Aktive Seite:** Die Seite hat nur eine Ebene. `aria-current="page"` trägt die Wortmarke. Menülinks sind Anker ohne aktiven Zustand. Bei mehreren Seiten bekommt der Menülink der aktuellen Seite `aria-current="page"`.
- Anker-Sprünge landen nicht unter der Pille (`scroll-padding-top` 6 rem).
- Erster Tabstopp der Seite ist „Zum Inhalt springen“ (`z-index` 100).

### Ohne JavaScript
Die Pille ist keine schwebende Pille mehr: nicht sticky, Radius 28 px, deckend `#222d38`, die Menüpunkte stehen als eigene Zeile nebeneinander. Der Hero beginnt darunter (kein Überlappen).
**Es darf nie ein Menüpunkt vom Hero verdeckt werden.**

### Lesbarkeit
- Weiße Schrift auf der Pille muss auch über **hellen Abschnitten** ≥ 4,5:1 haben. Gemessen: 6,56:1.
- **Deckkraft der Pille nicht unter 0,66 senken** (bei 0,72 ist die Pille über Weiß noch dunkel genug).
- Fokusring in der Navigation: 3 px hellblau `#9dcdf3`, Abstand 3 px.

---

## 3. Farben

| Rolle | Wert | Verwendung |
|---|---|---|
| Blaugrau dunkel | `#222d38` | Fuß, Kontaktkasten, gewählter Tab, Hauptknöpfe auf Hell |
| Entwurfs-Streifen | `#171f27` | Streifen ganz oben |
| Hintergrund hell | `#eef2f5` | Seitengrund |
| Fläche | `#ffffff` | Karten und Abschnitte auf Hell |
| Text | `#2a3744` | Fließtext (10,8:1 auf Hell) |
| Text sehr dunkel | `#18222c` | Überschriften |
| Text gedämpft | `#566879` | Einleitungen, Nebentexte (5,1:1) |
| Akzent hellblau | `#9dcdf3` | Fokus, Akzente und Knopf auf Dunkel, Labels und Linien im Hero |
| Akzent hellblau, heller | `#cfe6f9` | kleine Schrift über dem Video (gesperrte Zeile) |
| Akzent hellblau, dunkel | `#1f5c8a` | Links, Ziffern, Linien, Fokus auf Hell (≥ 6,3:1) |
| Akzent weich | `#dcecf8` | Platzhalterflächen, gewählte Antwort |
| Linie dekorativ | `#d3dce5` | feine Trenner |
| Rand von Bedienelementen | `#7f93a6` | **nur auf Weiß** (3,17:1; auf `#eef2f5` nur 2,8:1) |
| Eingabefeld-Rand / Platzhalter-Rand | `#66778a` / `#8aa3b8` | |
| Fehler | `#a4161a` | Fehlermeldungen (7,8:1) |
| Platzhalter-Marker | `#fff3b0` | gelber Marker, Text `#18222c` (14,3:1) |

**Regeln**
1. Hellblau `#9dcdf3` **nie als Textfarbe auf hellem Grund** (zu schwach), dort `#1f5c8a`.
2. Auf dem Video-Hero keine blauen Flächen, der Schleier ist `rgba(10,11,14, .62 / .52 / .78)` (oben / Mitte / unten).
3. Jede Schrift gegen den **hellsten Punkt** ihres Hintergrunds messen: ≥ 4,5:1 (große Schrift ≥ 3:1). Bei Videotausch oder Schleier-Änderung neu messen.

---

## 4. Typografie

- **Schrift:** Inter, lokal (`fonts/inter/`, SIL OFL 1.1). Gewichte 200, 300, 400, 500. Keine externen Schriften.
- **Gewicht 200 (sehr dünn) nur ab 30 px** (Headlines, Kennzahlen). Kleinere Schrift: 300 (Lead, Navigation, kleine Hellschrift) oder 400/500.
- **Gesperrte Zeile** (`.ueber`): 12 px, Gewicht 500, Großbuchstaben, Sperrung 0,28 em; Farbe auf Hell `#1f5c8a`, auf Dunkel/Video `#cfe6f9`.
- **Headline Hero (h1):** Gewicht 200, Zeilenhöhe 1, Sperrung −0,035 em. Größe: Desktop 48–116 px (`clamp(3rem, 9,5 vw, 7,25 rem)`), Handy 40–54 px (`clamp(2,5rem, 11 vw, 3,4rem)`), niedrige Fenster (Höhe ≤ 820 px) `clamp(3rem, 10,5 vh, 7,25 rem)`.
- **Abschnittsüberschriften (h2):** Gewicht 200, 32–56 px, Sperrung −0,025 em. Ausnahme: Spaltenüberschriften im Fuß sind 12 px, Gewicht 500, gesperrt.
- **Karten- und Unterüberschriften (h3):** 300–500, 20–28 px.
- **Fließtext:** Gewicht 400, 17 px, Zeilenhöhe 1,65. Einleitungen Gewicht 300, 18 px, gedämpft.
- **Kennzahlen:** Gewicht 200, Handy ab 40 px, Desktop bis 74 px; Beschriftung darunter 12 px, gesperrt, Großbuchstaben.

---

## 5. Hero (oberer Bereich der Startseite)

1. **Vollbild:** füllt den Bildschirm (abzüglich Entwurfs-Streifen, am Handy zusätzlich abzüglich fester Leiste). Hero-Fuß (KI-Hinweis, „Video anhalten“) im ersten Bild: auf Desktops und Handys ab etwa 375×812 gemessen. Auf sehr kleinen Geräten (320×800, 360×780) muss man etwas scrollen.
2. **Inhalt von oben nach unten:** gesperrte Zeile · Headline · Lead-Text (höchstens 60 rem breit) · drei Kontaktwege · Glas-Panel mit Kennzahlen.
3. **Kontaktwege:** Telefon, WhatsApp, Anfrage als große, unterstrichene Textlinks (Unterstreichung hellblau), alle gleich gestaltet. **Keine Buttons.** Trefferfläche 44 px hoch.
4. **Kennzahlen:** nur belegbare Werte. Aktuell „5 Leistungen“ (fünf Leistungsbereiche der bisherigen Seite). „Projekte“ und „Gegründet“ bleiben gelbe Platzhalter, bis der Betrieb Zahlen liefert.
5. **Video:** stumm, in Schleife (5 s, nahtlos), pausiert außerhalb des Bildschirms und bei „Bewegung reduzieren“. Ohne JavaScript steht das Standbild.
6. **Videosteuerung:** nur ein winziger Textlink „Video anhalten/abspielen“ **unten rechts** (12 px, unterstrichen, Trefferfläche ~44 px), erscheint nur mit JavaScript. Links unten: gelber Hinweis „KI-generiertes Video (Higgsfield) – Nutzungsrechte prüfen“.

---

## 6. Liquid Glass

- Halbtransparente Fläche + Weichzeichner 20–24 px (Sättigung 150 %, außer im Mobilmenü), **helle Kante** (1 px weiß, 18–26 %) und weicher Schatten.
- Deckkraft je Fläche: Navigation `.72`, Mobilmenü `.92`, Handy-Leiste `.84`, Hero-Panel `.42` (über dem dunklen Video), Leistungs-Karten `rgba(255,255,255,.10)` (Hover `.16`) auf dem Foto-Abschnitt.
- Radius **28 px** für Panels und Karten, 20 px für kleine Flächen.
- **Weiße Schrift auf Glas nur, wo die Fläche dunkel genug ist:** auf Video/Foto, und bei Navigation und Handy-Leiste, weil deren Deckkraft so hoch ist, dass sie auch über hellen Abschnitten dunkel bleiben. Sonst gilt: über hellem Grund kein Glas mit weißer Schrift.
- Glas-Flächen werden **nicht** gestapelt (kein Glas auf Glas).
- Leistungs- und Konfigurator-Abschnitt liegen auf dem weichgezeichneten Standbild des Videos mit neutralem Schleier (`rgba(10,11,14,.66)`).

---

## 7. Buttons und Bedienelemente

- **Pillenform** (Radius 999 px), Höhe mindestens 52 px, Schrift 16 px Gewicht 500.
- **Auf hellem Grund:** gefüllt blaugrau dunkel (`#222d38`, weiße Schrift); Hover `#1f5c8a`. Zweitknopf: Rand `#8aa0b3`, transparent.
- **Auf dunklem Grund/Glas:** gefüllt hellblau (`#9dcdf3`, Schrift `#10202c`).
- **Dachform-Auswahl** und **Antwortfelder** im Assistenten sind ebenfalls Pillen; gewählt = blaugrau gefüllt bzw. hellblau hinterlegt.
- **Im Hero und in der Navigation: keine Buttons** (Ausnahme Menü-Schalter am Handy, siehe Abschnitt 2).
- **Handy-Leiste** (unten, fest, `z-index` 50): Glas-Pille mit **drei gleich großen runden Buttons** (Anrufen, WhatsApp, Anfrage), 56 px hoch, Abstand unten 0,6 rem plus Sicherheitsabstand des Geräts. Unter 23 rem Breite entfallen die Nummern. Ab 64 rem ausgeblendet. Die Seite bekommt unten Platz (`padding-bottom`, `scroll-padding-bottom`), damit nichts verdeckt wird.
- **Trefferfläche mindestens 44 px:** gilt für alle Links, Schalter und Felder (gemessen). Karten-Links sind über die **ganze Karte** klickbar.
- **Fokusring:** 3 px, Abstand 3 px; auf Dunkel/Video `#9dcdf3`, auf Hell `#1f5c8a`. Videolink und Handy-Leiste: Ring nach innen. Leistungskarten zeigen den Ring um die ganze Karte.

---

## 8. Layout und Abschnitte

- Reihenfolge: Hero → Über uns (weiß) → Dachform wählen (hell) → Leistungen (Foto + Glas-Karten) → Ablauf (hell) → Dachfenster (Foto + Glas-Karte) → Referenzen (weiß) → Anfrage und Kontakt (hell) → Fuß (dunkel, oben gerundet).
- Jeder Abschnitt beginnt mit der **gesperrten Zeile** (`.ueber`), dann einer dünnen h2.
- Abschnittsabstand 72–128 px. Inhaltsbreite höchstens 68 rem; Hero, Navigation und Fuß 76 rem. Seitenrand 20 px (Handy) / 40 px (ab 50 rem).
- **Breakpoints:** `min-width` 26 rem (Antwortfelder zweispaltig), 48 rem (Leistungen, Referenzen, Fuß mehrspaltig), 50 rem (größerer Seitenrand, Hero-Panel), 64 rem (Desktop-Raster, Handy-Leiste weg), 72 rem (Navigation mit Links), 90 rem (alle drei Kontaktlinks im Kopf).
  Sonderfälle: `max-width` 49,99 rem und 63,99 rem (kompakter Handy-Hero), 23 rem (Leiste ohne Nummern), Fensterhöhe ≤ 820 px (niedrigerer Hero).
  *Technische Schuld:* Die Handy-Sonderregeln nutzen `max-width`; für die Endfassung auf rein mobile-first (`min-width`) umstellen.
- Kein seitliches Scrollen auf 320–1440 px.
- Referenzen: Vorher/Nachher-Bild mit **ziehbarem runden Pfeil im Bild** (Griff 44 px; Maus, Finger, Stift; Pfeiltasten in 5er-Schritten, mit Shift 10; Home/End; Touch zieht erst ab 8 px waagerechter Bewegung, senkrechtes Wischen scrollt die Seite). Kein separater Regler.
- Ablauf: vier Karten; die Karte, die beim Scrollen erreicht wird, bekommt einen hellblauen Rand und eine dunklere Ziffer. Bei „Bewegung reduzieren“ sind alle hervorgehoben.

---

## 9. Animation

- **Nur eine ruhige Stufe:** Inhalte blenden sanft ein (0,6 s, nur Überblenden, gestaffelt in drei Stufen von 0 bis 0,16 s).
- **Einzige weitere Bewegung:** Der Pfeil-Griff im Vorher/Nachher-Bild wird beim Ziehen kurz größer (Faktor 1,12, 0,15 s).
- **Verboten:** Parallax, Wort-für-Wort-Animation, Kamera-Zoom, seitliches Einfliegen, Hover-Aufklappen.
- Bei „Bewegung reduzieren“: **keine** Animation, Video steht, Inhalte sofort sichtbar.
- Nichts im Browser speichern (kein localStorage, keine Cookies).

---

## 10. Inhalte und Platzhalter

- Texte neu geschrieben, keine Texte/Bilder/Logos der alten Seite. Faktenquelle: `docs/faktenliste-alte-seite.md`.
- **Gelb markiert** (`mark.platzhalter`): alles, was der Betrieb liefern oder bestätigen muss (Zahlen, Gründungsjahr, Öffnungszeiten, Konditionen, Orte, Zeiträume, Asbest TRGS 519, Dachbegrünung, Sturmschäden).
- Keine Notdienst-, Erreichbarkeits-, Wartezeit- oder Haltbarkeitsversprechen, keine Preise, keine Bewertungen.
- Fotos nur ohne erkennbare Personen, Hausnummern, Kennzeichen; Partnerlogos nur als Platzhalter.
- Konfigurator: nur Link in neuem Tab, kein Einbetten.
- Das Video ist KI-generiert und **zeigt kein echtes Projekt**: auf der Seite kennzeichnen, Nutzungsrechte des Tarifs prüfen.

---

## 11. Barrierefreiheit und Messung

- Tastatur: sichtbarer Fokus überall, nichts von Navigation oder fester Leiste verdeckt (`scroll-padding`).
- Eine Menüliste, Landmarken (`header`, `nav`, `main`, `footer`), Überschriften in Reihenfolge, Alt-Texte/Beschriftungen für alle Bilder und Platzhalter.
- **Vor jeder Änderung an Farben, Schleier, Glas oder Video:** Kontrast jedes Textes gegen den echten Hintergrund messen (Video zu mehreren Zeitpunkten, Glas, Navigation über hellen Flächen). Niedrigster Wert zuletzt: 4,8:1.
- Prüfen: kein horizontales Scrollen (320/390/768/1024/1440 px), 0 JavaScript-Fehler, 0 externe Anfragen, ohne JavaScript nutzbar, mit „Bewegung reduzieren“, alle Bedienelemente ≥ 44 px.

---

## 12. Sicherheit und Technik

- Statische Seite (HTML, CSS, wenig eigenes JavaScript). Keine Fremdskripte, Tracker, Share-Buttons, externen Schriften.
- Formular ist eine **Attrappe**: überträgt nichts (auch ohne JavaScript nicht). WhatsApp/E-Mail öffnen nur die eigene App mit vorausgefülltem Text.
- Sicherheits-Header (`beispiel/_headers`): strenge CSP (`script-src 'self'`, `form-action 'none'`), `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `noindex`. HSTS erst auf der echten Domain.
- Video: eigene Datei (WebM 0,4 MB + MP4 0,7 MB), Standbild, `preload="metadata"`.

---

## 13. Offene Punkte (beim Auftraggeber klären)

1. **Menü-Schalter am Handy** als runde Pille: Ausnahme von „im Kopf nur Textlinks“ (siehe Abschnitt 2).
2. **Feste Handy-Leiste** (drei runde Buttons): bleiben, nur Schrift oder wegfallen? Bis zur Entscheidung bleibt sie.
3. **Kopf zwischen 1152 und 1439 px** zeigt nur das Telefon, nicht alle drei Kontaktwege.
4. **Handy-Sonderregeln mit `max-width`** statt rein mobile-first (technische Schuld, bei der Endfassung beheben).
