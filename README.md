# Proofmont website

Static one-page site, no build step. Upload the folder to any static host (Netlify, Vercel, Cloudflare Pages) and point proofmont.com at it.

- `index.html` is the page. All copy lives here.
- `css/site.css` is the styling. Brand colors and fonts are the tokens at the top.
- `assets/` holds the logo SVGs (burgundy and cream versions of the mark and wordmark).

Every button is a mailto link to contact@proofmont.com.

Before launch: add `assets/og.png` (1200x630) for link previews, or remove the og:image tag in index.html.
