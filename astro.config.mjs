import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
// Cloudflare Pages applies public/_redirects (a real 301); the Astro redirect is a fallback page for other hosts and local preview.
export default defineConfig({ build: { format: 'directory' }, integrations: [react()], redirects: { '/systems/hiring-signal-engine': '/systems/signal-engine/' } });
