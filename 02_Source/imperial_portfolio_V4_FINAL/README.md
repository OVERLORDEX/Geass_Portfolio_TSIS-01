# Beyond the Code — My Digital Journey

A static, multilingual personal portfolio website for **Amir Zhakyp**, student of
Information Systems at KBTU (Kazakh-British Technical University).

> "I will create my own era of coding and programming."

**Current milestone: V3.5.1 — release candidate.** All source-level verification
has passed; the site is pending production deployment and browser/human
verification (Lighthouse, responsive matrix, screen-reader pass) before it can
be considered fully production-ready.

---

## Project purpose

This website is the deliverable for **TSIS #01 — Vibe-Coded Personal Website**, an
individual university assignment. It presents a student educational portfolio to an
audience of instructors, peers and potential recruiters, and demonstrates the ability
to hand-craft a complete, accessible, multilingual website with **no frameworks, no
backend and no build step** — deployable anywhere as plain static files.

---

## Features

- **Single-page Bento Grid layout** with 12 sections: Home (hero), About Me,
  Education, Completed Subjects, Technical Skills, Projects, Achievements, Hobbies,
  Extracurricular Activities, Future Plans, Contact, Privacy Statement.
- **Three languages** — English, Russian and Kazakh — switchable from the header,
  with all content localized (including terminal responses).
- **Dark and light themes** — "imperial black" and a "royal parchment" light mode.
- **Reduced-motion toggle** — a manual switch in the header, independent of the
  operating-system `prefers-reduced-motion` setting (both are respected).
- **Simulated terminal / command center** with the commands `help`, `about`,
  `skills`, `projects`, `education`, `motto`, `status`, `awaken`, `limitless`,
  `dominion`, `theme`, `lang en|ru|kz`, `goto home|about|projects|education|skills|contact`,
  `clear`, plus localized aliases in Russian
  (`помощь`, `обо-мне`, `навыки`, `проекты`, `образование`, `девиз`, `статус`, `тема`,
  `язык`, `перейти`, `очистить`) and Kazakh (`көмек`, `туралы`, `дағдылар`, `жобалар`,
  `білім`, `ұран`, `күй`, `тіл`, `өту`, `тазалау`).
  Supports command history with the ↑/↓ arrow keys, a localized "unknown
  command" fallback, and quick-command buttons.
- **Imperial Eye energy states** — Crimson Awakening, Limitless Energy and Royal
  Dominion, selectable via accessible buttons or by clicking the eye. The active
  energy mode also drives the site's ambient lighting, scroll-progress bar and
  selected accent details. The preference is saved and restored on reload.
- **Project archive with filtering** — all seven projects have original SVG
  illustrations and can be filtered by All / Web / Java / Games / Database /
  Algorithms, with localized labels and an accessible pressed state.
- **Original "Imperial Anime Terminal" visual identity** — imperial black
  background, royal gold framing, a crimson abstract eye sigil with rotating ring
  and pulsing halo, electric-blue terminal glow with a CRT scanline texture, and
  concentric ring decorations.
- **Scroll-driven interactions** — section reveal on scroll and scroll-spy
  navigation highlighting, both disabled when motion is reduced.

## Technology stack

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5, single page |
| Styling | One hand-written CSS file, custom properties (design tokens), CSS Grid & Flexbox, SVG inline graphics |
| Behavior | Vanilla JavaScript (ES5-compatible, no modules, no dependencies) |
| Fonts | System font stacks only — no webfonts loaded |
| Persistence | Browser `localStorage` only (theme, language, motion preference, eye energy state) |
| Hosting | Any static file host; built and tested against InfinityFree |

There is **no** React/Next.js/TypeScript, **no** backend, **no** database,
**no** authentication, **no** build step required for deployment, and **no**
secrets or environment variables anywhere in the repository.

---

## File structure

```
.
├── index.html          ← page structure; every text node carries a data-i18n key
├── styles.css          ← all styling: tokens → themes → components → responsive
├── translations.js     ← TRANSLATIONS dictionary: all copy in EN / RU / KZ
├── script.js           ← language, theme, motion, terminal, nav, reveal logic
├── assets/
│   └── favicon.svg     ← original eye-emblem favicon
├── README.md           ← this file
├── AGENTS.md           ← conventions for anyone (or any AI) editing the project
├── LICENSES.md         ← asset ownership and copyright notices
├── package.json        ← dev preview server config only (not needed for deployment)
└── .gitkeep
```

Content and logic are separated: **all visible wording lives in `translations.js`**.
`index.html` contains only English default text as a fallback; `script.js` never
hardcodes copy.

---

## How to open locally

No installation is needed. Either:

- **Directly:** double-click `index.html` — the site runs from the file system.
- **With the preview server** (used by the development environment):
  ```
  npm install
  npm run dev
  ```
  This only serves the files locally; the deployment artifact is still the plain
  source files listed above.

---

## How to deploy to InfinityFree

**Deployment manifest — upload exactly these files** from the source into
`htdocs` (via File Manager or FTP):

```
index.html
styles.css
script.js
translations.js
assets/favicon.svg
```

1. Log in to your InfinityFree account and open the control panel for your domain.
2. Open **File Manager** (or connect via FTP) and navigate to the `htdocs` folder.
3. Upload the five manifest files, keeping the `assets/` folder structure.
4. Do **not** upload `package.json`, `package-lock.json`, `node_modules/` or `dist/`
   — they are development-only.
5. Visit your free subdomain in a browser to confirm the site loads.

**Important: do not upload `dist/` as the deployment package.** The production
build output bundles the CSS but **does not include the classic JavaScript files**
(`script.js`, `translations.js`), because they are loaded without
`type="module"` and Vite cannot bundle them. A `dist/`-only upload would ship a
site with no working interactions. Deploy the plain source files listed in the
manifest instead.

Notes:
- All paths in the site are **relative**, so it works at any subdomain depth.
- The site uses no service workers, no HTTPS-required APIs and no server-side
  features, so it is unaffected by InfinityFree's free-tier limitations
  (injected analytics snippet, no HTTPS on free subdomains).

---

## Multilingual support

- Switch languages with the **EN / RU / KZ** buttons in the header. The choice is
  saved to `localStorage` and restored on the next visit.
- On first visit, the site guesses the language from the browser's locale
  (`ru*` → Russian, `kk*`/`kz*` → Kazakh, otherwise English).
- Every user-visible string is translated, including ARIA labels, the terminal's
  welcome/error messages and its command responses. The document's `lang`
  attribute is updated so screen readers pronounce content correctly.
- Terminal commands accept both English names and localized aliases; the
  `help` command lists the localized names for the active language.

---

## Accessibility notes

- **Skip-to-content link** as the first focusable element.
- **Semantic HTML5** landmarks (`header`, `nav`, `main`, `section` with
  `aria-labelledby`, `footer`) and a sensible heading hierarchy.
- **Visible keyboard focus** everywhere via `:focus-visible` outlines.
- **Reduced motion** honored twice: the OS-level `prefers-reduced-motion` setting
  and a manual header toggle. All animations (rings, eye pulse, reveals) stop.
- **Color contrast** targets WCAG AA in both dark and light themes.
- Filter buttons, energy-state buttons and quick commands expose their state
  via `aria-pressed`.
- A **back-to-top** button appears after scrolling past the first screen.
- Decorative graphics (rings, frame corners, brand mark) are `aria-hidden`;
  meaningful graphics (the eye sigil) have localized accessible names.
- The mobile menu is reachable by keyboard and closable with `Escape`.

---

## Known limitations

- **Public contact information — final privacy review pending.** The Contact
  section shows the owner's email address (zhakyp.amir.11.04@gmail.com) and
  GitHub profile link (https://github.com/OVERLORDEX). The owner supplied these
  details but should give the public email one final confirmation before the
  site goes live; a click-to-copy alternative can replace the visible `mailto:`
  link if spam becomes a concern.
- **Certificate title pending verification.** The exact official title of the
  Stepik certificate is to be confirmed by the owner; the section deliberately
  shows no fake certificate number, seal or verification URL.
- **Energy-state accent coverage.** The energy mode drives ambient lighting,
  the scroll-progress bar and selected markers; it intentionally does not recolor
  the whole site, keeping text contrast stable.
- **The terminal is a simulation.** It responds from a fixed script and processes
  nothing beyond the predefined commands — there is no shell behind it.
- **Single-page layout.** All 12 sections live on one long page; on slow
  connections the initial load includes all copy in three languages (the active
  dictionary only is applied).
- **RU/KZ wording** is authored but not yet reviewed by the owner in his own
  voice; minor phrasing may change.
- **No dark-mode system sync.** The theme defaults to dark rather than following
  the operating system preference (a deliberate choice for this aesthetic).
- **System fonts only.** The design uses system font stacks; exact letterforms
  vary slightly across operating systems.
