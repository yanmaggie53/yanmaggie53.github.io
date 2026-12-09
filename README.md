# yanmaggie53.github.io

Maggie Yan's portfolio. Plain HTML, CSS, and JavaScript, no build step. Push to `main` and GitHub Pages publishes it.

## The time-of-day modes

The site follows the real sun for whoever is visiting. It works out where they are from their time zone (no location prompt), then picks:

| Mode | When |
| --- | --- |
| **sunrise** | dawn (sun 6° down) until the sun is 6° up, about an hour |
| **day** | then until 2pm |
| **afternoon** | 2pm to golden hour (the after-lunch slump) |
| **sunset** | golden hour (sun 6° up) to dusk (6° down), usually 60–80 min, earlier in winter |
| **night** | dusk to dawn |

Visitors can drag through their day on the bar in the sidebar to change the mode. Their choice follows them between pages until they close the tab, and "Follow my sky" puts it back.

**Testing:** add `?mode=sunset` (or `sunrise`, `day`, `afternoon`, `night`) to any URL, or `?at=18:30` to pretend it's a certain time.

## Where things live

```
index.html                 home: research interests (birds by day, a constellation at night), work (research / practice), garden
projects/*.html            case studies (one shared structure, see below)
after-hours.html           studio: figure drawings, self portraits, still lifes, architecture sketches, made by hand
about.html                 short intro + the full CV, readable on the page
assets/css/style.css       all styles; mode colors are at the top
assets/js/sky-time.js      sun math + picks the mode (loads first, in <head>)
assets/js/site.js          sky, day bar, clock (every page)
assets/js/home.js          research interests, filters, previews, garden
assets/js/pdf-reader.js    shows PDFs (CV, papers) as pages you can scroll
assets/js/after-hours.js   pin-up wall
assets/js/guide-map.js     the clickable guide map on the Knapp accessibility page
```

## Editing

- **Placeholder text** is wrapped in `<span class="todo">…</span>` (italic, dashed underline). Replace the whole span with your words.
- **Lately:** the `<ul class="news">` in the sidebar of `index.html`. Newest first, 2–4 items.
- **Research:** each `<article class="project">` in `index.html`, ordered by how central it is to what I want to study, not by date (the case-study "next project" links run in the same order and loop). The `data-methods` and `data-domains` lists feed the filter dropdowns automatically. Add `data-preview="assets/video/clip.mp4"` to play a muted clip on hover.
- **Practice** (internship + class work): the `.tile`s in the `data-panel="practice"` block. Use `<a class="tile" href="…">` once a project has its own page.
- **Research interests:** the `<figure data-interests>` at the top of `index.html`. Each theme sits at `--x`/`--y` (percent of the field), with its name above or below its dot (`data-label`); `data-about` is the list of focus areas written under the figure when someone points at the theme. Each `.ri__project` lists its themes in `data-themes` and sits at its own `--x`/`--y` as a small dot joined to them; from sunset it glows as a constellation. Put `data-side="left"` on a project near the right edge so its name opens leftward. On phones the themes are a plain row of chips. By day (sunrise, day and afternoon) the stars are birds: each theme is a bird with its own colour (`--bird` in its style) and plumage (`data-plumage`: `plain`, `spots`, `bars`, `streaks` or `weave`), each project is a smaller bird perched on its dot, the lines are wires strung between a pole on each side of the field (a wire runs through the birds it joins and sags a little; a theme with `data-pole="left"` or `"right"` carries its wires on to that pole, every other wire stops at its last bird, and at sunset they straighten into the constellation's lines), and a project in two themes wears the first theme's colour and plumage on its body and the second's on its wing. `home.js` builds the birds from the parts in the `.ri__parts` svg; the caption's day wording is the figcaption's `data-day`. To give a new theme a bird, add `--bird` and `data-plumage` to its `li`.
- **Studio** (`after-hours.html`)**:** each `.piece` on the wall. `data-kind` must match one of the filter chips. Artwork goes in `<div class="media media--art">` so it's never cropped: `src` is the 800px-wide wall copy (with its `width`/`height`), `data-full` is the big one shown up close. To give a piece a process story, add `<span class="piece__flag">process</span>` and a `<template class="piece__story">` inside it (copy the chainmail top's); it shows under the piece when it's opened.
- **New case study:** copy `projects/zzalign.html`, then update the title, the sidebar table of contents, and the next-project link. Research pages link in a loop in the order they appear on the home page.
- **Images:** swap a `<div class="media__placeholder">…</div>` for `<img src="assets/img/…" alt="…">` (keep it inside the `.media` box).
- **CV:** replace `assets/Maggie_Yan_CV.pdf` (keep the file name) and update the "Updated" date on `about.html`. The About page draws it as pages and offers a download.
- **Guide map** (`projects/knapp-accessibility.html`)**:** the `.vn__grid` is the Figma board as HTML, one `.vn__card` button per card and no image. Colours are the `vn--green` / `vn--purple` / `vn--blue` / `vn--grey` classes; `vn__head` and `vn__col` pin a cell to the third column. `assets/js/guide-map.js` grows a card when it's clicked.
- `zzalign-dashboard/`: a static snapshot of the ZzAlign Dash prototype, made by capturing the running app’s DOM and redrawing the two timeline graphs from `figures.js` with plotly.js. Regenerate it from the dashboard repo rather than editing it by hand.
- **Any PDF on a page:** `<div class="pdf" data-pdf="path.pdf"><div class="pdf__pages"></div></div>` plus `assets/js/pdf-reader.js`. Add `pdf--framed` to scroll it inside a window.
- **What the sidebar says you're doing** (based on the visitor's own time, so it never says where I am): `HOME_STATUS` at the top of `assets/js/site.js`.
- **Mode colors:** the `:root[data-mode="…"]` blocks at the top of `assets/css/style.css`.
- **Garden:** plant shapes and per-mode colors are in `assets/js/home.js` (`DRAW`, `GARDEN_COLORS`). Each visitor's garden is saved in their own browser.

## Fonts

- **Cabinet Grotesk** (Fontshare) for the name, headlines, and titles.
- **Satoshi** (Fontshare) for body text and interface.

Both load from Fontshare as two separate links. A combined Fontshare link returns Switzer in place of Satoshi, so keep them separate.

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.
