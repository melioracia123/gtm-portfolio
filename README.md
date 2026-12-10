# GTM portfolio

Personal portfolio site for Giorgi Melikishvili, GTM engineer. Astro static site, dark glass design.

## Edit content
- Site copy, proof numbers, problems, tools, quotes, offers, media slots: `src/data/site.ts`
- One file per case study: `src/data/systems/*.ts` (`locked: true` encrypts the case body)
- CV page data: `src/data/cv.ts`
- Tool logos: `public/logos/` and the map in `src/data/logos.ts` (`__placeholder.svg` = still missing)
- Colours and fonts: the `:root` block at the top of `public/styles.css`

## Run and build
```
npm install
npm run dev                                   # local preview
LOCK_PASSWORD=your-password npx astro build   # output in dist/
```
Locked cases open with the password, or with `#key=<password>` at the end of the case URL.
There is no default password: if `LOCK_PASSWORD` is not set at build time, the locked part of each case is left out of the build (the build logs a `[lock]` warning) and the page says so.

`scripts/relativize.mjs dist` is only for the claude.ai preview; Cloudflare Pages does not need it.

## Deploy (Cloudflare Pages)
Build command `npx astro build`, output `dist`, env var `LOCK_PASSWORD` set for both Production and Preview (builds without it ship no locked content), Node 22.

`design-canvas/` holds the scripts that generate the design mockups (not part of the site).
