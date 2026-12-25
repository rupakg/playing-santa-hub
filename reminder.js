// "Gift N has been unwrapped" card: a small non-modal reminder, shown once per new gift per browser. License: MIT.
import { giftSVG, arrowSVG } from "./hub-art.js";

const SEEN_KEY = "ps-hub-reminded";

/** Newest opened gift with a live app, if this visitor has not been told about it; otherwise null. */
export function pickReminder(gifts, today, seen = 0, marks = new Set()) {
  const ready = gifts.filter((g) => g.release <= today && g.appUrl);
  const newest = ready[ready.length - 1];
  if (!newest || newest.n <= seen || marks.has(newest.n)) return null;
  const waiting = ready.filter((g) => g.n > seen && g.n !== newest.n && !marks.has(g.n)).length;
  return { gift: newest, waiting };
}

function readSeen() {
  try { return Number(localStorage.getItem(SEEN_KEY)) || 0; } catch { return 0; }
}
function writeSeen(n) {
  try { localStorage.setItem(SEEN_KEY, String(n)); } catch { /* storage unavailable: the card may show again */ }
}

/** Shows the card when there is news. In preview mode (?today=) nothing is read from or written to storage. */
export function showReminder({ gifts, today, marks, preview, delay = 700 }) {
  const pick = pickReminder(gifts, today, preview ? 0 : readSeen(), preview ? new Set() : marks);
  if (!pick) return;
  const { gift, waiting } = pick;

  const status = document.createElement("p");
  status.className = "visually-hidden";
  status.setAttribute("role", "status");

  const card = document.createElement("aside");
  card.className = "reminder";
  card.setAttribute("aria-label", "New gift");
  card.innerHTML = `<div class="reminder-core">
    <span class="reminder-icon" aria-hidden="true">${giftSVG({ size: 40 })}</span>
    <div class="reminder-copy">
      <p class="reminder-title"></p>
      <p class="reminder-sub"></p>
      <a class="btn btn--share reminder-open" target="_blank" rel="noopener"><span>Open it</span><span class="btn-icon" aria-hidden="true">${arrowSVG(14)}</span></a>
    </div>
    <button type="button" class="reminder-close" aria-label="Close reminder"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg></button>
  </div>`;
  const title = `Gift ${gift.n} has been unwrapped for you`;
  card.querySelector(".reminder-title").textContent = title;
  card.querySelector(".reminder-sub").textContent = waiting ? `${gift.name}, and ${waiting} more waiting` : gift.name;
  const open = card.querySelector(".reminder-open");
  open.href = gift.appUrl;

  const onKey = (e) => { if (e.key === "Escape") dismiss(); };
  function dismiss() {
    if (!preview) writeSeen(gift.n);
    const hadFocus = card.contains(document.activeElement);
    card.remove();
    status.remove();
    document.body.classList.remove("has-reminder");
    document.removeEventListener("keydown", onKey);
    if (hadFocus) document.getElementById("main").focus({ preventScroll: true });
  }
  card.querySelector(".reminder-close").addEventListener("click", dismiss);
  // Let the link open before the card leaves the page.
  open.addEventListener("click", () => setTimeout(dismiss, 0));

  const main = document.getElementById("main");
  main.before(status);
  setTimeout(() => {
    main.before(card);
    status.textContent = title;
    document.body.classList.add("has-reminder");
    document.addEventListener("keydown", onKey);
  }, delay);
}
