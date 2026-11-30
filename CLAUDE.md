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
- (noch keine)
