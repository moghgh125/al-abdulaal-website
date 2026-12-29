# Al-Abdulaal website: home page prototype

Open `index.html` (Arabic) or `en/index.html` (English) in a browser. No installation is needed.

- `src/home.mjs`: the page template. `src/lang/ar.json` and `src/lang/en.json`: all the text.
- After changing anything in `src`, run `node src/build.mjs` to rebuild both pages.
- `site/assets` uses the same folder layout as the Laravel project (`public/site/assets`).
- `START_COUNTRY` in `src/home.mjs` sets which country is shown first.
- Anything marked "to be added" (`.pending`) or `data-soon` is waiting for confirmed information.
- Font: IBM Plex Sans Arabic (SIL Open Font License).

## Movement (added after the first review)
- **Opening:** `.opening` + `.mark` in `src/home.mjs` (the logo split into its real parts), timing in `home.css` ("the opening"), landing and skipping in `main.js`. `--go` is the moment the hero starts. It is off for links to a section, back/forward, page changes and reduced motion.
- **Hero height:** `.hero` is exactly one screen on every device; `.hero__street` takes the height that is left. The search box is its own section (`.find`) below it.
- **Flags:** drawn on `canvas.stage__wave` in `home.js`; stops when off screen. Without canvas or with reduced motion the still photo is shown.
- **Headlines:** `main.js` wraps each word in `.w`; depth uses `--sc`, `--mx`, `--z`, `--sz`.

## Type, titles and sections
- **Font:** IBM Plex Sans Arabic for everything, both languages (400, 600, 700; files in `site/assets/fonts`).
- **Layout source:** Figma "HOME — Desktop 1440 (Home B, reviewed)" (node 106:101): full-width sections, one-weight titles in the text colour. Two agreed differences: the hero fills the first screen alone with the search card just below it, and the nationality section is concept B.
- **Space:** `--sp` is the room above and below the content of a section, `--h2` the title size (both in `main.css`). Steps and about titles break into two lines, as in Figma.
- **Nationality section:** built from Figma "Home A / Countries — concept B (featured flag)" (node 55:204). The first country is `START_COUNTRY` in `home.mjs`; `fx` / `fxp` there set which part of a flag shows on wide screens / phones. A worker picture must be cut out, with the feet or legs ending at its bottom edge. The two earlier versions are in `../previous-versions/`.

## Home A hero (second page to compare)
- `home-a.html` / `en/home-a.html`: the same page opening with Figma "Home A / Hero — approved" (node 35:12). `index.html` is not affected. Both come from `src/home.mjs` (`v = 'a'`), with `hero-a.css` and `hero-a.js` loaded only there.
- **Running line:** one SVG path measured from the two `.run__bar` elements. It draws under the houses at the opening, and scrolling takes it round the search card. In Figma it carries on round the Home A services section; here it closes after the search card, because the sections below are Home B's.
- `heroA` in `home.mjs`: house sizes and photo positions in Figma pixels; `k` is the order in which the line reaches each house.
