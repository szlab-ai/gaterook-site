# GateRook

Official bilingual product site for **GateRook**, an application firewall and
connection monitor for macOS 13 and later.

- [English](https://szlab-ai.github.io/gaterook-site/en/)
- [简体中文](https://szlab-ai.github.io/gaterook-site/zh/)
- [Privacy Policy](https://szlab-ai.github.io/gaterook-site/en/privacy/)
- [Support](https://szlab-ai.github.io/gaterook-site/en/support/)

The privacy policy URL is the one App Store Connect asks for separately, and it
is also the one `GRAboutPresentation.privacyPolicy` in the application points at.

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

`npm run verify` builds and then gates the output: every required route exists,
every local link resolves, no page loads an external script, and no HTML or CSS
outside a comment references a host other than this site. That last check is the
one that matters — see below.

## No third parties

The product's claim is that nothing leaves your Mac. A site making that claim
should not hand its readers' IP addresses to a font CDN or an analytics vendor to
say so. There are none here: no analytics, no cookies, no advertising, no
third-party runtime scripts, and the two typefaces are served from this site.

Both faces are under the SIL Open Font License 1.1 — Instrument Sans and IBM Plex
Mono, Latin subsets only, about 50 KB together. CJK falls through to PingFang SC,
which every Mac already has.

## Design

Colours are the application's own palette, lifted from
`App/DesignSystem/Foundation/GRThemePalette{+Light,+Dark}.swift` in the GateRook
repository, so the site and the product are the same object in two media. Amber
means "a connection" and is the only saturated colour on the page.

The hero drawing is a drawing, not a stand-in for a screenshot: arcs leaving one
origin for destinations on a limb. Product screenshots are left as reserved slots
until they are captured from a signed build. As everywhere in GateRook, no
national borders or other political geography are drawn.

## Deployment

Pushes to `main` run `npm ci && npm run verify` and then publish `dist/` to
GitHub Pages.

Contact: **szlab.ai@outlook.com**
