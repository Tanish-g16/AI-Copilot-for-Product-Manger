import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { productService as s } from "../services/productService.js";
import { validateRoadmap, timeline, csv } from "../domain/roadmap.js";
const m = new Map();
globalThis.localStorage = {
  getItem: (k) => m.get(k) || null,
  setItem: (k, v) => m.set(k, v),
};
beforeEach(() => m.clear());
test("roadmap integrates features, validates dates, blocks duplicates and links milestones", async () => {
  const f = (await s.list("a", "features"))[0];
  const milestone = await s.save("a", "milestones", {
    title: "Launch",
    date: "2026-12-31",
  });
  const item = {
    featureId: f.id,
    title: f.title,
    start: "2026-11-01",
    end: "2026-12-01",
    status: "Planned",
    milestoneId: milestone.id,
  };
  assert.throws(() => validateRoadmap({ ...item, end: "2026-10-01" }));
  const saved = await s.save("a", "roadmap", item);
  await assert.rejects(s.save("a", "roadmap", item));
  await assert.rejects(s.remove("a", "milestones", milestone.id));
  await s.save("a", "roadmap", { ...saved, status: "Released" });
  const report = await s.generate("a", "reports", { title: "Launch" });
  assert.equal(report.counts.released, 1);
  assert.equal((await s.generate("b", "reports", {})).counts.released, 0);
  await s.remove("a", "roadmap", saved.id);
  await s.remove("a", "milestones", milestone.id);
});
test("recommendations exclude scheduled items and reports persist snapshots", async () => {
  const f = (await s.list("a", "features"))[0];
  await s.save("a", "roadmap", {
    featureId: f.id,
    title: f.title,
    start: "2026-11-01",
    end: "2026-11-01",
    status: "Planned",
  });
  assert.ok(
    !(await s.generate("a", "roadmap", {})).items.some(
      (i) => i.featureId === f.id,
    ),
  );
  const r = await s.save("a", "reports", await s.generate("a", "reports", {}));
  assert.equal((await s.list("a", "reports"))[0].body, r.body);
  assert.equal(
    timeline([{ start: "2026-11-01", end: "2026-11-01" }]).bars[0].left,
    0,
  );
});
test("CSV export quotes data and neutralizes spreadsheet formulas", () => {
  assert.equal(
    csv([["=SUM(A1)", 'a"b', "one,two"]]),
    '"\'=SUM(A1)","a""b","one,two"',
  );
});
