# Beispiel-Website (Demo) – Dachdeckerei DAVIDACH

> **Demo, kein Produktionscode, nicht öffentlich hosten.** Zeigt die Gestaltung nach der Vorlage
> „Elektrobetrieb_Webentwurf“ mit interaktiven Elementen, mit ruhiger Animation (nur „dezent“).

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
| Ablauf | Linie füllt sich beim Scrollen |
| Vorher/Nachher | den runden Pfeil im Bild direkt ziehen (Maus, Touch, Stift) oder per Pfeiltasten/Home/End; auch Klick ins Bild |
| Anfrage-Assistent | 3 Schritte (Attrappe); Übergabe an WhatsApp/E-Mail mit vorausgefülltem Text |

**Immer:** Bei „Bewegung reduzieren“ im Betriebssystem sind alle Animationen aus und das Video steht.
Ohne JavaScript ist alles sichtbar und bedienbar (Assistent als normales Formular, alle Dachformen untereinander).

## Sicherheit
`_headers` enthält Beispiel-Header für die geschützte Vorschau (Cloudflare Pages): strenge CSP (`script-src 'self'`,
kein Inline-Skript, `form-action 'none'`), `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `noindex`.
Die Seite wurde mit dieser CSP getestet (keine Verstöße). HSTS erst auf der Live-Domain ergänzen.

## Geprüft (Playwright, Chromium)
Kein horizontales Scrollen bei 320/390/768/1024/1440 px · kein Fokus von Kopf oder Leiste verdeckt ·
Menü, Tabs, Regler, Assistent (Fehlerfall, Erfolg, URL bleibt leer) · 0 JS-Fehler · 0 externe Anfragen beim Laden ·
reduzierte Bewegung · ohne JavaScript.

## Platzhalter und Herkunft
- `video/startseite.*` + `bilder/startseite-video-poster.jpg`: **KI-generiertes Video (Higgsfield)** des Auftraggebers, 1280×720,
  ohne Ton, zur nahtlosen Schleife gerechnet (letzte Sekunde blendet in den Anfang, 5 s). **Nutzungsrechte des Higgsfield-Tarifs
  vor einer Veröffentlichung prüfen** und auf der Seite als KI-generiert kennzeichnen (Fußzeile und gelber Hinweis im Hero).
  Es zeigt kein echtes Projekt des Betriebs.
- Gelbe Marker `[…]`: Angaben, die der Betrieb liefern oder bestätigen muss.
- Firmendaten (Name, Inhaber, Adresse, Telefon, WhatsApp, E-Mail, Leistungen): davidach.de, Stand 30.11.2026.

## Schriften
Source Serif 4 und Source Sans 3 (Adobe, SIL OFL 1.1), unverändert aus der Vorlage übernommen – Lizenz und Herkunft in `fonts/`.
