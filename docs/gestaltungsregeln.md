# Gestaltungsregeln – Beispiel-Website Dachdeckerei DAVIDACH

Stand 2026-12-03. Gilt für `beispiel/` (Entwurf mit Platzhaltern). Alle Werte stammen aus `beispiel/stil.css`, `index.html` und `app.js`.
Die Vorgaben des Auftraggebers stehen zusätzlich in `CLAUDE.md`. Bei Widerspruch gilt das, was der Auftraggeber zuletzt gesagt hat.

---

## 1. Grundsätze

1. **Professionell und ruhig:** Vollbild-Hero mit Video, sehr große dünne Headline, viel Weißraum, wenige Farben.
2. **Gedecktes Blaugrau mit hellblauem Akzent.** Kein Marineblau-Schleier über dem Video (der Schleier ist neutral fast schwarz).
3. **Rund:** Buttons sind Pillen, Karten haben große Rundungen (28 px), Navigation ist eine Pille.
4. **Liquid Glass** nur dort, wo dahinter ein Bild oder Video liegt (Navigation, Hero-Panel, Leistungs- und Konfigurator-Karten, Handy-Leiste).
5. **Hero nur Schrift:** Im oberen Bereich der Startseite gibt es keine Buttons (Ausnahme: der winzige Textlink „Video anhalten“).
6. **Keine erfundenen Inhalte:** Zahlen, Bewertungen, Preise, Zusagen nur mit Beleg, sonst gelber Platzhalter.
7. **Barrierefrei vor schön:** Kontrast, Fokus, Tastatur, „Bewegung reduzieren“, ohne JavaScript nutzbar.

---

## 2. Navigation (schlanke Glas-Pille)

### Aussehen
| Eigenschaft | Wert |
|---|---|
| Form | Pille, Höhe 56 px (3,5 rem), Radius 999 px |
| Hintergrund | `rgba(24,31,39,.72)` + Weichzeichner 20 px + Sättigung 150 % |
| Rand | 1 px `rgba(255,255,255,.18)`, innen helle Kante, weicher Schatten |
| Breite | höchstens 76 rem minus 2 × Seitenrand; Seitenrand 20 px am Handy, 40 px ab 50 rem (800 px) |
| Position | `sticky` oben, `z-index` 40, **schwebt über dem Hero** (der Hero beginnt unter der Pille; Platz `--kopf-h` = 4,75 rem) |
| Wortmarke links | „DAVIDACH“, 15 px, Gewicht 500, Großbuchstaben, Sperrung 0,24 em, weiß |

### Inhalt
- **Links in der Mitte (ab 72 rem = 1152 px):** Leistungen · Referenzen · Über uns · Dachfenster-Konfigurator · Kontakt. Schrift 15 px, Gewicht 300, weiß, Abstand 1,6 rem, kein Umbruch, Hover hellblau.
- **Rechts (ab 72 rem):** nur die Telefonnummer als unterstrichener Textlink (Gewicht 500).
  Ab 90 rem (1440 px) kommen WhatsApp und Anfrage dazu, **alle drei gleich gestaltet** (gleich stark sichtbar).
- **Unter 72 rem:** Statt der Links ein runder „Menü“-Schalter (44 px hoch, Icon + Text). Er öffnet ein Glas-Menü unter der Pille
  (`rgba(24,31,39,.92)`, Radius 28 px, Links 400 mit feinen Trennlinien).
- **Nur eine Menüliste im Quelltext.** Kein zweites Menü, keine doppelten Links.
- **Keine Buttons in der Navigation**, nur Textlinks (Regel des Auftraggebers: Startseite oben nur Schrift).

### Verhalten
- Das Handy-Menü schließt mit **Escape** (Fokus springt zurück auf den Schalter), per **Klick außerhalb**, per **Klick auf einen Link** und wenn der **Fokus das Menü verlässt**.
- Die aktive Seite bekommt `aria-current`. Anker-Sprünge landen nicht unter der Pille (`scroll-padding-top` 6 rem).
- Erster Tabstopp der Seite ist der Link „Zum Inhalt springen“.

### Ohne JavaScript
Die Pille wird statisch (nicht schwebend, nicht sticky), die Links stehen sichtbar nebeneinander, der Hero beginnt darunter.
Es darf nie ein Menüpunkt vom Hero verdeckt werden.

### Lesbarkeit
- Weiße Schrift auf der Pille muss auch über **hellen Abschnitten** ≥ 4,5:1 haben. Gemessen: ≥ 6,6:1.
- Deshalb **die Deckkraft des Pillen-Hintergrunds nicht unter 0,66 senken** (bei 0,72 ist die Pille über Weiß noch dunkel genug).
- Fokusring: 3 px hellblau (`#9dcdf3`), Abstand 3 px.

---

## 3. Farben

| Rolle | Wert | Verwendung |
|---|---|---|
| Blaugrau dunkel | `#222d38` | Fuß, Kontaktkasten, gewählter Tab, Hauptknöpfe auf Hell |
| Blaugrau dunkler (Streifen) | `#171f27` | Entwurfs-Streifen oben |
| Hintergrund hell | `#eef2f5` | Seitengrund |
| Fläche | `#ffffff` | Karten und Abschnitte auf Hell |
| Text | `#2a3744` | Fließtext (10,8:1 auf Hell) |
| Text sehr dunkel | `#18222c` | Überschriften |
| Text gedämpft | `#566879` | Einleitungen, Nebentexte (5,1:1) |
| Akzent hellblau | `#9dcdf3` | Fokus, Akzente und Knopf auf Dunkel, Labels im Hero |
| Akzent hellblau, heller | `#cfe6f9` | kleine Schrift über dem Video (Zeile über der Headline) |
| Akzent hellblau, dunkel | `#1f5c8a` | Links, Ziffern, Linien auf Hell (≥ 6,3:1) |
| Akzent weich | `#dcecf8` | Platzhalterflächen, gewählte Antwort |
| Rand/Linie | `#d3dce5` (dekorativ), `#7f93a6` (Bedienelemente, ≥ 3:1) | |
| Platzhalter-Marker | `#fff3b0` | gelber Marker, Text `#18222c` (14,3:1) |

**Regeln**
1. Hellblau `#9dcdf3` **nie als Textfarbe auf hellem Grund** (zu schwach), dort `#1f5c8a`.
2. Auf dem Video-Hero keine blauen Flächen, der Schleier ist `rgba(10,11,14, .62 / .52 / .78)` (oben / Mitte / unten).
3. Jede Schrift gegen den **hellsten Punkt** ihres Hintergrunds messen: ≥ 4,5:1 (große Schrift ≥ 3:1). Bei Videotausch oder Schleier-Änderung neu messen.

---

## 4. Typografie

- **Schrift:** Inter, lokal (`fonts/inter/`, SIL OFL 1.1). Gewichte 200, 300, 400, 500. Keine externen Schriften.
- **Zeile über der Headline** (`.ueber`): 12 px, Gewicht 500, Großbuchstaben, Sperrung 0,28 em, Farbe hellblau.
- **Headline Hero (h1):** Gewicht **200 (sehr dünn)**, 48–116 px (`clamp(3rem, 9,5 vw, 7,25 rem)`), Zeilenhöhe 1, Sperrung −0,035 em. Dünne Schrift nur ab 30 px.
- **Abschnittsüberschriften (h2):** Gewicht 200, 32–56 px, Sperrung −0,025 em.
- **Karten- und Unterüberschriften (h3):** 300–500, 20–28 px.
- **Fließtext:** Gewicht 400, 17 px, Zeilenhöhe 1,65. Einleitungen Gewicht 300, 18 px, gedämpft.
- **Kennzahlen:** Gewicht 200, groß (Handy ab 40 px, Desktop bis 74 px), Beschriftung darunter klein, gesperrt, Großbuchstaben.

---

## 5. Hero (oberer Bereich der Startseite)

1. **Vollbild:** füllt den Bildschirm (abzüglich Entwurfs-Streifen, am Handy zusätzlich abzüglich feste Leiste). Hero-Fuß ist im ersten Bild sichtbar.
2. **Inhalt von oben nach unten:** gesperrte Zeile · Headline · Lead-Text · drei Kontaktwege · Glas-Panel mit Kennzahlen.
3. **Kontaktwege:** Telefon, WhatsApp, Anfrage als **große, unterstrichene Textlinks** (Unterstreichung hellblau), alle gleich gestaltet. **Keine Buttons.**
4. **Kennzahlen:** nur belegbare Werte. Aktuell „5 Leistungen“ (fünf Leistungsbereiche der bisherigen Seite). „Projekte“ und „Gegründet“ bleiben gelbe Platzhalter, bis der Betrieb Zahlen liefert.
5. **Video:** stumm, in Schleife (5 s, nahtlos), pausiert außerhalb des Bildschirms und bei „Bewegung reduzieren“. Ohne JavaScript steht das Standbild.
6. **Videosteuerung:** nur ein winziger Textlink „Video anhalten/abspielen“ **unten rechts** (12 px, unterstrichen, Trefferfläche ~44 px). Links unten: gelber Hinweis „KI-generiertes Video (Higgsfield) – Nutzungsrechte prüfen“.

---

## 6. Liquid Glass

- Halbtransparente Fläche + Weichzeichner 20–24 px + Sättigung 150 %, **helle Kante** (1 px weiß, 18–26 %) und weicher Schatten.
- Radius **28 px** für Panels und Karten, 20 px für kleine Flächen.
- **Immer auf dunklem Bild/Video** (Text weiß). Über hellem Grund keine weiße Schrift auf Glas.
- Glas-Flächen werden **nicht** gestapelt (kein Glas auf Glas).
- Leistungs- und Konfigurator-Abschnitt liegen auf dem weichgezeichneten Standbild des Videos mit neutralem Schleier (`rgba(10,11,14,.66)`).

---

## 7. Buttons

- **Pillenform** (Radius 999 px), Höhe mindestens 52 px, Schrift 16 px Gewicht 500.
- **Auf hellem Grund:** gefüllt blaugrau dunkel (`#222d38`, weiße Schrift); Hover `#1f5c8a`. Zweitknopf: Rand `#8aa0b3`, transparent.
- **Auf dunklem Grund/Glas:** gefüllt hellblau (`#9dcdf3`, Schrift `#10202c`).
- **Dachform-Auswahl** und **Antwortfelder** im Assistenten sind ebenfalls Pillen; gewählt = blaugrau gefüllt bzw. hellblau hinterlegt.
- **Im Hero und in der Navigation: keine Buttons.**
- **Handy-Leiste** (unten, fest): Glas-Pille mit **drei gleich großen runden Buttons** (Anrufen, WhatsApp, Anfrage); ab 64 rem ausgeblendet.

---

## 8. Layout und Abschnitte

- Reihenfolge: Hero → Über uns (weiß) → Dachform wählen (hell) → Leistungen (Foto + Glas-Karten) → Ablauf (hell) → Dachfenster (Foto + Glas-Karte) → Referenzen (weiß) → Anfrage und Kontakt (hell) → Fuß (dunkel, oben gerundet).
- Jeder Abschnitt beginnt mit der **gesperrten Zeile** (`.ueber`), dann einer dünnen h2.
- Abschnittsabstand 72–128 px, Inhaltsbreite höchstens 68 rem (Hero und Navigation 76 rem), Seitenrand 20/40 px.
- **Mobile first:** Aufbau für Handy, ab 50 rem (Tablet) und 64 rem (Desktop) erweitert. Kein seitliches Scrollen auf 320–1440 px.
- Referenzen: Vorher/Nachher-Bild mit **ziehbarem runden Pfeil im Bild** (Maus, Finger, Pfeiltasten). Kein separater Regler.

---

## 9. Animation

- **Nur eine ruhige Stufe:** Inhalte blenden sanft ein (0,6 s Überblenden, keine Bewegung).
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

- Tastatur: sichtbarer Fokus überall (hellblau auf Dunkel, `#1f5c8a` auf Hell), nichts von Navigation oder fester Leiste verdeckt (`scroll-padding`).
- Ein einziges Menü, Landmarken (`header`, `nav`, `main`, `footer`), Überschriften in Reihenfolge, Alt-Texte/Beschriftungen für alle Bilder und Platzhalter.
- Bedienelemente mindestens 44 px hoch.
- **Vor jeder Änderung an Farben, Schleier, Glas oder Video:** Kontrast jedes Textes gegen den echten Hintergrund messen (Video zu mehreren Zeitpunkten, Glas, Navigation über hellen Flächen). Niedrigster Wert zuletzt: 4,8:1.
- Prüfen: kein horizontales Scrollen (320/390/768/1024/1440 px), 0 JavaScript-Fehler, 0 externe Anfragen, ohne JavaScript nutzbar, mit „Bewegung reduzieren“.

---

## 12. Sicherheit und Technik

- Statische Seite (HTML, CSS, wenig eigenes JavaScript). Keine Fremdskripte, Tracker, Share-Buttons, externen Schriften.
- Formular ist eine **Attrappe**: überträgt nichts (auch ohne JavaScript nicht). WhatsApp/E-Mail öffnen nur die eigene App mit vorausgefülltem Text.
- Sicherheits-Header (`beispiel/_headers`): strenge CSP (`script-src 'self'`, `form-action 'none'`), `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `noindex`. HSTS erst auf der echten Domain.
- Video: eigene Datei (WebM + MP4, je unter 1 MB), Standbild, `preload="metadata"`.
