# Hub

Calendar page for the series: 16 numbered boxes. Locked boxes show "Gift N opens on <date>", opened boxes link to the app and post, with an optional local "I opened this" mark (localStorage only). Plain HTML, no build step. MIT licensed.

- All dates, names, accents and URLs come from `series-config.json` (edit `templates/series-config.json`, then run `python execution/scripts/holiday_sync_templates.py`). Empty `appUrl`, `postUrl` and `introPostUrl` render as "link coming soon".
- Preview any day: add `?today=2026-12-20` to the URL.
- Run locally: `python3 -m http.server`, then open the printed address.
- Checks: `npm run lint`, `npm run build`.
- Maintenance: see `MAINTENANCE.md`.
- OG image slot: `og/og.png` (1200 x 630); replace the `REPLACE_ME` host in `index.html`.

License: MIT, see `LICENSE`.

## Responsive checklist

- [ ] Viewport meta (`width=device-width, initial-scale=1, viewport-fit=cover`) or Next.js `viewport` export present (enforced by `check-repo.mjs`).
- [ ] No horizontal scroll at 320 px wide; test 320, 375, 414, 768.
- [ ] Mobile-first CSS; breakpoints 360, 600, 900 px; fluid type and spacing from tokens.
- [ ] Tap targets at least 44x44 px (`--tap`); spacing between adjacent targets.
- [ ] Inputs at 16 px font-size minimum (no iOS zoom).
- [ ] `100dvh`, never `100vh`; safe-area insets respected (`--safe-*`).
- [ ] Canvas sized with `fitCanvas()` (devicePixelRatio); SVG uses viewBox and `width: 100%`.
- [ ] Every hover effect has a touch equivalent (`:active` or `:focus-visible`); use `@media (hover: hover)`.
- [ ] Print output unchanged.
- [ ] Checked on a real phone before release (not done by the foundation build).

## Design (2026-12-18)

Editorial Luxury look built with the taste-* skills: warm paper and evergreen palette, system serif display type, floating nav pill, double-bezel bento calendar, a "latest gift" panel. Holiday touches are kept light: a few drifting snow dots (hero panel only), a gift box on locked days, a star mark, a gold ribbon, and a faint paper grain. Hub-only styling lives in `styles.css` and `hub-art.js`; shared tokens are untouched. All motion is transform and opacity inside `prefers-reduced-motion: no-preference`.
