// Sitemap for Google and other search engines, served at /sitemap.xml and listed in public/robots.txt.
// Lists every public page. Left out: /about (hidden until it's finished), /lab (noindex) and the 404 page.
// Case pages follow the same rule as getStaticPaths in pages/systems/[slug].astro: change both together.
import { flagships } from '../data';

const SITE = 'https://melobuilds.com';
const pages = ['/', '/systems/', '/automations/', '/toolkit/', '/cv/', ...flagships.map((s) => `/systems/${s.slug}/`)];

export function GET() {
  const urls = pages.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
