# AGENTS.md — Working Conventions

Guidance for anyone (human or AI) modifying this project.

## Project scope

- TSIS #01 university assignment: a **static multilingual personal portfolio**
  ("Beyond the Code — My Digital Journey") for Amir Zhakyp, Information Systems
  student at KBTU.
- **Hard constraints — never violate:**
  - Static files only: HTML, CSS, vanilla JavaScript.
  - No frameworks, no TypeScript, no backend, no database, no authentication,
    no server-side code of any kind.
  - No build step required for deployment. Relative paths only.
  - Must remain deployable to InfinityFree as flat static files.
  - Never include secret keys, tokens, API keys or environment variables.
  - Never add dependencies beyond the dev-only preview server.

## Coding conventions

- **Content lives in `translations.js`** (the `TRANSLATIONS` dictionary).
  It is the single source of truth for all wording in EN, RU and KZ.
  `index.html` may contain only the English defaults as fallback text; every
  translatable element must carry `data-i18n`, `data-i18n-aria` or
  `data-i18n-ph` keys that resolve in **all three** dictionaries.
- **Logic lives in `script.js`** — one IIFE, ES5-compatible syntax, strict mode,
  no modules, no globals beyond the file itself. It reads copy only from
  `TRANSLATIONS`.
- **Presentation lives in `styles.css`**, organized top-to-bottom:
  tokens → light theme → base → header → hero → terminal → bento → footer →
  motion control → responsive breakpoints.
- Use the existing design-token system (`--gold`, `--crimson`, `--blue`,
  `--text`, `--glow-*`, etc.). Add new colors as tokens, not inline values.
- Every animation must be disabled under **both** `[data-motion="reduced"]`
  and `prefers-reduced-motion: reduce` (including the hero entrance and the
  scroll-progress bar).
- Energy-state theming uses the `data-energy` attribute on `<html>` with the
  `--energy-accent` / `--energy-ambient` custom properties; do not recolor text
  or body copy with it.
- All SVG illustration elements must have explicit `fill` and/or `stroke` values
  (via scoped classes like `.art-*`, `.ia-*`, `.skill-mark`); never rely on the
  default black SVG fill.
- New sections must: use a semantic `<section>` with `aria-labelledby`, sit
  inside the Bento grid with a `span-N` class, add a nav link, and add
  translation keys in all three languages.

## Commands and workflow

- Syntax check before delivering:
  `node --check script.js && node --check translations.js`
- Translation coverage check: every `data-i18n*` key in `index.html` and every
  command key in `script.js` must exist in all three dictionaries. If a key is
  missing in any language, fix it before finishing.
- Local preview: `npm install` then `npm run dev` (development only — the
  deployable artifact is the plain source files).
- Never commit or upload `node_modules/` or `dist/`.

## Privacy rules

- **Published contact details (owner-approved):** the Contact section shows the
  owner's email address (`zhakyp.amir.11.04@gmail.com`) and GitHub profile
  (https://github.com/OVERLORDEX). Do not add further personal information
  (phone, home location, other social media) unless the owner explicitly
  supplies it.
- The site must collect **no data**: no cookies, no analytics, no tracking,
  no external requests. Preferences stay in the visitor's `localStorage`.
- The terminal must remain a purely local simulation — never send input
  anywhere.

## Content restrictions

- **Do not fabricate information.** Never invent achievements, certificates,
  projects, skills, work experience, dates or personal data beyond what the
  owner provided. The allowed facts are only:
  - Name: Amir Zhakyp; Major: Information Systems; pursuing a Bachelor's
    degree at KBTU.
  - Completed subjects: Algorithms and Data Structures; IT Infrastructure and
    Computer Networks; Object-Oriented Programming and Design; Web
    Development; Programming Principles I & II; Information Theory.
  - Skills: C++, Python, PostgreSQL, SQL.
  - Projects: Pygame Snake Game; Pygame Car Game; Python/PostgreSQL
    PhoneBook; Database Design; C++ Algorithms.
  - Achievement: White Hacker certificate on Stepik.
  - Hobbies: piano, video games, manhwa, anime. Activity: traveling.
  - Future plan: to create his own era of coding and programming.
- **Do not use copyrighted anime/franchise assets** — no characters, official
  artwork, logos or protected symbols. Original CSS/SVG geometry only.

## Acceptance criteria

A change is complete when **all** of the following hold:

1. `node --check` passes for both JS files; no console errors in the browser.
2. All translation keys resolve in EN, RU and KZ; switching languages updates
   every visible string, ARIA labels, placeholders and `<html lang>`.
3. Theme toggle, motion toggle and language choice persist across reload.
4. All terminal commands (English + localized aliases) work; unknown commands
   return the localized error; `clear` empties the output.
5. Site is responsive from ~360 px to desktop; the mobile menu opens, closes
   via link click and via `Escape`.
6. Keyboard-only pass: skip link works, focus is always visible, focus order
   is logical.
7. Reduced-motion (toggle and OS setting) stops all animations, including the
   eye ring rotation, halo pulse, hero entrance and scroll reveals.
8. Dark and light themes both meet WCAG AA contrast, and all project/skill/hobby
   illustrations are visible in both.
9. Project filtering returns the expected counts (All: 7, Web: 1, Java: 1,
   Games: 2, Database: 2, Algorithms: 1) with a localized empty state.
10. No fabricated content, no private data, no secrets, no new runtime
    dependencies; still deployable by copying the flat files to InfinityFree.
