# Casa Magnolias — Version 23 (December 2026)

A single-page bilingual construction journal for family and friends at **https://casamagnolias.net**. The site is hosted on **GitHub Pages**.

## What's new

- Redesigned navigation: **Home / Our Journey / Gallery / Architectural Vision**.
- Latest progress section and chronological construction milestones.
- A unified photo gallery, with category filters, a "Show more" control, and left/right/swipe photo navigation.
- **18 newly approved photographs** from November 26–December 1, with Hank's **approved English captions** and corresponding Spanish translations.
- **4 photos explicitly excluded** from the review: IMG_0146, IMG_0150, IMG_0165, and IMG_0167.
- **No video from the December archive** was included; the previously approved Mexican-guitar construction montage remains.
- Preserved **65 existing construction photographs**, four architectural renderings, both floor plans, EN/ES switch, `noindex`, `.nojekyll`, and the custom domain `casamagnolias.net`.

## Publish to GitHub

1. **Keep a backup** of your currently working V22 site before replacing it.
2. Extract the V23 ZIP.
3. In the `hnw555-sma/casa-magnolias` repository, select **Add file → Upload files** and drag in the **contents** of the extracted folder (not the outer folder or ZIP).
4. Commit the changes to `main`. Existing files with the same names should be updated; ensure subfolders are retained.
5. Wait for **Actions / Pages** to indicate deployment success, then refresh [casamagnolias.net](https://casamagnolias.net) with **Ctrl+Shift+R**.
6. Confirm the carousel, EN/ES switch, gallery filters, slideshow arrows, video playback, and plans work on desktop and phone.

GitHub Pages' custom domain and HTTPS checkbox are already configured. The `CNAME` file in this ZIP preserves that domain. Do not delete or change the DNS records at Namecheap.

## Site structure

```text
index.html                  Homepage, navigation and sections
css/styles.css             Responsive design
js/gallery-data.js         Photo catalog, bilingual captions, dates, categories and journeys
js/app.js                  Interactive carousel, filters, language switch and photo viewer
assets/images/             All rendering, plan and construction images
assets/images/december-2026/  18 approved new photos (WebP, metadata removed)
assets/videos/             Previously approved construction montage
CNAME                      casamagnolias.net
.nojekyll                   GitHub Pages configuration
tools/validate.py          Local media-reference and integrity checks
```

## Future updates

- Add optimized images under `assets/images/<month>/` (avoid publishing iPhone originals and embedded GPS metadata).
- Add a record to `window.CASA_DATA.photos` in `js/gallery-data.js`: stable `id`, relative `src`, approved `en` caption, translated `es` caption, broad date label, `sort` number, category `tags`, and `recent: true` when appropriate.
- Add three prominent recent photo IDs to `window.CASA_DATA.latest` and, if relevant, update the journey entries.
- Verify via `python tools/validate.py` and preview in a browser before committing.
- For security, **do not** include phone numbers, entry codes, alarm layouts, or information you do not want accessible publicly. The `noindex` directive discourages search engines, but does not make the site private.

**Rights:** Architectural renderings are from the developer and the montage uses music sourced separately from Pixabay. Confirm reuse rights before wide public distribution.
