# Designkonzepte A–D – Dachdeckerei DAVIDACH (Entwurf)

> **Status: ARCHIV – verworfen am 30.11.2026.** Der Auftraggeber hat stattdessen die Vorlage „Elektrobetrieb_Webentwurf“ als Gestaltungsgrundlage vorgegeben (siehe CLAUDE.md). Diese Konzepte werden nicht weiterentwickelt.
> **Kein Produktionscode.** Die HTML-Dateien sind reine Startseiten-Entwürfe zum Vergleichen.
> Alle Bilder sind Platzhalter, alle Inhalte vom Betrieb zu bestätigen. Kein Material der alten Website (Texte, Fotos, Logos) wurde übernommen.
>
> **Herkunft der Fakten:** Firmenname, Inhaber (Dachdeckermeister David Gevorgyan), Adresse, Telefon, Mobil/WhatsApp, E-Mail und die Leistungsbereiche (inkl. Materialien, Lichtkuppeln, Schall-/Brandschutz, eigenes Gerüst) stammen von davidach.de (Kontakt-, Impressum- und Leistungsseiten), **Stand 30.11.2026**. Sie sind im Entwurf per Banner und gelben Markern als „zu bestätigen“ gekennzeichnet. Gelbe Marker `[…]` = Platzhalter/Rückfrage an den Betrieb.

**Design-Read:** Website eines regionalen Handwerksbetriebs (Dachdecker-Meisterbetrieb, Nürnberg/Mittelfranken) · Zielgruppe: Haus- und Wohnungseigentümer, Hausverwaltungen, oft mobil · seriös, handwerklich-verlässlich, regional · Ziel: Anfragen.
**Dials:** Creativity = Balanced · Density = Balanced · Variance = Uniform · Motion = Static (Barrierefreiheit und Ladezeit gehen vor).
**Gemeinsam in allen Konzepten:** Telefon, WhatsApp und Formular als drei gleich große Kontaktwege: auf dem Desktop direkt unter bzw. im Hero, auf dem Smartphone als feste Leiste am unteren Rand (dort ohne Dopplung) · ein einziges Menü (mobil per `<details>`, ohne JavaScript) · Skip-Link · sichtbare Fokuszustände · Schriften lokal (woff2, SIL Open Font License 1.1, Lizenzen in `fonts/`) · keine externen Anfragen (geprüft per Playwright).

| | **A – Präzise Werkstatt** | **B – Fränkischer Sandstein** | **C – Werkplan** | **D – Nahbar & ruhig** |
|---|---|---|---|---|
| Stilfamilie | Swiss / International Typographic Style | Warmes Editorial, regionale Tradition | Industrielle Beschilderung, Bauplan | Weiche Moderne, Bento-Karten |
| Theme Statement | präzise, ruhig, Werkstatt | warm, bodenständig, Altstadt | robust, direkt, Baustelle | nahbar, gelassen, Nachbarschaft |
| Schrift Überschriften | Archivo (600/800) | Fraunces (400/600) | Barlow Condensed (600/700) | Bricolage Grotesque (500/700) |
| Schrift Text | Public Sans (400/600) | Source Sans 3 (400/600) | IBM Plex Sans (400/600) | Atkinson Hyperlegible (400/700) |
| Layout | strenges 12-Spalten-Raster, nummerierte Abschnitte, Haarlinien | zentrierter Zeitungskopf, großes Bild mit überlappender Textkarte, Ziegel-Ornament | dunkler Hero mit Rasterlinien, „Datenblatt“-Karten, Ablauf-Band | abgerundete Kacheln (Bento), Pillen-Buttons, Icon-Karten |
| Bildsprache (Brief) | sachliche Architekturfotos, klare Linien, Tageslicht, viel Himmel | warmes Abendlicht, Tonziegel-Texturen, Altstadt-Dachlandschaft | Arbeitsfotos mit Gerüst und Material, kühles Tageslicht, Detailaufnahmen | freundliche Szenen, Hände bei der Arbeit (keine Gesichter), weiche Farben |
| Stärke | zeitlos, sehr gut lesbar, wirkt teurer als Baukasten | stärkster regionaler Bezug, Vertrauen durch Tradition | auffälligste Kontaktbuttons, klare Leistungsübersicht | zugänglichste Wirkung, Schrift für Sehschwäche optimiert |
| Risiko | kann ohne gute Fotos kühl wirken | Serifenschrift wirkt bei schlechten Fotos schnell altmodisch | Gelb/Navy wirkt schnell „Baumarkt“, braucht Disziplin | Rundungen und Pastell wirken eher wie Dienstleister/App als wie Handwerk; Atkinson zeigt die Null mit Schrägstrich (Telefonnummern und Adresse daher in Bricolage) |
| Struktur | Leistungen → Merkmale → Referenzen → Anfrage | **Referenzen vor Leistungen** (Arbeit zuerst zeigen) | Leistungen → Ablauf-Band → Referenzen → Anfrage | Bento-Hero → Leistungen → Ablauf → Referenzen → Anfrage |

## Begründungen

**A – Präzise Werkstatt.** Eigentümer, die mehrere zehntausend Euro in ein Dach investieren, suchen vor allem Verlässlichkeit. Das strenge Raster, die nummerierten Abschnitte und die ruhige Grotesk signalisieren Ordnung und Planung – also genau das, was man von einem Meisterbetrieb erwartet. Der einzige Farbakzent (Kupfer, ein klassisches Dachmaterial) lenkt den Blick auf die drei Kontaktwege. Wirkt deutlich hochwertiger als ein Baukasten und altert langsam; lebt aber stark von guten eigenen Fotos.

**B – Fränkischer Sandstein.** Sandstein und Ziegelrot sind die Farben der Nürnberger Altstadt und der fränkischen Dachlandschaft. Das schafft sofort regionale Zugehörigkeit – ein Argument gegen überregionale Vermittlungsportale. Die Serifenschrift steht für Tradition und Handwerkskunst. Die Seite zeigt zuerst die Arbeit (Referenzen), dann die Leistungen: Wer ein Dach beauftragt, will vorher Ergebnisse sehen. Die Kontaktwege liegen in der Hero-Karte, damit sie auf dem Desktop ohne Scrollen sichtbar sind.

**C – Werkplan.** Direkt und unmissverständlich: großformatige Schmalschrift wie auf Baustellenschildern, gelbe Kontaktschalter mit dem höchsten Kontrast aller Konzepte. Die Leistungen stehen als „Datenblätter“ mit Unterpunkten – gut für Hausverwaltungen und Gewerbe, die schnell prüfen wollen, ob der Betrieb ihr Problem löst. Das Ablauf-Band (Besichtigung, Angebot, Ausführung) senkt die Hemmschwelle zur ersten Anfrage.

**D – Nahbar & ruhig.** Für Privatkunden, die bei einer Dachreparatur unsicher sind: weiche Formen, ruhiges Grün und eine Schrift, die für Menschen mit Sehschwäche entwickelt wurde (Atkinson Hyperlegible). Die drei Kontaktwege sind große, freundliche Schaltflächen. Am wenigsten „klassisches Handwerk“ – passt, wenn sich der Betrieb bewusst als zugänglicher, moderner Dienstleister positionieren will.

## Farbpaletten (Hex) und WCAG-Kontraste

Alle Werte rechnerisch geprüft (WCAG 2.x Kontrastformel). Mindestens AA für Text, viele AAA.

### A – Präzise Werkstatt
| Rolle | Hex | Kontrast |
|---|---|---|
| Grund | `#FFFFFF` | – |
| Fläche | `#F2F3F4` | Text 15,9:1 AAA |
| Text (Anthrazit) | `#16191C` | 17,7:1 AAA |
| Sekundärtext | `#545B63` | 6,9:1 AA |
| Linie | `#D5D9DD` | nur Dekor |
| Akzent Kupfer | `#9A4A1C` | Weiß darauf 6,2:1 AA · als Link 6,2:1 AA |
| Akzent dunkel (Hover) | `#7A3914` | – |

### B – Fränkischer Sandstein
| Rolle | Hex | Kontrast |
|---|---|---|
| Grund Sandstein | `#F5EEE4` | – |
| Fläche | `#EBDFCF` | Text 12,5:1 AAA |
| Text (Dunkelbraun) | `#2A1C15` | 14,3:1 AAA |
| Sekundärtext | `#5E4A3E` | 7,2:1 AAA |
| Linie | `#D8C7B2` | nur Dekor |
| Akzent Ziegelrot | `#9B3A20` | Weiß darauf 7,0:1 AA · als Link 6,0:1 AA |
| Ziegel dunkel (Hover) | `#7C2D18` | – |
| Ocker | `#B8862F` | nur Dekor, nie für Text |

### C – Werkplan
| Rolle | Hex | Kontrast |
|---|---|---|
| Grund | `#F1F3F5` | – |
| Navy | `#0E2A47` | Weiß darauf 14,6:1 AAA |
| Text | `#0E1A26` | 15,8:1 AAA |
| Sekundärtext | `#4A5866` | 6,6:1 AA |
| Signalgelb | `#F5B700` | Navy darauf 8,1:1 AAA |
| Hellgrau auf Navy | `#C9D3DD` | 9,6:1 AAA |
| Navy 2 | `#163A5E` | – (Reserve) |
| Gelb dunkel (Hover) | `#D99F00` | Navy darauf ≥ 6:1 |
| Feldrahmen / Platzhalter-Rahmen | `#6B7886` | 4,5:1 auf Weiß (UI ≥ 3:1) |
| Trennlinie | `#C3CBD3` | nur Dekor |
| Bild-Platzhalter | `#DDE3E9` | nur Fläche |

### D – Nahbar & ruhig
| Rolle | Hex | Kontrast |
|---|---|---|
| Grund Leinen | `#F7F5EF` | – |
| Text | `#1A2A22` | 13,8:1 AAA |
| Sekundärtext | `#4D5C54` | 6,5:1 AA |
| Tannengrün | `#1F4D3A` | Weiß darauf 9,6:1 AAA · als Link 8,8:1 AAA |
| Moos hell | `#DCE8DF` | Tanne darauf 7,6:1 AAA |
| Apricot hell | `#F2C9A0` | Text darauf 9,8:1 AAA |
| Apricot kräftig | `#E9A15F` | nur Dekor |
| Tanne dunkel (Hover) | `#163829` | – |
| Linie | `#DAD6CB` | nur Dekor |
| Feldrahmen / Platzhalter-Rahmen | `#6F7A72` | 4,1:1 auf Leinen (UI ≥ 3:1) |

### Für alle Konzepte
| Rolle | Hex | Kontrast |
|---|---|---|
| Platzhalter-Marker (gelb) | `#FFF3B0` | Text `#2A1C15` darauf 14,7:1 AAA |

## Dateien
- `a-praezise.html`, `b-sandstein.html`, `c-werkplan.html`, `d-nachbarschaft.html` – Startseiten-Entwürfe (im Browser öffnen)
- `screenshots/` – je Konzept: Smartphone erster Bildschirm (`-mobil-start`), Smartphone ganze Seite ohne feste Leiste (`-mobil`), Desktop ganze Seite (`-desktop`)
- `fonts/` – lokale woff2-Dateien + OFL-Lizenzen (bezogen über Fontsource 5.3.x)

## Nach der Auswahl
Das gewählte Konzept wird mit `design-superpowers:design` (Layout, Komponenten) und `frontend-design` sauber als Produktionscode umgesetzt. Mischungen sind möglich (z. B. Layout von A mit Farben von B), werden dann aber als eigenes Konzept neu geprüft.
