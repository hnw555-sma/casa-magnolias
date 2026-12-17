# Casa Magnolias — Version 28 (December 16, 2026)

A single-page bilingual construction journal for family and friends at **https://casamagnolias.net**. The site is hosted on **GitHub Pages**.

## Version 28 — December 15 and 16 walkthroughs added

- Added **Daily Walkthroughs / Recorridos diarios** navigation and a dated video section between Our Journey and Gallery.
- Retained the December 11, 13 and 14 walkthroughs and added December 15 (approved two-part merge, 5:26) and December 16 (3:02) as separate dated episodes, maintaining their portrait orientation.
- Included web-optimized December 15 (16.1 MB) and December 16 (11.7 MB) MP4s with original ambient audio; original iPhone files are not published.
- Added a poster from the real walkthrough (stone wall and staircase).
- Episode list automatically sorts with **newest first**; bilingual episode metadata lives in `js/gallery-data.js` under `walkthroughs`.
- Kept all previously approved photos, captions, bilingual features, architecture plans/renderings, construction montage, `noindex`, `.nojekyll` and `CNAME`.

## Future daily videos (through the planned December 17 handover)

For each new approved recording:

1. Export a browser-friendly H.264/AAC MP4 in the same **portrait aspect ratio** as captured, remove location metadata, and keep the size under GitHub's browser upload limit (25 MiB/file).
2. Add the video to `assets/videos/walkthrough-YYYY-MM-DD.mp4` and an optimized poster to `assets/images/walkthroughs/walkthrough-YYYY-MM-DD.webp`.
3. Append a new item to the `walkthroughs` array in `js/gallery-data.js` with unique `id`, ISO `date`, English/Spanish date/title/description, media paths and duration.
4. Run `python tools/validate.py`, preview, then upload only the changed files for the release. **Only changed files** need to be uploaded after Version 28 is deployed.

## GitHub publishing

1. Extract this ZIP and upload **its contents** to the root of your `hnw555-sma/casa-magnolias` repository (keep the folder hierarchy).
2. Commit changes to `main` and confirm the Pages deployment succeeds.
3. Open `https://casamagnolias.net/?v=28` and refresh using Ctrl+Shift+R if needed.
4. Test the Walkthroughs navigation, portrait video playback, both languages, photos, and montage.

GitHub Pages is publicly accessible despite the `noindex` instruction. Do not publish security details, door codes, or location metadata in media.

## What's new

- Redesigned navigation: **Home / Our Journey / Gallery / Architectural Vision**.
- Latest progress section and chronological construction milestones.
- A unified photo gallery, with category filters, a "Show more" control, and left/right/swipe photo navigation.
- **18 newly approved photographs** from November 26–December 1, with Hank's **approved English captions** and corresponding Spanish translations.
- **4 photos explicitly excluded** from the review: IMG_0146, IMG_0150, IMG_0165, and IMG_0167.
- Added the December 15 and 16 daily walkthroughs; the previously approved Mexican-guitar construction montage remains.
- Preserved **65 existing construction photographs**, four architectural renderings, both floor plans, EN/ES switch, `noindex`, `.nojekyll`, and the custom domain `casamagnolias.net`.

## Version 25 deployment checklist

1. The December 13 video and poster are stored in `assets/videos/` and `assets/images/walkthroughs/`, respectively.
2. The site catalog, homepage version metadata, and validation script are updated for Version 25.
3. Commit the changed files to `main` and wait for **Actions / Pages** to indicate deployment success.
4. Open [casamagnolias.net](https://casamagnolias.net/?v=28) and refresh using **Ctrl+Shift+R** if needed.
5. Confirm the December 16 episode appears first, followed by December 15, 14, 13 and 11; verify videos play and language switching works.

GitHub Pages' custom domain and HTTPS checkbox are already configured. The `CNAME` file preserves that domain. Do not delete or change the DNS records at Namecheap.

## Site structure

```text
index.html                  Homepage, navigation and sections
css/styles.css             Responsive design
js/gallery-data.js         Photo catalog, bilingual captions, dates, categories and journeys
js/app.js                  Interactive carousel, filters, language switch and photo viewer
assets/images/             All rendering, plan and construction images
assets/images/december-2026/  18 approved new photos (WebP, metadata removed)
assets/videos/             Construction montage and dated walkthrough videos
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
