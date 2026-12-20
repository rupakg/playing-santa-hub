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
