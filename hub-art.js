// Hub-only decorative art. Original inline SVG and CSS dots, no external assets, no third-party code.
// All motion lives in styles.css inside prefers-reduced-motion: no-preference. License: MIT.

const GOLD = "#C9A24B";

/** Four-point star used as the brand mark and eyebrow accent. Decorative. */
export function starSVG(size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1.5 14.4 9.6 22.5 12 14.4 14.4 12 22.5 9.6 14.4 1.5 12 9.6 9.6Z" fill="currentColor"/></svg>`;
}

/** Thin diagonal arrow for link and button affordances. Decorative. */
export function arrowSVG(size = 14) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/** Share glyph: box with an upward arrow. Decorative. */
export function shareSVG(size = 14) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M8 10V2.5M5.25 5 8 2.25 10.75 5M4 7.5H3.5v6h9v-6H12" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/** Calendar glyph. Decorative. */
export function calendarSVG(size = 14) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M3 3.5h10v10H3zM3 6.5h10M5.5 2v3M10.5 2v3M8 8.25v3.5M6.25 10h3.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/** Wrapped gift. Box and lid use currentColor; ribbon is gold. Decorative. */
export function giftSVG({ size = 64, ribbon = GOLD } = {}) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
<rect x="9" y="26" width="46" height="31" rx="3" fill="currentColor" opacity="0.92"/>
<rect x="6" y="19" width="52" height="11" rx="3" fill="currentColor"/>
<rect x="29" y="19" width="6" height="38" fill="${ribbon}"/>
<path d="M32 19C24 19 17 15 18 10c1-4 7-4 11 0l3 5 3-5c4-4 10-4 11 0 1 5-6 9-14 9Z" stroke="${ribbon}" stroke-width="2.25" stroke-linejoin="round"/>
</svg>`;
}

/** Drifting snow: small dots with deterministic positions so the layout never shifts between loads. */
export function snowfield(count = 14) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("i");
    const x = (i * 37 + 11) % 100;
    const size = 3 + ((i * 5) % 4);
    dot.style.cssText = [
      `--x:${x}%`,
      `--y:${(i * 23 + 9) % 80}%`,
      `--s:${size}px`,
      `--o:${(0.35 + ((i * 7) % 5) / 10).toFixed(2)}`,
      `--dur:${9 + ((i * 3) % 7)}s`,
      `--delay:${-((i * 2.3) % 11).toFixed(1)}s`,
      `--drift:${(i % 2 ? 1 : -1) * (14 + ((i * 5) % 22))}px`,
    ].join(";");
    frag.append(dot);
  }
  return frag;
}

/** An opened gift box: lid tilted off, ribbon bow, sparkles rising. Body and lid use currentColor. */
export function openGiftSVG({ size = 56, ribbon = GOLD } = {}) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
<rect x="10" y="32" width="44" height="26" rx="3" fill="currentColor" opacity="0.92"/>
<rect x="29" y="32" width="6" height="26" fill="${ribbon}"/>
<rect x="8" y="28" width="48" height="7" rx="2" fill="currentColor"/>
<g transform="rotate(-18 46 16)"><rect x="34" y="12" width="26" height="8" rx="2.5" fill="currentColor"/><rect x="45" y="12" width="4" height="8" fill="${ribbon}"/></g>
<path d="M32 6v10M27 11h10M18 14v6M15 17h6M48 30v0" stroke="${ribbon}" stroke-width="2.25" stroke-linecap="round"/>
<path d="M22 7l1.2 3 3 1.2-3 1.2L22 15.4l-1.2-3-3-1.2 3-1.2Z" fill="${ribbon}"/>
</svg>`;
}
