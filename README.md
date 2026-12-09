# CalcuDay

Static, 100% client-side calculator hub for [calcuday.com](https://calcuday.com). No dependencies, no server, hosted on Cloudflare Pages.

## Commands

```bash
npm run build            # src/ → dist/
npm run serve            # http://localhost:4173
npm test                 # build + same-language similarity (<20%) + Playwright (390x844 & 1440x900)
npm run screens          # preview screenshots → reports/screens
```

Cloudflare Pages settings: **Build command** `node build.mjs` · **Output directory** `dist` · no environment variables needed.

## Layout

| Path | What lives there |
| --- | --- |
| `src/site.json` | origin, languages, categories (all 25 tools), AdSense switch |
| `src/i18n/{lang}.json` | UI strings, category + tool names, slugs, per-tool labels |
| `src/tools/{id}.js` | tool definition (inputs, defaults per language) + `compute()` – shared by build and browser |
| `src/content/{lang}/{id}.md` | how-to, formula, example, tips, FAQ (sections `## key \| Heading`) |
| `src/assets/` | `styles.css` (tokens, light/dark), `core.js` (formatting + SVG charts), `app.js` (theme, text/voice search, favorites, directory filters, mobile bar, PWA), `ux.js` (URL state, recent, A/B compare, share, print, voice fill), `sci.js` (home scientific calculator) |
| `src/static/img/` | 3D artwork (WebP) per tool + category, hero robot; `sizes.json` holds width/height. New tool → add its art key to `ART` in `build.mjs` |
| `src/data/prices.json` | **the one place for AI model prices** (USD per 1M tokens, `updated` date shown on the page, also published at `/data/prices.json`) |
| `src/static/` | icons and OG images (regenerate with `npm run images`) |

## Adding a tool

1. `src/tools/<id>.js` with `inputs` and `compute(values)` returning `{ kpis[4], charts[], table }`.
2. Add `src/i18n/tools/<id>.json` with slug, labels, options, KPI and chart strings for all six languages.
3. Write `src/content/<lang>/<id>.md` for all six languages.
4. `npm test`.

## Ads

Side rails (160×600) are in the markup but `hidden` and `display:none`. After AdSense approval set `ads.enabled: true` and fill `client`/slot ids in `src/site.json`; the rails then appear only at ≥1280px.

## Updating AI prices

Edit `src/data/prices.json` (rates per 1M tokens, optional `long` rate card above `over` tokens, `batch` multiplier), set `updated` to today and run `npm test`. Nothing else needs to change.
