import type { SeitenSchluessel } from '../config/seiten';
import type { IconName } from '../lib/icons';

type Art = { wert: string; titel: string; kurz: string; icon: IconName; nutzen: string; seite: SeitenSchluessel; bild?: string };

// Was Mieter suchen (Werte passen zu ?art= im Suchauftrag)
export const mietArten: Art[] = [
  { wert: 'auto-motorrad', titel: 'Stellplatz für Auto oder Motorrad', kurz: 'Auto / Motorrad', icon: 'einfahrt', nutzen: 'Draußen oder überdacht, nah an Ihrer Wohnung.', seite: 'mietenAuto', bild: 'kategorie-auto-motorrad' },
  { wert: 'garage', titel: 'Garage', kurz: 'Garage', icon: 'garage', nutzen: 'Abschließbar und trocken, für Auto, Motorrad oder Oldtimer.', seite: 'mietenGarage', bild: 'garage' },
  { wert: 'wohnmobil-wohnwagen', titel: 'Stellplatz für Wohnmobil oder Wohnwagen', kurz: 'Wohnmobil / Wohnwagen', icon: 'wohnmobil', nutzen: 'Winterplatz oder ganzjährig, unter Dach oder im Freien.', seite: 'mietenWohnmobil', bild: 'kategorie-wohnmobil-wohnwagen' },
  { wert: 'anhaenger-boot', titel: 'Stellplatz für Anhänger oder Boot', kurz: 'Anhänger / Boot', icon: 'anhaenger', nutzen: 'Für Anhänger, Bootstrailer oder Pferdeanhänger.', seite: 'mietenAnhaenger', bild: 'kategorie-anhaenger-boot' },
  { wert: 'lagerraum', titel: 'Lagerraum', kurz: 'Lagerraum', icon: 'lager', nutzen: 'Trockener Raum für Möbel, Reifen, Kisten oder Gartengeräte.', seite: 'mietenLager', bild: 'kategorie-lagerraum' },
];

// Was Vermieter anbieten (Werte passen zu ?art= in „Platz anbieten“)
export const flaechenArten: Art[] = [
  { wert: 'garage', titel: 'Garage', kurz: 'Garage', icon: 'garage', nutzen: 'Für Auto, Motorrad oder Oldtimer, trocken und abschließbar.', seite: 'vermietenGarage', bild: 'garage' },
  { wert: 'stellplatz-frei', titel: 'Einfahrt oder Stellplatz', kurz: 'Einfahrt / Stellplatz', icon: 'einfahrt', nutzen: 'Freie Fläche für Auto, Anhänger oder Wohnwagen.', seite: 'vermietenEinfahrt', bild: 'wohnmobil' },
  { wert: 'lagerraum', titel: 'Keller und Raum', kurz: 'Keller / Raum', icon: 'keller', nutzen: 'Trockener Raum für Kisten, Möbel oder Reifen.', seite: 'vermietenKeller', bild: 'kategorie-lagerraum' },
  { wert: 'halle-scheune', titel: 'Scheune und Hof', kurz: 'Scheune / Hof', icon: 'hof', nutzen: 'Platz für mehrere Fahrzeuge, dadurch oft der höchste Ertrag.', seite: 'vermietenScheune', bild: 'scheune-leer' },
];
