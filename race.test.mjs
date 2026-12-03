// Run with: node race.test.mjs
import assert from "node:assert/strict";
import { questions, readSettings, bestPerName, cleanName, cleanClass, today } from "./race.js";

const a = questions("5B|2026-12-03|1|2-12", 2, 12), b = questions("5B|2026-12-03|1|2-12", 2, 12);
assert.deepEqual(a, b, "same class + day gives the same list");
assert.notDeepEqual(a, questions("5B|2026-12-04|1|2-12", 2, 12), "a new day gives a new list");
assert.notDeepEqual(a, questions("5B|2026-12-03|2|2-12", 2, 12), "reshuffle gives a new list");
assert.ok(a.every(q => q.a >= 2 && q.a <= 12 && q.b >= 2 && q.b <= 12 && q.ans === q.a * q.b), "factors in range");
assert.ok(a.every((q, i) => !i || q.a !== a[i - 1].a || q.b !== a[i - 1].b), "no repeat in a row");
assert.equal(questions("x", 7, 7, 5).length, 5, "single table works");

assert.deepEqual(readSettings("?class=5b!&t=9999&min=15&max=3&round=0"), { cls: "5B", secs: 600, min: 15, max: 15, round: 1, board: false });
assert.deepEqual(readSettings(""), { cls: "", secs: 60, min: 2, max: 12, round: 1, board: false });
assert.equal(readSettings("?class=A&board").board, true);

assert.equal(cleanName("  <b>Sam</b>\n  J  "), "bSam/b J");
assert.equal(cleanClass("room 12"), "ROOM12");
assert.equal(today(new Date(2026, 0, 5)), "2026-01-05");

const rows = [{ name: "Sam", correct: 30 }, { name: "ava", correct: 28 }, { name: "sam ", correct: 20 }, { name: "Ava", correct: 10 }];
assert.deepEqual(bestPerName(rows).map(r => r.correct), [30, 28]);
console.log("all race tests pass");
