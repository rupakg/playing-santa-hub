import { test } from "node:test";
import assert from "node:assert/strict";
import { pickReminder } from "../reminder.js";

const gifts = [1, 2, 3, 4].map((n) => ({ n, release: `2026-12-${17 + n}`, appUrl: n === 3 ? "" : `https://example.test/${n}` }));

test("nothing before the first release", () => assert.equal(pickReminder(gifts, "2026-12-17"), null));
test("announces the newest gift and counts the rest", () => {
  const r = pickReminder(gifts, "2026-12-21");
  assert.deepEqual([r.gift.n, r.waiting], [4, 2]);
});
test("never announces a gift without an app link", () => assert.equal(pickReminder(gifts, "2026-12-20").gift.n, 2));
test("stays closed until a newer gift", () => {
  assert.equal(pickReminder(gifts, "2026-12-19", 2), null);
  assert.equal(pickReminder(gifts, "2026-12-21", 2).waiting, 0);
});
test("skips gifts already marked as opened", () => {
  assert.equal(pickReminder(gifts, "2026-12-21", 0, new Set([4])), null);
  assert.equal(pickReminder(gifts, "2026-12-21", 0, new Set([1])).waiting, 1);
});
