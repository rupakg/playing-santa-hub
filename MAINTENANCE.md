# Maintenance

Stub created in Phase 0; fill in during Phase 3 (Jan 2 - Jan 9). One row per stale-prone item. Reminder: put a calendar entry for **1 Dec 2027** to run this review before the next holiday season.

| Item | Where it lives | Source URL | Review date | Owner action |
| --- | --- | --- | --- | --- |
| Holiday dates file | Advent Calendar and Gift Draw date data (`data/*.json`, "Data as of") | TBD by author (cite an official calendar source per holiday) | Dec 2027 | Refresh dates, bump "Data as of", redeploy |
| Wording in Safe to Share? | Gift 14 card text and policy line | TBD (no vendor-specific claims; cite none unless added) | Dec 2027 | Re-read labels (Generally fine / Check first / Avoid), second reader approves |
| Call Home Planner | Gift 7 time-zone logic, friendly-hours default and DST caveat | TBD | Dec 2027 | Re-check Intl time zone behavior in current browsers and the DST caveat wording |
| AI Adoption Roadmap 30-60-90 | Gift 16 questions and caveat | TBD | Dec 2027 | Re-read, keep "template to adapt, not a prescription" caveat |

## Routine

- Corrections arrive via the per-app GitHub issue template; add a dated "Updated" note to the post.
- Shared token or disclaimer changes roll out in batches of at most 10 projects per day (Vercel Hobby: 100 deployments per day account-wide).
- Gift URLs and the intro post URL are set once in `series-config.json` (templates folder), then synced with `execution/scripts/holiday_sync_templates.py`.
