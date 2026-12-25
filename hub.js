// Hub: numbered gift boxes. Dates come only from series-config. Opened = release date <= today (local).
// Preview: add ?today=YYYY-MM-DD to the URL to test locked and opened states.
import config from "./series-config.js";
import { sparkleSVG, revealOnScroll } from "./tokens/graphics.js";
import { starSVG, arrowSVG, shareSVG, calendarSVG, giftSVG, openGiftSVG, snowfield } from "./hub-art.js";
import { showReminder } from "./reminder.js";

const STORE_KEY = "ps-hub-opened";

function localISO(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function todayISO() {
  const q = new URLSearchParams(location.search).get("today");
  return q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : localISO(new Date());
}
function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(new Date(y, m - 1, d));
}
function loadMarks() {
  try { return new Set(JSON.parse(localStorage.getItem(STORE_KEY) || "[]")); } catch { return new Set(); }
}
function saveMarks(set) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify([...set])); } catch { /* storage unavailable: the mark is optional */ }
}
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "text") node.textContent = v;
    else if (k === "class") node.className = v;
    else node.setAttribute(k, v);
  }
  node.append(...children);
  return node;
}
function svgHolder(cls, markup) {
  const span = el("span", { class: cls, "aria-hidden": "true" });
  span.innerHTML = markup;
  return span;
}
/** Text link with a small arrow, or a plain "coming soon" note while the URL is empty. */
function textLink(url, label, newTab = false) {
  if (!url) return el("span", { class: "link-pending", text: `${label} (link coming soon)` });
  const a = el("a", { class: "text-link", href: url });
  if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
  a.append(document.createTextNode(label), svgHolder("arrow", arrowSVG(12)));
  return a;
}
/** Pill button with a nested arrow circle, or a pending note. */
function pillButton(url, label, variant, newTab = false) {
  if (!url) return el("span", { class: "link-pending", text: `${label} (link coming soon)` });
  const a = el("a", { class: `btn btn--${variant}`, href: url });
  if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
  a.append(el("span", { text: label }), svgHolder("btn-icon", arrowSVG(14)));
  return a;
}

// Sign-off sits before the link so the link is the last thing in the message (best chance of a rich preview card).
const SHARE_TEXT = "I am playing Santa this year and giving out FREE gift apps. - With love, Rupak Ganguly\n\nCheck out my playful experiment:";

/** Share pill: native share sheet on phones and tablets, otherwise copies the message with the hub link. */
function shareButton() {
  const url = config.hubUrl || location.href.split("?")[0];
  const label = el("span", { text: "Share" });
  const btn = el("button", { class: "btn btn--ghost btn--share", type: "button" });
  const status = el("span", { class: "visually-hidden", role: "status", "aria-live": "polite" });
  btn.append(label, svgHolder("btn-icon", shareSVG(14)), status);
  let timer = 0;
  const flash = (text) => {
    label.textContent = text; status.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = "Share"; status.textContent = ""; }, 2200);
  };
  btn.addEventListener("click", async () => {
    // Phones: share sheet with two fields (`text` first, `url` last) so iMessage can show the preview card.
    // Desktop: macOS share sheets keep only the link and drop the text, so copy the full message to paste instead.
    const touch = matchMedia("(pointer: coarse)").matches;
    if (touch && navigator.share) {
      try { await navigator.share({ title: config.seriesName, text: SHARE_TEXT, url }); return; } catch (err) { if (err && err.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(`${SHARE_TEXT} ${url}`); flash("Message copied"); }
    catch { flash("Copy: " + url); }
  });
  return btn;
}

/** Link to the generated calendar file. No `download` attribute, so iPhones offer to add the events. */
function calendarButton() {
  const a = el("a", { class: "btn btn--outline", href: "gifts.ics", type: "text/calendar" });
  a.append(el("span", { text: "Remind me" }), svgHolder("btn-icon", calendarSVG(14)));
  return a;
}

const today = todayISO();
const marks = loadMarks();
const gifts = config.gifts;
const openGifts = gifts.filter((g) => g.release <= today);
const openCount = openGifts.length;
const latest = openGifts[openGifts.length - 1] || null;
const next = gifts.find((g) => g.release > today) || null;

document.title = config.seriesName;
document.getElementById("brand").textContent = config.seriesName;
document.getElementById("brand-mark").innerHTML = starSVG(14);
document.getElementById("eyebrow-star").innerHTML = starSVG(10);

const navCount = document.getElementById("nav-count");
navCount.textContent = `${openCount} of ${gifts.length} open`;
navCount.hidden = false;

const intro = document.getElementById("intro-link");
intro.replaceChildren(pillButton(config.introPostUrl, "Read the intro post", "intro", true), shareButton());
// Reminders are only useful while there are gifts still to open.
if (next) intro.append(calendarButton());

// Feature panel: a swipeable carousel of the opened gifts only. Starts on the latest. Before Gift 1 opens it shows one wrapped slide.
const feature = document.getElementById("feature");
const deck = openGifts.length ? openGifts : gifts.slice(0, 1);
const startIndex = deck.length - 1;
if (deck.length) {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const snow = el("div", { class: "snow", "aria-hidden": "true" });
  snow.append(snowfield(14));

  const slides = deck.map((g) => {
    const isOpen = g.release <= today;
    const isLatest = latest && g.n === latest.n;
    const body = el("div", { class: "feature-body" },
      el("p", { class: "feature-eyebrow", text: isLatest ? "Latest gift" : isOpen ? "Open now" : "Wrapped" }),
      el("p", { class: "feature-num", text: `Gift ${g.n}` }),
      el("h2", { class: "feature-name", text: isOpen ? g.name : "A wrapped surprise" }),
      isOpen
        ? el("div", { class: "feature-actions" }, pillButton(g.appUrl, "Open the app", "light", true), pillButton(g.postUrl, "Read the story", "ghost-light"))
        : el("p", { class: "feature-note", text: `Opens on ${formatDate(g.release)}` }),
    );
    return el("div", { class: "feature-slide", role: "group", "aria-roledescription": "slide", "aria-label": `Gift ${g.n} of ${gifts.length}`, "data-state": isOpen ? "open" : "locked" },
      svgHolder("feature-art", giftSVG({ size: 168 })), body);
  });
  const track = el("div", { class: "feature-track", tabindex: "0", role: "group", "aria-label": "Opened gifts, swipe or use the arrows" }, ...slides);

  const counter = el("span", { class: "feature-count", "aria-live": "polite" });
  const prev = el("button", { class: "feature-nav", type: "button", "aria-label": "Previous gift" });
  const nextBtn = el("button", { class: "feature-nav", type: "button", "aria-label": "Next gift" });
  prev.append(svgHolder("nav-arrow nav-arrow--prev", arrowSVG(16)));
  nextBtn.append(svgHolder("nav-arrow", arrowSVG(16)));
  const controls = el("div", { class: "feature-controls" }, prev, counter, nextBtn);

  const progress = el("div", { class: "progress", role: "img", "aria-label": `${openCount} of ${gifts.length} gifts open` },
    el("span", { class: "progress-track" }, el("span", { class: "progress-fill", style: `--p:${openCount / gifts.length}` })),
    el("span", { class: "progress-label", text: `${openCount} of ${gifts.length} open` }),
  );

  let current = startIndex;
  function sync(i) {
    current = i;
    counter.textContent = `Gift ${deck[i].n} of ${gifts.length}`;
    prev.disabled = i === 0;
    nextBtn.disabled = i === deck.length - 1;
    slides.forEach((sl, k) => { sl.inert = k !== i; });
  }
  function goTo(i) {
    const idx = Math.min(deck.length - 1, Math.max(0, i));
    track.scrollTo({ left: idx * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    sync(idx);
  }
  let raf = 0;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const idx = Math.round(track.scrollLeft / (track.clientWidth || 1));
      if (idx !== current) sync(idx);
    });
  }, { passive: true });
  prev.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
  });
  window.addEventListener("resize", () => { track.scrollLeft = current * track.clientWidth; });

  feature.replaceChildren(el("div", { class: "feature-card" }, snow, track, el("div", { class: "feature-foot" }, controls, progress)));
  sync(startIndex);
  track.scrollLeft = startIndex * track.clientWidth;
}

const grid = document.getElementById("gift-grid");
gifts.forEach((g, i) => {
  const opened = g.release <= today;
  const shell = el("li", { class: `gift-shell fx-reveal gift-shell--${i % 2 === 0 ? "red" : "green"}`, "data-state": opened ? "open" : "locked", style: `--i:${i % 4}` });
  const card = el("article", { class: "gift-card" });
  const head = el("div", { class: "gift-head" },
    el("p", { class: "gift-num" },
      opened ? svgHolder("gift-spark", sparkleSVG({ size: 20, index: i })) : document.createTextNode(""),
      el("span", { class: "num", text: String(g.n).padStart(2, "0") }),
    ),
    svgHolder(opened ? "gift-art gift-art--open" : "gift-art", opened ? openGiftSVG({ size: 56 }) : giftSVG({ size: 30, ribbon: "currentColor" })),
  );
  card.append(head);
  if (opened) {
    card.append(
      el("h3", { text: g.name }),
      el("div", { class: "links" }, textLink(g.appUrl, "Open app", true), textLink(g.postUrl, "Build story")),
    );
    const input = el("input", { type: "checkbox", id: `mark-${g.n}` });
    input.checked = marks.has(g.n);
    shell.classList.toggle("is-marked", input.checked);
    input.addEventListener("change", () => {
      input.checked ? marks.add(g.n) : marks.delete(g.n);
      shell.classList.toggle("is-marked", input.checked);
      saveMarks(marks);
    });
    card.append(el("label", { class: "mark", for: `mark-${g.n}` }, input, document.createTextNode("I opened this")));
  } else {
    card.append(
      el("h3", { class: "locked-title", text: "A wrapped surprise" }),
      el("p", { class: "opens-on", text: `Gift ${g.n} opens on ${formatDate(g.release)}` }),
    );
  }
  shell.append(card);
  grid.append(shell);
});
revealOnScroll(grid);

const preview = new URLSearchParams(location.search).has("today");
showReminder({ gifts, today, marks, preview });

if (preview) {
  const note = document.getElementById("today-note");
  note.textContent = `Preview mode: showing the calendar as of ${today}.`;
  note.hidden = false;
}

// "Made with <heart> by <author>" plus a Follow row, rendered from config.author. Same markup as shell.js.
function authorCredit() {
  const a = config.author;
  const made = el("p", { class: "footer-credit" },
    "Made with ",
    el("span", { role: "img", "aria-label": "love", text: "\u2764\uFE0F" }),
    " by ",
    el("a", { href: a.url, target: "_blank", rel: "noopener", text: a.name }));
  const follow = el("div", { class: "footer-links footer-follow" }, el("span", { text: "Follow:" }));
  a.follow.forEach((f, i) => {
    if (i > 0) follow.append(el("span", { "aria-hidden": "true", text: "|" }));
    follow.append(el("a", { href: f.url, target: "_blank", rel: "noopener", text: f.label }));
  });
  return [made, follow];
}

const footer = document.getElementById("site-footer");
footer.replaceChildren(el("div", { class: "container" },
  el("p", { text: config.disclaimer }),
  el("div", { class: "footer-links" }, el("a", { href: config.licenseUrl, target: "_blank", rel: "noopener", text: "MIT License" })),
  ...authorCredit()
));
