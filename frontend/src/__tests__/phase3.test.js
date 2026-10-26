import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  rice,
  newFeature,
  themes,
  clusterFeatures,
} from "../domain/product.js";
import { productService as svc } from "../services/productService.js";
const memory = new Map();
globalThis.localStorage = {
  getItem: (k) => memory.get(k) ?? null,
  setItem: (k, v) => memory.set(k, v),
  removeItem: (k) => memory.delete(k),
};
beforeEach(() => memory.clear());
test("RICE calculates percentage confidence and rejects invalid effort", () => {
  assert.equal(rice({ reach: 100, impact: 3, confidence: 80, effort: 2 }), 120);
  assert.throws(() =>
    rice({ reach: 1, impact: 1, confidence: 101, effort: 1 }),
  );
  assert.throws(() => rice({ reach: 1, impact: 1, confidence: 50, effort: 0 }));
});
test("feature CRUD is persisted and isolated", async () => {
  let a = await svc.list("ws_001", "features"),
    b = await svc.list("ws_002", "features");
  let f = await svc.save("ws_001", "features", newFeature("CSV exports"));
  assert.equal((await svc.list("ws_001", "features")).length, a.length + 1);
  assert.deepEqual(await svc.list("ws_002", "features"), b);
  await assert.rejects(svc.save("ws_002", "features", f));
  await svc.save("ws_001", "features", { ...f, title: "Updated" });
  assert.ok(
    (await svc.list("ws_001", "features")).some((x) => x.title === "Updated"),
  );
  await svc.remove("ws_001", "features", f.id);
  assert.equal((await svc.list("ws_001", "features")).length, a.length);
});
test("themes retain evidence and clustering preserves requests", () => {
  const t = themes([
    { id: "1", content: "slow", category: "speed", sentiment: "negative" },
  ]);
  assert.equal(t[0].negative, 1);
  assert.equal(t[0].evidence[0].id, "1");
  assert.equal(
    clusterFeatures([newFeature("a"), newFeature("b")])[0].items.length,
    2,
  );
});
import { parseFeedbackCsv } from "../domain/csvImport.js";
test("real CSV parser handles BOM, multiline quotes, aliases and rejects malformed data", () => {
  const rows = parseFeedbackCsv(
    '\uFEFFcustomer_name,content,sentiment\r\nDeva,"Need exports, with tags\nand ""quotes""",negative',
  );
  assert.equal(rows[0].customerName, "Deva");
  assert.equal(rows[0].content, 'Need exports, with tags\nand "quotes"');
  assert.throws(() => parseFeedbackCsv("name\nx"));
  assert.throws(() => parseFeedbackCsv('content\n"unclosed'));
  assert.throws(() => parseFeedbackCsv("content,sentiment\nx,wrong"));
});
test("corrupted storage does not leak seed data from another workspace", async () => {
  localStorage.setItem("ai_pm_product_v1_ws_002", "{invalid");
  await assert.rejects(svc.list("ws_002", "features"), /unreadable/);
});
