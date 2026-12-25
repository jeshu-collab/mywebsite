import { test } from "node:test";
import assert from "node:assert/strict";
import { validCalendar, loadCalendar } from "../src/activity.js";
import { snapshotDays } from "../src/data/snapshot.js";
import { projects, categories } from "../src/data/projects.js";

test("the bundled GitHub history is valid without browser storage", () => {
  assert.ok(validCalendar(snapshotDays));
  assert.deepEqual(loadCalendar(), snapshotDays);
});

test("incomplete or older responses cannot replace a good calendar", () => {
  assert.equal(validCalendar(null), false);
  assert.equal(validCalendar([]), false);
  assert.equal(validCalendar(snapshotDays.slice(0, -1)), false);
  for (const patch of [{ count: -1 }, { count: 0.3 }, { level: 5 }, { date: snapshotDays[0].date }]) {
    const days = structuredClone(snapshotDays);
    Object.assign(days[1], patch);
    assert.equal(validCalendar(days), false);
  }
});

test("project identifiers are unique and filters reference known categories", () => {
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  for (const project of projects) {
    assert.match(project.id, /^[a-z][a-z0-9-]*$/);
    assert.ok(project.categories.length);
    for (const key of project.categories) assert.ok(Object.hasOwn(categories, key));
  }
});
