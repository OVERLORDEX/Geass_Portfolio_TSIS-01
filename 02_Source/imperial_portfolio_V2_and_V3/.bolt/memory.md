# Project memory

## Product intent & audience

- TSIS #01 university assignment: static multilingual personal portfolio, "Beyond the Code — My Digital Journey", for Amir Zhakyp (Information Systems, Bachelor's at KBTU).
- Audience: instructor, peers, recruiters; deployed as flat static files to InfinityFree; repo on GitHub.
- Hard constraints: HTML/CSS/vanilla JS only; no frameworks, backend, database, auth, secrets, or build step; relative paths only; no fabricated achievements/personal data.

## Brand personality & voice

- Dramatic, elegant, "royal" first-person tone; motto: creating "my own era of coding and programming".
- Terminal voice: concise, technical, playful "unknown command" fallback.

## Visual design & UX direction

- Original "Imperial Anime Terminal" aesthetic — inspired (not copied) by Code Geass royalty; only original CSS/SVG artwork, no franchise assets.
- Palette tokens: imperial black (~#0a0a0f), royal gold (~#d4af37), crimson eye motif (~#8b0021, outer iris edge now #E0506E — deliberately not hot pink/neon), electric blue glow (~#00d4ff/#38bdf8).
- Bento Grid layout, gold-framed tiles with hover lift, ambient crimson/blue glows, blue terminal card.
- Section headings: soft gold glow + crimson diamond end mark; gold corner frames with glowing studs; Bento tiles have gold accent stroke top-left.
- Hero Imperial Eye v2: wide almond shape, detailed red iris with radial gradient, 12-point crimson emblem, 12 thin radial gold tick lines between iris rings (depth), gold concentric rings, dotted gold outer orbit with diamond compass points, blue dashed inner orbit, crown ornament above. Almond contour + eyelids + crown stationary; only orbits rotate (outer gold CW 28s, inner blue CCW 19s); iris breathing crimson glow; pupil follows pointer within ±7px; hover blue energy halo; static under reduced motion (OS setting + manual toggle).
- Eye SVG geometry rules (established after centering fix): one stationary parent group holds the positioning translate; rotation lives in nested child groups; children use `transform-box: fill-box` + `transform-origin: center` so each rotates around its own center with no translation — never overwrite positioning transforms with CSS animation transforms; gold orbit surrounds whole eye, blue orbit concentric.
- Terminal has faint CRT scanline texture; terminal text z-indexed above the overlay.
- Light mode = "royal parchment" (ivory bg, deep gold, dark crimson); eye interior darkened in light theme.
- Interactions: animated rings, section fade-in on scroll, scroll-spy nav highlight, mobile hamburger menu (closes via Escape), terminal with arrow-key history.
- Accessibility: skip link, visible focus, ARIA landmarks, heading hierarchy, alt text, WCAG AA contrast both themes, `prefers-reduced-motion` + manual toggle; pointer-follow disabled under reduced motion.

## Decisions, constraints & rationale

- Flat structure — `index.html`, `styles.css`, `script.js`, `translations.js`, `assets/` (favicon), `README.md`, `AGENTS.md`, `LICENSES.md`. Single `styles.css` and `script.js` per assignment format.
- Single-page shell with 12 sections: hero, About, Education, Subjects, Skills, Projects, Achievements, Hobbies, Activities, Future Plans, Contact, Privacy.
- All copy via `data-i18n` keys; EN/RU/KZ dictionaries in one `translations.js`; `<html lang>` swapped on switch; theme/lang/motion persisted in localStorage with pre-paint inline read to avoid flash.
- Terminal supports localized command aliases (RU/KZ/EN); localized help and unknown-command errors; clean command-table structure in `script.js`.
- Eye centering bug fixed with three targeted edits (index.html sigil SVG + eye CSS + pupil pointer JS only) — root cause: rotating groups inside a translated parent had `transform-origin` in viewBox coords, pivoting around the wrong point and swinging the gold orbit down behind the terminal. No other files touched.
- Earlier cleanup removed dead meta tags/keyframes/unused keys; still static and InfinityFree-compatible.
- Privacy statement + safe contact placeholder only (no private data exposed).
- Verified: JS syntax checks pass; all translation keys resolve; build clean.
- InfinityFree quirks: injected JS snippet, no HTTPS on free subdomains → no service-worker/HTTP2 dependencies. README covers deployment.

## Open questions & assumptions

- Fixed eye pending user verification: gold orbit encircles the eye without drifting, blue orbit concentric, gold tick lines + toned-down iris (#E0506E) read as depth without neon, pupil-follow subtle, reduced-motion fully static.
- Earlier pending checks: localized terminal commands (`помощь`, `көмек`), keyboard pass (skip link, focus rings, Escape-closed mobile menu), theme/lang persistence on reload.
- RU/KZ translations authored but not yet reviewed in user's own voice — may need tuning.
- Contact details still placeholder; user to supply safe contact info.
- Whether refined visual density (glows, studs, diamond marks, eye) matches user taste — awaiting feedback.