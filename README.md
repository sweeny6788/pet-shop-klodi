# Pet Shop Klodi

Static website for Pet Shop Klodi — a family-run pet shop in Tirana, Albania (Rruga e Dibrës 70).

Bilingual EN ↔ SQ (toggle in header, persists in localStorage). No build step.

## Structure
- `index.html` — the site
- `style.css` — site styles
- `script.js` — site behaviour (gallery, video carousel, Instagram cards)
- `shared/` — translations, shop info, media manifest, framework JS, common CSS, images & videos

## Running locally
```
npx serve .
```

## Editing
- Shop info: `shared/shop-data.js`
- Translations (EN/SQ): `shared/translations.js`
- Media: drop files into `shared/images/` or `shared/videos/`, then update `shared/media.js`
