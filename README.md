# GateRook

Official bilingual product site for **GateRook**, an application firewall and
connection monitor for macOS 26 and later.

- [English](https://szlab-ai.github.io/gaterook-site/en/)
- [简体中文](https://szlab-ai.github.io/gaterook-site/zh/)
- [Privacy Policy](https://szlab-ai.github.io/gaterook-site/en/privacy/)
- [Support](https://szlab-ai.github.io/gaterook-site/en/support/)

The language-neutral `/privacy/` route is used by the Mac app. It sends visitors
to the English or Simplified Chinese policy. Store localizations can link directly
to the corresponding policy and support pages.

## Development

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm run verify
```

Astro builds to `dist/` against the `/gaterook-site/` GitHub Pages base path.
English and Simplified Chinese are generated under `/en/` and `/zh/`; the root
route picks Chinese for a Chinese browser locale and English otherwise.

The build gate verifies local links, section anchors, language switches, fonts,
contact details, sample routes and macOS compatibility copy. It rejects remote
scripts and unknown hosts. Links to Apple privacy and the support group require
a deliberate click. No visitor connection data, analytics, cookies, third-party
runtime scripts or external fonts are used by the demo. Hosting still entails
ordinary HTTP requests to GitHub Pages.

## Refresh the workspace screenshots

Import both native captures after exporting the Mac screenshots in the app
repository. The site stores full-resolution WebP copies. The captions identify
sample data and paid features. Keep amounts off the public site. The app shows
current storefront prices through StoreKit.

```sh
node scripts/import-workspace.mjs ../GateRook/proj/Artwork/AppStore/macOS
npm run verify
```

## Artwork and dependencies

The landing page uses original inline SVGs, the existing product icon, and a
locally rendered, orthographic globe. All cities, traffic, app names and
decisions are examples. Row switches and city switches share in-memory state.
The visual uses texture and motion only as enhancements. Labels and dashed
lines distinguish blocked routes, including with reduced motion.

- Existing local Latin subsets of Instrument Sans and IBM Plex Mono use
  SIL OFL 1.1. CJK uses the system font.
- Geographic input is the previously reviewed Blue Marble land mask from
  GateRook's `Tools/GlobeSpike/THIRD_PARTY_ASSETS.md`. [NASA’s Scientific
  Visualization Studio, visualization 4439](https://svs.gsfc.nasa.gov/4439/)
  provides `flat_bluemarble_8192x4096.tif` (SHA-256
  `87053cd6e5c3408c3a4c8fcd302538057b98f177e283b66bd0ee8e4bd7a95a51`).
  The NASA-created geographic data is US government material (public domain
  in the US, no SPDX software license). Use the land classification only,
  with source credit in the footer. No NASA trademarks, logos, people, third-party
  imagery or implied endorsement. See [NASA media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/).
  The website adds no data service or runtime dependency. No changes to Mac
  app redistribution or its license inventory.
- The offline renderer verifies the pinned mask digest before reading it.
  It runs with sharp 0.35.4 already in the site's lockfile. No change to
  dependencies is needed. The checked-in WebP is the only shipped result.
  Regenerate from an adjacent GateRook checkout with
  `node scripts/render-earth.mjs ../GateRook/proj/Tools/GlobeSpike/build-assets/earth-land-mask-4k.jpg`.
  SHA-256 of the initial generated file is
  `2101d48c4a49c54c044358a34e7dc45abee8c8cf68790998550a50f164fae2c5`.

## Deployment

Pushes to `main` run `npm ci && npm run verify` and then publish `dist/` to
GitHub Pages.

Contact: **szlab.ai@outlook.com**
