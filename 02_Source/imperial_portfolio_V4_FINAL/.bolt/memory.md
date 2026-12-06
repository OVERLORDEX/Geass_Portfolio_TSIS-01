# Project memory

## Product intent & audience

- TSIS Task 04 ("Beyond the Code"): static multilingual personal portfolio for Amir Zhakyp (Information Systems, KBTU), flat static files deployed to InfinityFree (upload source files directly to `htdocs/`, not dist/).
- Current milestone: **V3.5.1 release candidate**, pending production verification. No further functionality changes allowed until checks complete.
- Audience: instructor, peers, recruiters.
- Hard constraints: HTML/CSS/vanilla JS only; no frameworks/backend/db/auth/secrets/external requests; relative paths; no fabricated data.

## Brand personality & voice

- Dramatic, elegant, "royal" first-person tone; motto about creating "my own era of coding and programming".
- Terminal voice: concise, technical, playful "unknown command" fallback.

## Visual design & UX direction

- "Imperial Anime Terminal" aesthetic — Code Geass-inspired (original CSS/SVG art only, no franchise assets).
- Palette: imperial black (~#0a0a0f), royal gold (~#d4af37), crimson (~#8b0021, edge #E0506E), electric blue (~#00d4ff/#38bdf8).
- Bento Grid, gold-framed tiles, gold-glow headings with crimson diamond mark.
- Header emblem (V3.4): original Geass-inspired almond eye SVG — gold outline, dark interior, crimson iris, wing-like crimson sigil; decorative (`aria-hidden`) inside the Home link; 4.5s breathing iris glow, hover/focus max scale 1.06, disabled by both reduced-motion mechanisms. Crimson is the base energy state.
- Imperial Eye (hero): nested rotation via `transform-box: fill-box`; gold orbit CW 28s, blue CCW 19s; pupil follows pointer ±7px; static under reduced motion.
- Light mode = "royal parchment" (ivory bg, deep gold, dark crimson); emblem has a light variant.
- Interactions: scroll fade-in, scroll-spy nav, hamburger below 860 px (Escape-closable), terminal, filters (`aria-pressed`), root `data-energy` theming, scroll progress bar, back-to-top.
- Contact tile: two clickable cards — email (`mailto:` zhakyp.amir.11.04@gmail.com) and GitHub (https://github.com/OVERLORDEX, new tab); email wraps safely on narrow screens.
- Accessibility: skip link, `:focus-visible`, ARIA landmarks, `prefers-reduced-motion` + manual toggle; SVGs `aria-hidden` or named; `aria-live="polite"` terminal output.
- Responsive: `minmax(0, 1fr)` tracks, `overflow-wrap`; no `break-all`/auto-hyphenation.

## Decisions, constraints & rationale

- Version bumped 1.0.0 → **3.5.1** in package.json and both package-lock.json root entries (dependency entries untouched, no regen).
- README updated: milestone = V3.5.1 release candidate pending production verification; deployment manifest = exactly `index.html`, `styles.css`, `script.js`, `translations.js`, `assets/favicon.svg` uploaded from source into `htdocs/`; explicit warning that Vite `dist/` omits classic JS files and must not be deployed as a package; public email flagged for final student privacy confirmation before publication. README verified free of fabricated Lighthouse results, production URLs, commit IDs, or completed human-testing claims.
- index.html / styles.css / script.js / translations.js intentionally untouched (no blocking defect found); edits limited to metadata/docs only. No Git init, GitHub, or publish performed.
- Files: `index.html` (12 sections + inline header emblem SVG), `styles.css` (1,539 lines), `script.js` (ES5 strict IIFE), `translations.js`, `assets/favicon.svg`, `README.md`, `AGENTS.md`, `LICENSES.md`; dev-only Vite toolchain (classic scripts not copied to dist).
- All copy via `data-i18n`; `<html lang>` + title/meta swapped; four localStorage keys (btc-theme/motion/lang/eye) with pre-paint read.
- Real contact details (user-supplied, owner-approved): email zhakyp.amir.11.04@gmail.com and GitHub OVERLORDEX, identical across all three languages; AGENTS prohibits adding further personal info.
- V3.5 contrast fix (D-01): light `--text-faint` darkened to `#6b6355`; WCAG-token ratios ≥5.0 on light backgrounds. Dead CSS removed (`.tag-list`, `.achievement`, `.quote`, `.art-*`).
- Translation dictionary: 168 keys × 3 = 504; 143 bindings all resolve; exact parity.
- Zero runtime deps; zero external requests; 4 storage keys only; terminal uses `textContent`-only output.
- Regression state verified at source: 7 projects, 6 filters, 3 languages, 2 themes, 3 energy states, KZ name "Әмір Жақып", approved titles; emblem SVG IDs unique; favicon reference valid.
- V3.5.1 verification executed: JS syntax clean; translation parity exact; local assets/references valid; Vite production build succeeded; version consistency confirmed.
- No browser runtime testing ever performed (no browser in environment); Lighthouse unmeasured and never estimated.

## Open questions & assumptions

- Defect register: D-02 non-module scripts block Vite bundling (accepted trade-off); D-03 no Git repo (student should `git init` + commit; not done by agent per instruction). D-01, D-04 resolved.
- Email exposure: public `mailto:` visible on live site — flagged in README for final student yes/no; click-to-copy alternative offered but undecided.
- Student decisions pending: Git init/commit, optional click-to-copy, optional RU/KZ native-speaker review (incl. contact/privacy strings).
- Outstanding manual checks: responsive matrix (320–1920 px, 3 languages), Lighthouse, terminal NEG-01…10, aria-live, screen-reader/keyboard walks, contact-card focus/new-tab behavior, 320 px RU/KZ strings, real-user usability protocol (prepared, no participants).
- Post-deploy: confirm HTTPS and behavior on shared hosting. Stepik certificate title unconfirmed.
- Site is not production-ready until browser/human/deployment checks complete; release manifest is the 5 runtime files only.