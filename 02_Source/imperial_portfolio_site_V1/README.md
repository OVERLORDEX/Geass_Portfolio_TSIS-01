# Beyond the Code — My Digital Journey

Static multilingual personal portfolio of **Amir Zhakyp** (Information Systems, KBTU).
Built with plain HTML, CSS and vanilla JavaScript — no frameworks, no backend, no build step.

## Features

- Single-page layout with a premium Bento Grid
- Three languages: English, Russian, Kazakh (switch in the header)
- Dark (imperial) and light (royal parchment) themes
- Reduced-motion toggle and `prefers-reduced-motion` support
- Simulated terminal: `help`, `about`, `skills`, `projects`, `education`, `motto`, `clear`
- Accessible: skip link, keyboard focus states, ARIA labels, semantic headings

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and all sections |
| `styles.css` | Design tokens, themes, layout, animations |
| `translations.js` | All site copy in EN / RU / KZ (`TRANSLATIONS` dictionary) |
| `script.js` | Language, theme, motion, terminal, navigation logic |
| `assets/favicon.svg` | Original eye-emblem favicon |

## Editing content

All visible text lives in `translations.js`. To change wording, edit the value for
the matching key in each language block — the HTML references keys via `data-i18n`.

## Deploy to InfinityFree

1. Upload `index.html`, `styles.css`, `translations.js`, `script.js`, `README.md`,
   `AGENTS.md`, `LICENSES.md` and the `assets/` folder into the `htdocs` directory
   of your InfinityFree account (via the file manager or FTP).
2. Keep the relative paths intact — no configuration is needed.
3. Visit your free subdomain to verify the site loads.

## Deploy via GitHub

1. Push this repository to GitHub.
2. In InfinityFree, connect the repository or upload the files as above.

## Local preview

Open `index.html` directly in a browser, or serve the folder with any static file
server. No install step is required.

## Privacy

The site collects no data. Language, theme and motion preferences are stored only
in your browser's localStorage. The terminal is a local simulation.
