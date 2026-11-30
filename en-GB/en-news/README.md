# BlueSnake Network News pages

## Contents

Place the `en-news` folder inside your existing `en-GB` folder. It contains:

- `en-news-index.html` — News landing page and article directory.
- `welcome-to-news.html` — Welcome article.
- `shadow-dungeons-server-out.html` — Announcement about the server and its listed features.
- `shadow-dungeons-2-0.html` — Shadow Dungeons 2.0 feature overview.
- `DATA-CHANGES.txt` — Copy-and-paste instructions for `data/en-GB.js`.

## Installation

1. Extract the `en-news` folder into the website's existing `en-GB` folder.
2. Keep the existing shared files in place:
   - `assets/css/site.css`
   - `assets/js/accessibility.js`
   - `data/en-GB.js`
3. Open `DATA-CHANGES.txt` and apply its suggested change to `data/en-GB.js`.
4. In the existing pages' main navigation, change only the `news` link target to `en-news/en-news-index.html`. Keep the five navigation labels and their order unchanged:
   `Home`, `python`, `digital games`, `Support`, `news`.
5. Test the News index and each article through your normal website host or local HTTP server.

## Paths

The pages use relative paths only for local resources and links. No local URL begins with `/`.

Because these pages live in `en-GB/en-news/`, the shared stylesheet is `../../assets/css/site.css`, the shared accessibility script is `../../assets/js/accessibility.js`, and the home page is `../english-home.html`.

External links, if added in future, may use full `https://` URLs.

## Editing the articles

- Edit the article text directly in the relevant HTML file.
- The News index has one article card per article. To add an article, copy an existing `<article class="card">` block in `en-news-index.html`, change its heading, summary and link, then create the linked HTML page by copying a similar article page.
- Keep the original five-item navigation consistent across pages.
- Sections marked `FUTURE CONTENT` are intentionally blank for future content such as publication dates, screenshots, changelogs, FAQs, or server details.
- HTML is formatted line by line to make manual editing easier.

## Accuracy and privacy notes

Feature descriptions are based on the features supplied in the request and example pages. Descriptions of user permissions, remote access, HTTPS, control locking and data privacy are intentionally general; actual behaviour depends on implementation and server configuration. HTTPS support and privacy features do not, by themselves, guarantee security or legal compliance.

## File size limits

Each page is designed to remain well below the requested 50 KB HTML limit. No Python source files are included or modified by this News-page package.
