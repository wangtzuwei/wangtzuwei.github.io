# wangtzuwei.github.io

Personal academic site of Tzu-Wei (William) Wang, served by GitHub Pages at https://wangtzuwei.github.io/. Plain HTML, CSS and JavaScript, no build step.

## Structure

- `index.html` holds all content as a single page. The `<head>` also carries the canonical URL, Open Graph / Twitter card tags and the Person JSON-LD.
- `styles.css` holds the layout and the light and dark colour tokens (`:root` and `[data-theme="dark"]`).
- `script.js` runs the theme toggle, highlights the current section in the top bar and loads live Chess.com ratings (hidden if the API is unavailable).
- `research.html`, `outputs.html`, `awards.html` and `contact.html` redirect to the matching section of `index.html` so old links keep working.
- `404.html` is the not-found page GitHub Pages serves for unknown paths. It uses root-relative URLs (`/styles.css`) so it works at any depth.
- `favicon.svg` is the "TW" favicon.
- `assets/` holds the photos (WebP), the chess diagrams (SVG) and `WangTzuWei_CV.pdf`.
- `assets/fonts/` holds self-hosted Spectral (SIL Open Font License).
- `.nojekyll` tells GitHub Pages to serve the files as they are.

## Updating

1. Edit `index.html` and change the "Updated" date in the footer.
2. To replace the CV, overwrite `assets/WangTzuWei_CV.pdf` with the same file name.
3. For new photos, use WebP under 300 KB and set `width` and `height` to the file's real pixel size. Give each one an `alt` text and `loading="lazy"`, except anything in the first screen.
4. If the description or portrait changes, update the matching `og:` / `twitter:` tags and the JSON-LD in `<head>`.
5. Preview locally with `python -m http.server` and open http://localhost:8000/.
6. Commit and push to `main`. GitHub Pages publishes within a minute or two.
