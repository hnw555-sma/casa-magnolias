# Casa Magnolias — Version 24 (December 11, 2026)

A single-page bilingual construction journal for family and friends at **https://casamagnolias.net**. The site is hosted on **GitHub Pages**.

## Version 24 — December 11 walkthroughs

- Added **Daily Walkthroughs / Recorridos diarios** navigation and a dated video section between Our Journey and Gallery.
- The first episode is the full December 11 iPhone walkthrough (5:37), presented vertically in its original **9:16 portrait** orientation.
- Included the reviewed **432 × 768, ~17 MB MP4**, with original ambient sound and no embedded location tags; the 398 MB source is **not** published.
- Added a video poster from the real walkthrough (stone wall and staircase).
- Episode list automatically sorts with **newest first**; new episode metadata, including bilingual title, date and description, lives in `js/gallery-data.js` under `walkthroughs`.
- Kept all previously approved photos, captions, bilingual features, architecture plans/renderings, construction montage, `noindex`, `.nojekyll` and `CNAME`.

## Future daily videos (through the planned December 17 handover)

For each new approved recording:

1. Export a browser-friendly H.264/AAC MP4 in the same **portrait aspect ratio** as captured, remove location metadata, and keep the size under GitHub's browser upload limit (25 MiB/file).
2. Add the video to `assets/videos/walkthrough-YYYY-MM-DD.mp4` and an optimized poster to `assets/images/walkthroughs/walkthrough-YYYY-MM-DD.webp`.
3. Append a new item to the `walkthroughs` array in `js/gallery-data.js` with unique `id`, ISO `date`, English/Spanish date/title/description, media paths and duration.
4. Run `python tools/validate.py`, preview, upload the updated `js/gallery-data.js` and new media files. **Only changed files** need to be uploaded after Version 24 is deployed.

## GitHub publishing

1. Extract this ZIP and upload **its contents** to the root of your `hnw555-sma/casa-magnolias` repository (keep the folder hierarchy).
2. Commit changes to `main` and confirm the Pages deployment succeeds.
3. Open `https://casamagnolias.net/?v=24` and refresh using Ctrl+Shift+R if needed.
4. Test the Walkthroughs navigation, portrait video playback, both languages, photos, and montage.

GitHub Pages is publicly accessible despite the `noindex` instruction. Do not publish security details, door codes, or location metadata in media.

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
