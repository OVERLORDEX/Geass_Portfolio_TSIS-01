# AGENTS.md — Working Conventions

Guidance for anyone (human or AI) modifying this project.

## Hard constraints

- Static site only: HTML, CSS, vanilla JavaScript. No frameworks, no TypeScript,
  no backend, no database, no authentication, no build step.
- Relative paths only. The site must deploy to InfinityFree as flat static files.
- Never include secret keys, tokens or environment variables.

## Architecture

- **Content lives in `translations.js`** (the `TRANSLATIONS` dictionary).
  Never hardcode user-facing copy in `index.html` beyond the English defaults:
  every element carries `data-i18n`, `data-i18n-aria` or `data-i18n-ph` keys, and
  the dictionary is the single source of truth for all three languages.
- **Logic lives in `script.js`** (one IIFE): preferences, language application,
  terminal, navigation, reveal animations. It reads only from `TRANSLATIONS`.
- **Presentation lives in `styles.css`**, organized top-to-bottom as:
  tokens → light-theme override → base → header → hero → terminal → bento
  → footer → motion control → responsive breakpoints.

## Style rules

- Maintain CSS with the existing token system (`--gold`, `--crimson`, `--blue`,
  `--text`, etc.). Add new colors as tokens, not inline values.
- All animations must be gated: they are disabled under
  `[data-motion="reduced"]` and `prefers-reduced-motion: reduce`.
- JavaScript: ES5-compatible syntax, strict mode, no modules (file:// friendly).
- New sections in `index.html` must: use a semantic `<section>` with an
  `aria-labelledby` heading, sit inside the Bento grid with a `span-N` class,
  and add nav + translation keys in all three languages.

## Content integrity

- Do not fabricate achievements, projects, skills or personal data beyond what
  the owner provides. Contact details stay as placeholders by design.

## Verification checklist before delivery

1. Open `index.html` in a browser — no console errors.
2. Switch each language; confirm all sections translate and `lang` updates.
3. Toggle theme and reduced motion; reload — preferences persist.
4. Run every terminal command, including an unknown one; clear works.
5. Narrow viewport to mobile width; menu opens and links collapse it.
6. Keyboard-only pass: skip link, focus rings, menu Escape close.
