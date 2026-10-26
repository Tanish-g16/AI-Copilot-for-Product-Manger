import assert from "node:assert/strict";
import { createServer } from "vite";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
const server = await createServer({
  root: fileURLToPath(new URL("..", import.meta.url)),
  define: { "import.meta.env.VITE_USE_MOCK_API": '"false"' },
  server: { host: "127.0.0.1", port: 5181, strictPort: true },
});
await server.listen();
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH
    ? {
        executablePath: process.env.CHROME_PATH,
        args: JSON.parse(process.env.CHROME_ARGS || '["--no-sandbox"]'),
      }
    : {}),
});
try {
  const page = await browser.newPage();
  const calls = [];
  await page.route("**/api/v1/**", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    calls.push({
      path: url.pathname,
      method: request.method(),
      body: request.postDataJSON(),
    });
    if (request.method() === "OPTIONS")
      return route.fulfill({
        status: 204,
        headers: {
          "access-control-allow-origin": "http://127.0.0.1:5181",
          "access-control-allow-credentials": "true",
          "access-control-allow-headers": "content-type",
          "access-control-allow-methods": "GET,POST,PUT,DELETE",
        },
      });
    const error = url.pathname.includes("denied");
    return route.fulfill({
      status: error ? 403 : 200,
      contentType: "application/json",
      headers: {
        "access-control-allow-origin": "http://127.0.0.1:5181",
        "access-control-allow-credentials": "true",
      },
      body: JSON.stringify(
        error
          ? { detail: "Workspace access denied" }
          : url.pathname.endsWith("/workspaces")
            ? []
            : request.method() === "GET"
              ? { items: [] }
              : { id: "server-record", ...request.postDataJSON() },
      ),
    });
  });
  await page.goto("http://127.0.0.1:5181/probe");
  const result = await page.evaluate(async () => {
    const { productService: s, MOCK_MODE } =
      await import("/src/services/productService.js");
    const f = {
      title: "API feature",
      category: "general",
      description: "",
      evidenceIds: [],
      reach: 100,
      impact: 2,
      confidence: 80,
      effort: 1,
      moscow: "Must",
    };
    await s.list("ws_001", "features");
    await s.save("ws_001", "features", f);
    await s.save("ws_001", "features", { ...f, id: "f1" });
    await s.remove("ws_001", "features", "f1");
    await s.generate("ws_001", "prds", { featureId: "f1", goal: "Test" });
    let error;
    try {
      await s.list("denied", "features");
    } catch (e) {
      error = e.message;
    }
    return {
      MOCK_MODE,
      error,
      stored: localStorage.getItem("ai_pm_product_v1_ws_001"),
    };
  });
  assert.equal(result.MOCK_MODE, false);
  assert.equal(result.stored, null);
  assert.equal(result.error, "Workspace access denied");
  for (const [method, path] of [
    ["GET", "/features"],
    ["POST", "/features"],
    ["PUT", "/features/f1"],
    ["DELETE", "/features/f1"],
    ["POST", "/prds/generate"],
  ])
    assert.ok(
      calls.some(
        (c) =>
          c.method === method && c.path === `/api/v1/workspaces/ws_001${path}`,
      ),
      `${method} ${path}`,
    );
  console.log(
    "PASS Live-mode Axios routing: GET, POST, PUT, DELETE, generation; 403 surfaced; no mock fallback or local persistence.",
  );
} finally {
  await browser.close();
  await server.close();
}
