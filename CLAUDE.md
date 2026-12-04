# Projektregeln – Website-Erneuerung Dachdeckerei DAVIDACH e.K.

Diese Regeln gelten dauerhaft für jede Sitzung in diesem Repository.
Abweichungen nur nach vorheriger Rücksprache mit dem Auftraggeber (Repo-Inhaber).

## Status und Mandat
- Eigeninitiative des Auftraggebers. **Der Betrieb weiß noch nichts** (Stand 2026-11-30).
- Es entsteht ein **Pitch-Entwurf mit Platzhaltern**. Nichts wird öffentlich gehostet.
- Vorschau: passwortgeschützt, `noindex`, Hosting **Cloudflare Pages** (Option A). Nur Platzhalter-Material.
- Ablauf mit Stopps: Plan (freigegeben) → 4 Designkonzepte (STOPP, Auswahl) → Umsetzung → Checkliste → Abnahme durch unabhängigen Agenten.

## Inhalte
- Keine Texte, Bilder oder Logos der alten Seite übernehmen, solange Rechte ungeklärt sind. Alte Seite dient nur als Referenz für Struktur und Fakten.
- Depositphotos-Stockfotos der alten Seite: nie übernehmen.
- Partnerlogos (Innung, VELUX, Energieheld, „Wir bilden aus“, „Das Handwerk“): nur Platzhalter bis zur schriftlichen Freigabe.
- Portrait des Inhabers: nur mit Einwilligung und Fotografenrecht.
- Texte neu schreiben. Nur Leistungen, die auf der alten Seite genannt sind. Asbest (TRGS 519) und Dachbegrünung mit Vermerk „nur nach Nachweis des Betriebs“.
- Keine erfundenen Bewertungen, Zahlen, Zertifikate, Preise. Keine Förderaussagen ohne Quelle und Stand. Kein Notdienst- oder Erreichbarkeitsversprechen.
- Referenzen: Platzhalterkarten (Stadtteil, Dachart, Leistung, Zeitraum).
- Nur Deutsch. Struktur für spätere Sprachordner (/en/, /ru/, /hy/) vorbereitet. Keine Maschinenübersetzung.
- Dachfenster-Konfigurator: nur Link in neuem Tab, kein Embed, keine Partner-ID im Entwurf.
- Kontakt: Telefon, WhatsApp und Formular gleich stark sichtbar. Formular = Attrappe ohne Versand; EU-Dienst mit AV-Vertrag als dokumentierte Option.

## Sicherheit (oberste Priorität)
- Statische Seite (HTML/CSS, minimales Vanilla-JS). Kein CMS, keine Laufzeit-Abhängigkeiten.
- Keine Secrets, Tokens, Passwörter im Repo oder Frontend. `.env` nie committen.
- Keine Drittanbieter-Skripte, Tracker, Embeds, Share-Buttons, externen Fonts. Schriften lokal (woff2, offene Lizenz).
- Sicherheits-Header: CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS (nur Live-Domain).
- Abhängigkeiten (nur Dev) mit `npm audit` prüfen.

## Recht
- Impressum nach DDG § 5 und Datenschutz nach DSGVO als **Entwurf mit Anwaltsvermerk**; Fehlendes als gelbe Platzhalter.
- Kein Cookie-Banner, solange keine nicht erforderlichen Cookies/Speicherungen (§ 25 TDDDG).
- Fotos nur ohne erkennbare Personen, Hausnummern, Kennzeichen, Nachbargrundstücke.

## Technik und Qualität
- Smartphone zuerst, WCAG 2.2 AA, ein einziges Menü, Fokuszustände, Alt-Texte überall.
- SEO: Titel, Meta-Beschreibung, H-Struktur, sitemap.xml, robots.txt, lokale Begriffe (Nürnberg, Mittelfranken).
- 301-Weiterleitungsliste alter URLs (siehe docs/).
- Vorschau-Modus setzt `noindex`; Live-Modus erst nach Freigabe.

## Arbeitsweise
- Branch: `claude/davidach-website-renewal-fym1m7`. Kein Pull Request ohne Auftrag.
- Vor jeder Lieferung prüft ein separater Agent ohne Vorwissen das Ergebnis gegen die Anforderungen.
- Korrekturen des Auftraggebers werden hier als dauerhafte Regel ergänzt.

## Korrekturen des Auftraggebers (dauerhafte Regeln)
- **2026-11-30 – Designvorlage:** Die Website wird nach der vom Auftraggeber gelieferten Vorlage
  „Elektrobetrieb_Webentwurf“ (Astro-Build, anonymisierter Elektro-Meisterbetrieb) gestaltet: gleiche Gestaltung
  und Komponentensprache (Source Serif 4 + Source Sans 3, Navy `#16304f`, Akzent `#1d4877`, Text `#1c2633`,
  Hero mit abgedunkeltem Hintergrundvideo + Play/Pause-Schalter + prefers-reduced-motion, zentrierte große
  Telefonnummern, abwechselnd getönte Abschnitte, Leistungsliste zweispaltig, dunkles Band, Kontaktkasten als
  Definitionsliste, Karte nur als Platzhalter + Textlinks, dreispaltiger Footer, feste Anrufleiste mobil (am 2026-12-04 entfernt),
  gelbe Platzhalter `<mark class="platzhalter">`, Brotkrumen auf Unterseiten). Die Konzepte A–D in `konzepte/`
  sind damit verworfen und dienen nur noch als Archiv.
- **2026-11-30 – Interaktiv:** Die Website soll interaktiv sein (Umfang in Klärung). Hintergrundvideo für den Hero
  wird vom Auftraggeber mit Higgsfield erzeugt (KI-Video).

- **2026-11-30 – Animation:** Nur die ruhige Stufe „dezent“ (sanftes Überblenden). Kein Stufen-Umschalter, keine
  „starken“ Effekte (Parallax, Wort-Animation, Kamera-Zoom, seitliches Einfliegen). Bei „Bewegung reduzieren“ keine
  Animation. Nichts im Browser speichern.
- **2026-11-30 – Vorher/Nachher:** Der Pfeil-Griff im Bild muss sich direkt ziehen lassen (Maus, Touch, Stift,
  Tastatur). Kein separater Regler unter dem Bild.
- **2026-11-30 – Startseite nur Schrift:** Im oberen Bereich (Hero) der Startseite keine Knöpfe: nur Überschrift, Text
  und unterstrichene Textlinks (Telefon, WhatsApp, Anfrage). Die Videosteuerung (WCAG 2.2.2) ist nur ein ganz kleiner
  Textlink „Video anhalten“ unten rechts im Hero (nicht in der Mitte, kein Knopf-Aussehen, Trefferfläche ~44 px).
  Im Kopf ebenfalls nur Textlinks; der Menü-Schalter am Handy ist als Bedienelement ausgenommen (bestätigt 2026-12-04).
- **2026-12-01 – Hero-Schleier:** Der Schleier über dem Hintergrundvideo ist neutral fast schwarz (`rgba(10,11,14,…)`),
  nicht blau. Bei jeder Änderung Kontrast von Schrift gegen den hellsten Videopunkt messen (≥ 4,5:1).

- **2026-12-03 – Gestaltung „professionell“ (löst die Optik der Elektrobetrieb-Vorlage ab; Funktionen bleiben):**
  Vorgabe des Auftraggebers nach einem Foto in einem anderen Chat (Foto liegt hier nicht vor, es gilt diese Liste):
  Hero als Vollbild-Video · sehr große, dünne Headline mit kleiner, gesperrter Zeile darüber · gedecktes Blaugrau mit
  hellblauem Akzent · runde Buttons, große Kennzahlen, schlanke Navigation · „Liquid Glass“ (halbtransparente Panels,
  abgerundete Karten). Umsetzung: Inter (200–500, lokal, OFL), Tokens `--c-dunkel #222d38`, `--c-accent #9dcdf3`,
  `--c-accent-ink #1f5c8a`. **Runde Buttons gelten überall außer im Hero** (Hero bleibt nur Schrift, bestätigt am
  2026-12-03). Kennzahlen im Hero nur mit belegbaren Werten (aktuell „5 Leistungen“); alles andere gelber Platzhalter.
  Text-Kontrast bei jeder Änderung gegen den echten Hintergrund messen (Glas über Video, Navigation über hellen Flächen).
  **Ausführliches Regelwerk mit allen Werten (inkl. Navigation): `docs/gestaltungsregeln.md`** – bei Änderungen an der
  Gestaltung dort nachlesen und nachführen.
- **2026-12-04 – Keine feste Kontaktleiste am Handy:** Die untere Leiste (Anrufen/WhatsApp/Anfrage) ist entfernt. Kontaktwege
  stehen im Hero (Textlinks), im Kopf (am Desktop: Telefon, ab 90 rem alle drei) und im Kontaktabschnitt. Kopf zwischen
  72 rem und 90 rem nur mit Telefonnummer ist bestätigt.
  Am Handy stehen dafür Textlinks „Anrufen/WhatsApp“ oben im Kontaktabschnitt.

## Merkposten für die Umsetzung (aus den Reviews der Konzepte)
- Menü nur einmal im DOM (eine Liste, mobil per `<details>` bzw. JS-Umschalter).
- CSS mobile-first mit `min-width`-Queries (die Handy-Sonderregeln im Beispiel nutzen noch `max-width`: in der Endfassung umstellen).
- Skip-Link-Fokus mit ausreichendem Kontrast auch über dem Entwurfsbanner.
- Alle Platzhalter (`[Ort]`, `[Zeitraum]` …) einheitlich gelb markiert; keine neuen Qualitätsversprechen ohne Marker.
- Desktop-Menü erst ab 72 rem (1152 px), darunter Mobilmenü mit Menü-Schalter; `white-space:nowrap` für Menüpunkte.
- Trefferflächen ≥ 44×44 px für alle Links/Schalter und Karten.
- Hintergrundvideo als eigene Datei (nicht Base64 im HTML wie in der Vorlage), Poster-Bild, `preload="metadata"`, Pause-Schalter, reduced-motion.
