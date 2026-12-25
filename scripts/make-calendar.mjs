// Writes gifts.ics (one 10:30 local-time reminder per gift) from series-config.json.
// `node scripts/make-calendar.mjs` writes it; `--check` fails if the committed file is out of date. No dependencies. MIT.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const config = JSON.parse(readFileSync("series-config.json", "utf8"));
const host = new URL(config.hubUrl).host;

/** RFC 5545: lines of at most 75 octets, continuation lines start with a space. All text here is ASCII. */
const fold = (line) => line.match(/.{1,74}/g).join("\r\n ");

const events = config.gifts.flatMap((g) => {
  const day = g.release.replaceAll("-", "");
  const title = `Playing Santa: Gift ${g.n} has been unwrapped`;
  return [
    "BEGIN:VEVENT",
    `UID:gift-${String(g.n).padStart(2, "0")}@${host}`,
    "DTSTAMP:20261201T000000Z",
    `DTSTART:${day}T103000`, // no time zone: 10:30 wherever the reader is
    "DURATION:PT15M",
    `SUMMARY:${title}`,
    `DESCRIPTION:Open it at ${config.hubUrl}`,
    `URL:${config.hubUrl}`,
    "TRANSP:TRANSPARENT",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${title}`,
    "TRIGGER:PT0S",
    "END:VALARM",
    "END:VEVENT",
  ];
});
const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//playing-santa-hub//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Playing Santa gifts", ...events, "END:VCALENDAR"]
  .map(fold).join("\r\n") + "\r\n";

if (process.argv.includes("--check")) {
  if (!existsSync("gifts.ics") || readFileSync("gifts.ics", "utf8") !== ics) {
    console.error("gifts.ics is out of date: run `npm run calendar`.");
    process.exit(1);
  }
  console.log("Calendar file is up to date.");
} else {
  writeFileSync("gifts.ics", ics);
  console.log(`Wrote gifts.ics (${config.gifts.length} reminders).`);
}
