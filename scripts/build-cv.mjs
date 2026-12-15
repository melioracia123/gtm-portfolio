// Renders cv-source/cv.html to public/Giorgi-Melikishvili-CV-2027.pdf. Run by hand (npm run cv) when the CV changes; not part of the Cloudflare build.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(); const p = await b.newPage();
await p.goto('file://' + process.cwd() + '/cv-source/cv.html'); await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: 'public/Giorgi-Melikishvili-CV-2027.pdf', format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, tagged: true });
await b.close();
