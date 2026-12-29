import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';
import { fehlend, startklar } from './src/lib/startklar.ts';
import { entwuerfe } from './src/config/seiten.ts';

// Rechtstexte erst in die Sitemap, wenn die Betreiberangaben eingetragen sind (vorher noindex).
if (!startklar) console.warn(`\n[Hinweis] Noch nicht startklar, die ganze Website steht auf noindex. Es fehlt in src/config/site.ts: ${fehlend.join(', ')}\n`);
const rechtstexte = !startklar ? ['/impressum/', '/datenschutz/', '/agb/'] : [];
const entwurfPfade = [...entwuerfe.map(([, s]) => s.pfad), ...rechtstexte];

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: (url) => !url.includes('/danke/') && !url.includes('/daten-loeschen/') && !entwurfPfade.some((p) => new URL(url).pathname === p) }),
  ],
});
