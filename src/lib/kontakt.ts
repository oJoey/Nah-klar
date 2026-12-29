// Kontaktwege als Text. WhatsApp und E-Mail erscheinen nur, wenn sie in site.ts eingetragen sind, sonst gilt das Kontaktformular.
import { site, whatsappLink, emailHref } from '../config/site';
import { seiten } from '../config/seiten';

const wege = [
  whatsappLink && { name: 'WhatsApp', href: whatsappLink },
  emailHref && { name: 'E-Mail', href: emailHref },
].filter((w): w is { name: string; href: string } => !!w);

const formular = `${seiten.kontakt.pfad}#nachricht`;

/** „per WhatsApp oder E-Mail“ bzw. „über das Kontaktformular“ */
export const kontaktText = wege.length ? `per ${wege.map((w) => w.name).join(' oder ')}` : 'über das Kontaktformular';
/** Dasselbe mit Links (HTML). */
export const kontaktHtml = wege.length
  ? `per ${wege.map((w) => `<a href="${w.href}" rel="noopener">${w.name}</a>`).join(' oder ')}`
  : `über das <a href="${formular}">Kontaktformular</a>`;
