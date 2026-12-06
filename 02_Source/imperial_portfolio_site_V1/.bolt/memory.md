# Project memory

## Product intent & audience

- TSIS #01 university assignment: static multilingual personal portfolio, "Beyond the Code — My Digital Journey", for Amir Zhakyp (Information Systems, pursuing Bachelor's at KBTU).
- Audience: instructor, peers, recruiters; deployed as flat static files to InfinityFree; repo on GitHub.
- Hard constraints: HTML/CSS/vanilla JS only; no frameworks, backend, database, auth, secrets, or build step; relative paths only; no fabricated achievements/personal data.

## Brand personality & voice

- Dramatic, elegant, "royal" first-person tone; motto: creating "my own era of coding and programming".
- Terminal voice: concise, technical, playful "unknown command" fallback.

## Visual design & UX direction

- Original "Imperial Anime Terminal" aesthetic — inspired (not copied) by Code Geass royalty; only original CSS/SVG artwork, no franchise assets.
- Palette tokens: imperial black (~#0a0a0f), royal gold (~#d4af37), crimson eye motif (~#8b0021), electric blue glow (~#00d4ff).
- Bento Grid layout, gold-framed tiles with hover lift, ambient crimson/blue glows, blue terminal card.
- Post-refinement details: section headings have soft gold glow + crimson diamond end mark; gold corner frames gained glowing studs ("imperial seal" feel); Bento tiles have gold accent stroke top-left.
- Crimson eye upgraded into an emblem: pulsing crimson halo, slowly rotating inner iris ring (clockwork sigil feel), dashed outer orbit ring, glowing gold outline.
- Terminal has faint CRT scanline texture; terminal text z-indexed above the overlay.
- Light mode = "royal parchment" interpretation (ivory bg, deep gold, dark crimson), not an inversion; new glows intended to stay tasteful in light mode.
- Interactions: animated rings, section fade-in on scroll, scroll-spy nav highlight, mobile hamburger menu (closes via Escape), terminal with arrow-key history.
- Accessibility: skip link, visible focus, ARIA landmarks, sensible heading hierarchy, alt text, WCAG AA contrast both themes, `prefers-reduced-motion` plus manual reduced-motion toggle; eye ring rotation/halo pulse must stop under reduced motion.

## Decisions, constraints & rationale

- Flat structure — `index.html`, `styles.css`, `script.js`, `translations.js`, `assets/` (favicon), `README.md`, `AGENTS.md`, `LICENSES.md`. Single `styles.css` and `script.js` per assignment format.
- Single-page shell with 12 sections: hero, About, Education, Subjects, Skills, Projects, Achievements, Hobbies, Activities, Future Plans, Contact, Privacy.
- All copy via `data-i18n` keys; 99 page keys + 6 terminal command keys; EN/RU/KZ dictionaries in one `translations.js`; `<html lang>` swapped on switch; theme/lang/motion persisted in localStorage with pre-paint inline read to avoid flash.
- Terminal supports localized command aliases: RU (`помощь`, `обо-мне`, `навыки`, `проекты`, `образование`, `девиз`, `очистить`) and KZ (`көмек`, `туралы`, `дағдылар`, `жобалар`, `білім`, `ұран`, `тазалау`) plus English; help output lists localized names; unknown commands return localized error; clean command-table structure in `script.js`.
- Cleanup pass removed: off-site social-preview meta tags, one dead empty keyframes block, unused `cmd.clear` translation key. No dependencies added/removed; remains static and InfinityFree-compatible.
- Privacy statement + safe contact placeholder only (no private data exposed).
- Verified: JS syntax checks pass; all translation keys resolve in all three languages; build clean.
- Preview fix (earlier): Bolt preview needed a minimal static-server config (preview only); InfinityFree upload flow unchanged.
- InfinityFree quirks: injected JS snippet, no HTTPS on free subdomains → no service-worker/HTTP2 dependencies. README covers deployment.

## Open questions & assumptions

- Manual checks pending user verification: localized terminal commands (e.g. `помощь`, `көмек`), reduced-motion stops new ring animations, light-mode legibility of new glows/diamond marks, keyboard pass (skip link, focus rings, Escape-closed mobile menu), theme/lang persistence on reload.
- RU/KZ translations authored but not yet reviewed in user's own voice — may need tuning.
- Contact details still placeholder; user to supply safe contact info.
- Whether the refined visual density (glows, studs, diamond marks) is to the user's taste — awaiting feedback.