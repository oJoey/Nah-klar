// Prüft, ob alle Pflichtangaben für eine öffentliche Seite eingetragen sind.
// Solange etwas fehlt, steht die ganze Website auf noindex und die Rechtstexte zeigen einen Hinweis statt Platzhaltern.
import { site, betreiber } from '../config/site';

const leer = (s: string) => !s || s.includes('[');
export const fehlend: string[] = [
  leer(betreiber.name) && 'betreiber.name',
  leer(betreiber.strasse) && 'betreiber.strasse',
  leer(betreiber.plzOrt) && 'betreiber.plzOrt',
  leer(site.email) && 'site.email',
  site.url.includes('domain-eintragen') && 'site.url',
].filter((x): x is string => !!x);

export const startklar = fehlend.length === 0;
export const anbieterVollstaendig = ![betreiber.name, betreiber.strasse, betreiber.plzOrt, site.email].some(leer);
