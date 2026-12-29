// Zentrale Angaben zur Marke. Platzhalter in eckigen Klammern vor dem Livegang ersetzen.
export const site = {
  name: 'Platz Kompass', // Arbeitsname, wird später geändert
  // Eigene Domain eintragen. Solange hier der Ersatzwert steht, gilt die Adresse, die Netlify beim Bauen vorgibt.
  url: (typeof process !== 'undefined' && process.env?.URL) || 'https://www.domain-eintragen.de',
  beschreibung:
    'Privatleute in Baden-Württemberg vermieten ungenutzten Platz wie Einfahrt, Hof, Scheune, Garage oder Keller an Nachbarn mit Wohnmobil, Auto, Anhänger oder Lagergut.',
  region: 'Baden-Württemberg',
  regionIn: 'in Baden-Württemberg', // für Sätze wie „Platz in Baden-Württemberg“
  bundesland: 'Baden-Württemberg',
  ansprechpartner: 'Ihr persönlicher Ansprechpartner',

  // Kontakt nur per WhatsApp und E-Mail, kein Telefon. WhatsApp braucht eine Mobilnummer.
  // Leer lassen = der Kontaktweg erscheint nirgends auf der Seite. Dann bleibt das Kontaktformular auf /kontakt/.
  whatsappAnzeige: '', // z. B. '0151 …', so wie sie auf der Seite stehen soll
  whatsappNummer: '', // dieselbe Nummer als 49…, ohne + und Leerzeichen
  email: '', // Kontaktadresse, z. B. hallo@deine-domain.de. Fürs Impressum Pflicht (§ 5 DDG).

  // Wer steht dahinter? Sobald name und text ausgefüllt sind, erscheint die Vorstellung auf Startseite, Über uns und Kontakt.
  // foto: Dateiname ohne Endung in src/assets/bilder/ (Hochformat oder quadratisch, ab 600 px).
  person: { name: '', rolle: 'Ihr Ansprechpartner', text: '', foto: '' },

  // Wie schnell wir uns nach einer Anfrage melden. Bitte nur eintragen, was Sie sicher einhalten.
  antwortzeit: 'innerhalb von zwei Werktagen',

  // GEBÜHREN. Rangfolge: zahlungLive vor servicegebuehrManuell. Alle Texte dazu in src/lib/texte.ts.
  // Stripe Connect: true = Servicegebühr im Gesamtpreis, Miete per Lastschrift eingezogen und ausgezahlt.
  // Erst auf true setzen, wenn Lastschrift und Auszahlung tatsächlich laufen.
  zahlungLive: false,
  // Übergang ohne Stripe: Mieter zahlen die Miete direkt an den Vermieter und die Servicegebühr (10 %) monatlich an uns. Mieter sehen trotzdem immer den Gesamtpreis.
  servicegebuehrManuell: true,
  // Kleinunternehmer nach § 19 UStG: keine Umsatzsteuer auf Service- und Abschlussgebühr.
  // Auf false setzen, wenn die Grenze überschritten wird (25.000 € Umsatz im Vorjahr bzw. 100.000 € im laufenden Jahr) → 19 % USt.
  kleinunternehmer: true,
  // Einmalige Abschlussgebühr für Mieter (Schaltername bleibt intern vermittlungsgebuehr), fällig erst bei Vertragsabschluss. Wird nach der Startaktion erhoben (ab 01.02.2027).
  vermittlungsgebuehr: { aktiv: true, garageAutoLager: 19, wohnmobilAnhaengerBoot: 39 },
  // Startaktion: Abschlussgebühr entfällt. Endet automatisch nach dem Enddatum (Balken und Texte), auch ohne neuen Build.
  // Nur zusammen mit vermittlungsgebuehr.aktiv: true einschalten. Sonst wird mit dem Erlass einer Gebühr geworben, die es nicht gibt.
  startaktion: { aktiv: true, ende: '2027-01-31', text: 'Startaktion: Für Mietverträge bis 31.01.2027 entfällt die einmalige Abschlussgebühr (sonst 19 oder 39 €)' },

  // Vertrag digital per Klick unterschreiben. Erst auf true setzen, wenn es das wirklich gibt. Vorher: Mustervertrag zum Unterschreiben.
  vertragDigital: false,

  // Prüfung der Mieter (Ausweis, Fahrzeugschein, Versicherung). Erst auf true setzen, wenn Sie das wirklich bei jedem Mieter machen.
  mieterPruefung: false,

  // Bestätigungsmail nach dem Absenden (Resend). Erst auf true setzen, wenn RESEND_API_KEY und Domain eingerichtet sind.
  // vorher verspricht die Danke-Seite keine Mail.
  bestaetigungsmail: false,
  // „Schätzungsweise über 15.000 Menschen …“ (src/data/nachfrage.ts). Erst einschalten, wenn es eine belegbare Quelle gibt.
  nachfrageZahlZeigen: false,

  // Umami Cloud (ohne Cookies). websiteId leer lassen = keine Statistik, auch kein Abschnitt in der Datenschutzerklärung.
  // websiteId und skript aus Umami: Settings → Websites → Edit → Tracking code. Bei der Anmeldung Datenregion EU wählen.
  umami: {
    websiteId: '',
    skript: 'https://cloud.umami.is/script.js',
    region: 'EU', // nur für den Text in der Datenschutzerklärung, muss zur Auswahl im Umami-Konto passen
    respektiereDnt: true, // Besucher mit „Do Not Track“ werden nicht gezählt
  },
};

// Betreiber für Impressum, Datenschutzerklärung und AGB. [ECKIGE KLAMMERN] vor dem Livegang ersetzen.
export const betreiber = {
  name: '[VORNAME NACHNAME]', // bei Einzelunternehmen der volle Name, Marke allein reicht nicht
  zusatz: `${site.name}`, // erscheint als „Vorname Nachname, Platz Kompass“
  strasse: '[STRASSE HAUSNUMMER]', // ladungsfähige Anschrift, kein Postfach
  plzOrt: '[PLZ ORT]',
  // Wirtschafts-Identifikationsnummer (§ 139c AO), sobald vom BZSt zugeteilt. Leer = Zeile entfällt.
  // Eine USt-IdNr. gibt es als Kleinunternehmer meist nicht.
  wirtschaftsId: '',
  ustId: '',
  // Nur ausfüllen, falls eine Erlaubnis nach § 34c GewO nötig ist (siehe docs/rechtstexte-pruefung.md).
  erlaubnis: { noetig: false, behoerde: '[ZUSTÄNDIGE BEHÖRDE, ANSCHRIFT]' },
};
export const betreiberAnschrift = `${betreiber.name}, ${betreiber.strasse}, ${betreiber.plzOrt}`;

export const whatsappLink = site.whatsappNummer ? `https://wa.me/${site.whatsappNummer}` : null;
export const emailHref = site.email ? `mailto:${site.email}` : null;
