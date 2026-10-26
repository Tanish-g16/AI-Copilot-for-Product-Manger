import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { productService as s } from "../services/productService.js";
const m = new Map();
globalThis.localStorage = {
  getItem: (k) => m.get(k) || null,
  setItem: (k, v) => m.set(k, v),
};
beforeEach(() => m.clear());
test("PRD generation has 17 sections, edits persist, linked stories protect deletion", async () => {
  const f = (await s.list("a", "features"))[0];
  const generated = await s.generate("a", "prds", {
    featureId: f.id,
    goal: "Reduce friction",
  });
  assert.equal(generated.sections.length, 17);
  assert.equal(generated.simulated, true);
  const p = await s.save("a", "prds", generated);
  await s.save("a", "prds", { ...p, title: "Edited" });
  assert.equal((await s.list("a", "prds"))[0].title, "Edited");
  const story = await s.generate("a", "stories", {
    featureId: f.id,
    prdId: p.id,
  });
  assert.match(story.body, /As a/);
  assert.equal(story.criteria.length, 3);
  await s.save("a", "stories", story);
  await assert.rejects(s.remove("a", "prds", p.id));
  assert.equal((await s.list("b", "prds")).length, 0);
});
test("generation rejects foreign feature and chat grounds selected context", async () => {
  const f = (await s.list("a", "features"))[0];
  await assert.rejects(s.generate("b", "prds", { featureId: f.id, goal: "x" }));
  const r = await s.generate("a", "copilot", {
    context: "features",
    prompt: "Priorities?",
  });
  assert.ok(r.simulated);
  assert.ok(r.sources.length);
  await assert.rejects(s.generate("a", "copilot", { context: "secrets" }));
  const c = await s.save("a", "conversations", {
    title: "Test",
    messages: [r],
    context: "features",
  });
  assert.equal(
    (await s.list("a", "conversations"))[0].messages[0].content,
    r.content,
  );
  await s.remove("a", "conversations", c.id);
  assert.equal((await s.list("a", "conversations")).length, 0);
});
