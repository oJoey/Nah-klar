# Platz Kompass – Website (Pilot)

Arbeitsname, wird später geändert (`src/config/site.ts`).

Astro-Website auf Netlify. Phase 1: persönlicher Suchservice, Vorschläge von Hand.

## Lokal starten

```bash
npm install
npm run dev
```

## Vor der Veröffentlichung

`npm run build` nennt, was fehlt. Solange etwas fehlt, steht die ganze Website auf `noindex` und Impressum, Datenschutz und AGB zeigen einen Hinweis.

1. In `src/config/site.ts` eintragen: `betreiber` (Name, Anschrift), `email`, `url`. Freiwillig: WhatsApp und `person` (Name, Text, Foto), beides schafft viel Vertrauen.
2. Rechtstexte prüfen lassen: `docs/rechtstexte-pruefung.md`.
3. Netlify Forms einrichten (siehe unten) und jedes Formular einmal testweise absenden.
4. `npm run build && npm run pruefen`: sucht Platzhalter, tote Links und Sprungmarken und prüft die Überschriften.

## Wo was steht

| Was | Datei |
|---|---|
| Name, E-Mail, WhatsApp, Domain, Vorstellung, Antwortzeit, Schalter `zahlungLive`, Umami, Betreiber für Impressum/Datenschutz/AGB | `src/config/site.ts` |
| Rechtstexte: offene Fragen für die Prüfung | `docs/rechtstexte-pruefung.md` |
| Welche Seiten live sind (Links passen sich automatisch an) | `src/config/seiten.ts` |
| Aktionsbalken (Text, Enddatum) | `src/config/aktion.json` |
| Servicegebühr, Kaution, Zahltage | `src/config/zahlung.ts` |
| Nachfrage-Sätze (die Zahl „15.000 Suchende“ ist ausgeblendet, bis es eine Quelle gibt: `nachfrageZahlZeigen`) | `src/data/nachfrage.ts` |
| Richtwerte Verdienstrechner | `src/data/richtwerte.json` |
| Bewertungen (leer = ausgeblendet) | `src/data/bewertungen.json` |
| FAQ-Texte | `src/content/faq/*.md` |
| Bestätigungsmails | `netlify/functions/submission-created.mjs` |
| Stripe-Vorbereitung | `docs/stripe-connect.md` |

Eine neue Seite live schalten: Seite anlegen und in `src/config/seiten.ts` `live: true` setzen.

Seiten mit `entwurf: true` sind Platzhalter (Text in `src/data/entwuerfe.ts`): verlinkt, aber `noindex` und nicht in der Sitemap. Wenn eine richtige Seite dafür gebaut ist, `entwurf` entfernen.

## Netlify einrichten

1. Formular-Erkennung aktivieren (Forms → Enable form detection).
2. Umgebungsvariablen: `RESEND_API_KEY`, `MAIL_ABSENDER`, `MAIL_ANTWORT` (optional), `MARKENNAME`, `NETLIFY_API_TOKEN`.
3. Bei Resend die Absender-Domain bestätigen.
4. Benachrichtigung über neue Einsendungen an Sie selbst: Forms → Form notifications.

## Umami (Besucherstatistik ohne Cookies)

1. Konto bei Umami Cloud anlegen (cloud.umami.is), bei der Anmeldung **Datenregion EU** wählen.
2. Website hinzufügen (Domain eintragen), dann unter Settings → Websites → Edit → Tracking code die **Website-ID** und die **Skript-Adresse** kopieren.
3. Beides in `src/config/site.ts` unter `umami` eintragen. Die Datenschutzerklärung bekommt den Abschnitt dazu automatisch.
4. In Umami den Vertrag zur Auftragsverarbeitung (DPA) abschließen.
5. Eigene Besuche ausschließen: in der Browser-Konsole auf der eigenen Seite `localStorage.setItem('umami.disabled', 1)` ausführen.

Gezählt werden Seitenaufrufe und diese Ereignisse: `kontakt-whatsapp`, `kontakt-email`, `weg-suchauftrag`, `weg-platz-anbieten` (Klicks) sowie `formular-suchauftrag`, `formular-flaeche-melden`, `formular-suche` usw. (Absenden). Erfolgreiche Anfragen erkennt man an den Aufrufen von `/suchauftrag/danke/` und `/platz-anbieten/danke/`. Gezählt wird nur auf der echten Domain aus `site.url`.

## Fotos

Welches Foto wo steht: `BILDER.md`. Fotos liegen in `src/assets/bilder/`. Fremde Fotos brauchen einen Eintrag in `src/data/bildnachweise.json` (erscheint im Impressum).
