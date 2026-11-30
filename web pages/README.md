# BlueSnake Network — redesigned website

## Folder layout

- `index.html` — language selection page.
- `en-GB/` — English (Great Britain) pages.
- `en-GB/en-python/` — Python project index, categories, repositories, and project pages.
- `errors/en/` — reusable English under-construction page.
- `assets/css/site.css` — shared design system and responsive styles.
- `assets/js/accessibility.js` — shared accessibility controls and preference persistence.
- `assets/js/home-feed.js` — shared renderer for content lists.
- `data/en-GB.js` — English homepage/project feed data only.

## Paths: relative only

All local links and asset references use paths relative to the current HTML file. No local URL starts with `/`. For example:

- `index.html` → stylesheet: `assets/css/site.css`
- `en-GB/english-home.html` → stylesheet: `../assets/css/site.css`
- `en-GB/en-python/en-python-index.html` → stylesheet: `../../assets/css/site.css`

External links such as `https://...` remain absolute because they point to other websites.

## Original main navigation

The same five items appear in the same order on every page: `Home`, `python`, `digital games`, `Support`, `news`. The last three lead to purpose-specific under-construction pages until their content is ready.

## Editing tools and modularity

1. Edit global visual design in `assets/css/site.css`; shared components are styled there.
2. Edit accessibility behaviour in `assets/js/accessibility.js`.
3. Edit homepage feed text and links in `data/en-GB.js` rather than in each HTML page.
4. Edit page content in the HTML file for that page. Source is indented and split across lines for easier manual editing.
5. Add a page by copying a similar page, changing its title/content, and calculating local paths relative to its folder. Reuse the shared header, exact main navigation, footer, and accessibility controls.
6. New content areas in the under-construction pages are intentionally blank and marked with HTML comments for later editing.

## File-size limits

- CSS maximum: 500 KB.
- JavaScript maximum (excluding databases): 400 KB.
- English JavaScript database maximum: 100 KB.
- HTML maximum: 50 KB (up to 100 KB for larger pages).

`FILE_SIZE_AUDIT.txt` records the generated sizes and checks local links. The four original Python ZIP archives are retained byte-for-byte; no Python source was edited.
