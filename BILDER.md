# Bilder

Fotos nach `src/assets/bilder/` legen (JPG, PNG oder WebP), nicht nach `public/`. Gleicher Dateiname = Foto wird ersetzt. Die Website wandelt es selbst in AVIF/WebP um und schneidet es zu.

| Datei | Wo |
|---|---|
| `kategorie-wohnmobil-wohnwagen.jpg` | Hero der Startseite, /mieten/, Kategorieseite Wohnmobil, Vorschaubild |
| `ablauf-vorschlag.jpg` | Startseite (Kachel Wohnmobil), Ratgeber Einwinterung |
| `kategorie-anhaenger-boot.jpg`, `kategorie-auto-motorrad.jpg`, `kategorie-lagerraum.jpg` | Kacheln und Kategorieseiten |
| `garage.jpg` | Kachel und Seiten „Garage“ |
| `wohnmobil.jpg` | Kachel „Einfahrt“, „Passt mein Wohnmobil?“ |
| `scheune-leer.jpg` | Vermieter-Abschnitt, Seite „Scheune vermieten“ |
| `scheune-wohnwagen.jpg` | Startseite „Klare Regeln“, Winterplatz-Vergleich |
| `ratgeber-diebstahlschutz.jpg` | Ratgeber Diebstahlschutz, /vermieten/ |

**Hero:** Der eingezeichnete Platz (3 × 8 m) ist auf das aktuelle Foto abgestimmt. Bei einem neuen Foto die Koordinaten in `src/components/HeroBild.astro` anpassen. Das Vorschaubild für WhatsApp und Google liegt fertig in `public/bilder/vorschau.jpg` (1200 × 630).

## Gute Fotos

- Echte Orte aus der Region: Hof, Scheune, Einfahrt, Garage. Keine Gewerbehallen
- Tageslicht, Kamera auf Augenhöhe, Motiv eher mittig
- Mindestens 1600 px breit, sonst wirken sie auf großen Bildschirmen weich
- Keine Gesichter, Kennzeichen oder Hausnummern
- Nur Fotos mit Nutzungsrecht. Mit KI erzeugte Bilder nicht als echte Plätze ausgeben

## KI-Bilder

Die quadratischen Bilder (1024 × 1024) sind mit KI erstellt, die Originale tragen eine entsprechende Kennzeichnung von Google. Impressum und Fußzeile weisen darauf hin. Wer sie durch echte Fotos ersetzt, passt beide Stellen an.
