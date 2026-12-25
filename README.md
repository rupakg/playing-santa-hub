# Playing Santa: Gifts Unwrapped (Hub)

![Playing Santa: Gifts Unwrapped preview](og/og.png)

Part of the Playing Santa: Gifts Unwrapped series.

Try it: [Gifting Apps Hub](https://playing-santa-hub.vercel.app/)

Calendar page for the series: 16 numbered boxes. Locked boxes show "Gift N opens on <date>", opened boxes link to the app and post, with an optional local "I opened this" mark (localStorage only). Plain HTML, no build step. MIT licensed.

- All dates, names, accents and URLs come from `series-config.json` (edit `templates/series-config.json`, then run `python execution/scripts/holiday_sync_templates.py`). Empty `appUrl`, `postUrl` and `introPostUrl` render as "link coming soon".
- Preview any day: add `?today=2026-12-20` to the URL.
- OG image: `og/og.png` (1200 x 630); the OG tags in `index.html` point at https://playing-santa-hub.vercel.app/.

## How to use

1. Open the [Gifting Apps Hub](https://playing-santa-hub.vercel.app/). You will see 16 numbered boxes, one for each gift.
2. A locked box shows "Gift N opens on" its date. An opened box links to the app and to its build-story post.
3. Pick a box to open the gift, try it, then pass it on to someone who would use it.
4. Optional: tick **I opened this** on a box to keep track of what you have tried. This is saved in your browser only.
5. Come back each day for the next box, through Jan 2. A small card tells you when a new gift has been unwrapped.
6. Optional: choose **Remind me** to get a 10:30 reminder, in your own time zone, for each gift.

## Reminders

**New gift card** (`reminder.js`)

- A small card in the bottom corner (full width on phones) with a gift icon, "Gift N has been unwrapped for you", the app name and an **Open it** button.
- It announces the newest opened gift that has an `appUrl`. Older gifts not yet announced are counted as "and 2 more waiting". A gift marked **I opened this** is left out.
- Closing it (the close button, Escape or **Open it**) keeps it closed until a newer gift opens. This is remembered in `localStorage`, so another browser or a private window shows it again.
- With `?today=YYYY-MM-DD`, the card ignores and does not change what is stored, so any day can be previewed.

**Remind me** (`gifts.ics`)

- One reminder per gift at 10:30 local time on its release date. The entries give the gift number and link to the hub, without app names.
- The button is hidden once the last gift has opened.
- `gifts.ics` is generated from `series-config.json`. After a date or hub URL change, run `npm run calendar` and commit the file. `npm run build` fails if it is out of date.
- The reminders are added once by the visitor. There is no server and no push notification.

## Stack

Plain HTML, CSS and ES modules. No dependencies, no build step, no backend, no third-party scripts, no API keys. The optional "I opened this" mark and the last announced gift are remembered in `localStorage` only.

## Run it

```
python3 -m http.server 9000   # then open http://localhost:9000 (ES modules need http, not file://)
npm run lint
npm test                      # reminder rules
npm run calendar              # regenerate gifts.ics
npm run build                 # repo check (LICENSE, README, disclaimer, no third-party scripts, key scan) and gifts.ics is current
```

Local port: 9000 (hub), 9001 for gift 1, 9002 for gift 2, and so on (9000 + gift number).

## License

MIT, see `LICENSE`. Hosting: Vercel (`*.vercel.app`).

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
