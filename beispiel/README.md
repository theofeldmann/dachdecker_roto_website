# Beispiel-Website (Demo) – Dachdeckerei DAVIDACH

> **Demo, kein Produktionscode, nicht öffentlich hosten.** Zeigt die Gestaltung nach der Vorlage
> „Elektrobetrieb_Webentwurf“ mit interaktiven Elementen, damit der Auftraggeber die Animationsstufe wählen kann.

## Ansehen
Wegen Video und Schriften über einen lokalen Webserver öffnen (nicht per Doppelklick):
```bash
python3 -m http.server 8000 --directory beispiel
```
Dann `http://localhost:8000` im Browser. Oben im dunklen Banner zwischen **dezent** und **stark** umschalten.

## Was interaktiv ist
| Element | dezent | stark |
|---|---|---|
| Hintergrundvideo mit Pause-Schalter (pausiert außerhalb des Sichtbereichs) | ✓ | ✓ |
| Einblenden beim Scrollen | sanft | deutlicher (Weg + Skalierung) |
| Überschrift wortweise | – | ✓ |
| Parallax im Hero | – | ✓ |
| Dachform-Auswahl (Tabs, Pfeiltasten) | ✓ | ✓ + Umriss zeichnet sich |
| Leistungskarten | Details immer sichtbar | Details klappen bei Hover/Fokus auf (Touch: immer sichtbar) |
| Ablauf-Linie folgt dem Scrollen | ✓ | ✓ |
| Vorher/Nachher-Regler | ✓ | ✓ |
| Anfrage-Assistent in 3 Schritten (Attrappe; Übergabe an WhatsApp/E-Mail mit vorausgefülltem Text) | ✓ | ✓ |

**Immer:** Bei „Bewegung reduzieren“ im Betriebssystem sind alle Animationen aus und das Video steht.
Ohne JavaScript ist alles sichtbar und bedienbar (Assistent als normales Formular, alle Dachformen untereinander).

## Geprüft (Playwright, Chromium)
Kein horizontales Scrollen bei 320/390/768/1024/1440 px · kein Fokus von Kopf oder Leiste verdeckt ·
Menü, Tabs, Regler, Assistent (Fehlerfall, Erfolg, URL bleibt leer) · 0 JS-Fehler · 0 externe Anfragen beim Laden ·
reduzierte Bewegung · ohne JavaScript.

## Platzhalter
- `video/startseite.*` + `bilder/startseite-video-poster.jpg`: **selbst erzeugtes Platzhalter-Video** (Ziegel-Grafik,
  nahtlose Schleife). Wird durch das Higgsfield-Video ersetzt (Nutzungsrechte prüfen, als KI-generiert kennzeichnen).
- Gelbe Marker `[…]`: Angaben, die der Betrieb liefern oder bestätigen muss.
- Firmendaten (Name, Inhaber, Adresse, Telefon, WhatsApp, E-Mail, Leistungen): davidach.de, Stand 30.11.2026.

## Schriften
Source Serif 4 und Source Sans 3 (Adobe, SIL OFL 1.1), unverändert aus der Vorlage übernommen – Lizenz und Herkunft in `fonts/`.
