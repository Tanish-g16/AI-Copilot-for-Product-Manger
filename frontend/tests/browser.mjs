import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
const server = await createServer({
  root: fileURLToPath(new URL("..", import.meta.url)),
  server: { host: "127.0.0.1", port: 5180, strictPort: true },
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
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  acceptDownloads: true,
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
let passed = 0;
const results = [];
page.setDefaultTimeout(10000);
const check = async (name, fn) => {
  console.log(`RUN ${name}`);
  await fn();
  passed++;
  results.push({ name, passed: true });
  if (process.env.RESULTS_FILE)
    writeFileSync(
      process.env.RESULTS_FILE,
      JSON.stringify({ passed, results }, null, 2),
    );
  console.log(`PASS ${name}`);
};
const go = async (module, ws = "ws_001") => {
  await page.goto(`http://127.0.0.1:5180/app/${ws}/${module}`);
  await page.locator("main h1").waitFor();
};
const exists = async (text) => {
  await page.getByText(text, { exact: true }).first().waitFor();
};
try {
  await check(
    "Feature create, edit scoring, search and persistence",
    async () => {
      await go("features");
      await page
        .getByRole("button", { name: "New feature", exact: true })
        .click();
      await page
        .getByLabel("Feature title", { exact: true })
        .fill("E2E Export Automation");
      await page
        .getByLabel("Description", { exact: true })
        .fill("Export all customer metadata reliably.");
      await page.getByLabel("reach", { exact: true }).fill("250");
      await page
        .getByRole("button", { name: "Save feature", exact: true })
        .click();
      await exists("E2E Export Automation");
      await page.reload();
      await exists("E2E Export Automation");
      await page.getByLabel("Search", { exact: true }).fill("E2E Export");
      assert.equal(await page.locator("tbody tr").count(), 1);
      await page.getByRole("button", { name: "Edit scores" }).click();
      await page.getByLabel("confidence", { exact: true }).fill("80");
      await page.getByLabel("MoSCoW", { exact: true }).selectOption("Must");
      await page
        .getByRole("button", { name: "Save feature", exact: true })
        .click();
      await exists("200");
    },
  );
  await check(
    "Insights evidence, pain points, feature clusters and prioritization views",
    async () => {
      await go("insights");
      await page
        .getByText("Customer evidence", { exact: true })
        .first()
        .click();
      assert.ok((await page.locator("blockquote").count()) > 0);
      await page
        .getByRole("button", { name: "Pain points", exact: true })
        .click();
      await page
        .getByRole("button", { name: "Impact analysis", exact: true })
        .click();
      await exists("Customer friction by theme");
      await go("features");
      await page.getByRole("button", { name: "Clusters", exact: true }).click();
      await page
        .getByText(/Simulated category clustering/)
        .first()
        .waitFor();
      await go("prioritization");
      await page.getByRole("button", { name: "MoSCoW", exact: true }).click();
      await page
        .getByLabel("Priority: E2E Export Automation")
        .selectOption("Should");
      await page
        .getByLabel("Priority: E2E Export Automation")
        .selectOption("Must");
      await page
        .getByRole("button", { name: "Value vs Effort", exact: true })
        .click();
      await exists("Value vs Effort Matrix");
      await page
        .getByRole("button", { name: "Impact analysis", exact: true })
        .click();
      await exists("Estimated reach by feature");
      await go("features");
      await page.getByLabel("Search", { exact: true }).fill("E2E Export");
    },
  );
  await check(
    "PRD generation, 17 sections, editing, preview, Markdown export",
    async () => {
      await page.getByRole("link", { name: "Create PRD", exact: true }).click();
      await page
        .getByLabel("Product goal")
        .fill("Reduce export preparation time.");
      await page
        .getByRole("button", { name: "Generate PRD", exact: true })
        .click();
      await page.getByLabel("Document title").waitFor();
      assert.equal(await page.locator("textarea").count(), 17);
      await page
        .getByLabel("Overview", { exact: true })
        .fill("Reviewed E2E overview.");
      await page
        .getByRole("button", { name: "Save document", exact: true })
        .click();
      await page
        .locator("article")
        .filter({ hasText: "Reviewed E2E overview." })
        .waitFor();
      const download = page.waitForEvent("download");
      await page.getByRole("button", { name: "Export Markdown" }).click();
      assert.match((await download).suggestedFilename(), /\.md$/);
      await page.evaluate(() => {
        window.print = () => {
          window.__printed = true;
        };
      });
      await page
        .getByRole("button", { name: "Print / PDF", exact: true })
        .click();
      await page.waitForFunction(() => window.__printed === true);
      const pdf = await page.pdf({ format: "A4" });
      assert.equal(pdf.subarray(0, 4).toString(), "%PDF");
    },
  );
  await check(
    "Story generation, criteria editing, save and reload",
    async () => {
      await page.getByRole("link", { name: "Generate stories" }).click();
      await page.getByLabel("Desired outcome").fill("deliver reliable exports");
      await page
        .getByRole("button", { name: "Generate story", exact: true })
        .click();
      await page.getByLabel("User story", { exact: true }).waitFor();
      await page.getByRole("button", { name: "Add criterion" }).click();
      await page
        .getByLabel("Criterion 4", { exact: true })
        .fill(
          "Given an export, when downloaded, then all fields are included.",
        );
      await page.getByLabel("Criterion 1 complete").check();
      await page
        .getByRole("button", { name: "Save document", exact: true })
        .click();
      await page
        .locator("article")
        .filter({ hasText: "all fields are included" })
        .waitFor();
      await page.reload();
      await page
        .getByRole("button", { name: "Use E2E Export Automation", exact: true })
        .click();
      await page.getByLabel("Criterion 4", { exact: true }).waitFor();
    },
  );
  await check("Milestone CRUD and feature-to-roadmap scheduling", async () => {
    await go("roadmap");
    await page.getByRole("button", { name: "New milestone" }).click();
    await page.getByLabel("Milestone name").fill("E2E Launch");
    await page.getByLabel("Milestone date").fill("2026-12-31");
    await page
      .getByRole("button", { name: "Save milestone", exact: true })
      .click();
    await page.getByRole("button", { name: "Schedule feature" }).click();
    await page
      .getByLabel("Feature", { exact: true })
      .selectOption({ label: "E2E Export Automation" });
    await page.getByLabel("Owner", { exact: true }).fill("Deva");
    await page.getByLabel("Start date").fill("2026-11-01");
    await page.getByLabel("End date").fill("2026-12-01");
    await page
      .getByLabel("Milestone", { exact: true })
      .selectOption({ label: "E2E Launch" });
    await page
      .getByRole("button", { name: "Save roadmap item", exact: true })
      .click();
    await page
      .getByRole("button", {
        name: "E2E Export Automation · Planned",
        exact: true,
      })
      .waitFor();
  });
  await check("Kanban status changes, timeline and list persist", async () => {
    await page.getByRole("button", { name: "Kanban", exact: true }).click();
    await page
      .getByLabel("Status: E2E Export Automation")
      .selectOption("Released");
    await page.getByText("Released · 1", { exact: true }).waitFor();
    await page.getByRole("button", { name: "List", exact: true }).click();
    await exists("E2E Export Automation");
    await page.reload();
    await page
      .getByRole("button", {
        name: "E2E Export Automation · Released",
        exact: true,
      })
      .waitFor();
    const dl = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export CSV" }).click();
    assert.equal((await dl).suggestedFilename(), "roadmap.csv");
  });
  await check(
    "Roadmap recommendations visible and explicitly simulated",
    async () => {
      await page.getByRole("button", { name: "Recommend roadmap" }).click();
      await exists("Simulated recommendations — review before scheduling");
      assert.ok(
        (await page
          .getByRole("button", { name: "Review suggestion" })
          .count()) > 0,
      );
    },
  );
  await check(
    "Reports derive released count and export a persisted snapshot",
    async () => {
      await go("reports");
      await page
        .getByRole("button", { name: "Generate executive summary" })
        .click();
      await page
        .locator("article")
        .filter({ hasText: "1 of 1 roadmap items released" })
        .waitFor();
      const dl = page.waitForEvent("download");
      await page.getByRole("button", { name: "Export CSV" }).click();
      assert.equal((await dl).suggestedFilename(), "report-metrics.csv");
      await page.reload();
      await page
        .getByRole("button", { name: "Executive product summary", exact: true })
        .click();
      await page
        .locator("article")
        .filter({ hasText: "1 of 1 roadmap items released" })
        .waitFor();
    },
  );
  await check(
    "Copilot context, response sources and history reload",
    async () => {
      await go("copilot");
      await page
        .getByLabel("Message", { exact: true })
        .fill("What should we prioritize?");
      await page.getByRole("button", { name: "Send message" }).click();
      await exists("Copilot · Simulated response");
      await page
        .getByRole("link", { name: "Source: E2E Export Automation" })
        .waitFor();
      await page.reload();
      await page
        .getByRole("button", {
          name: "What should we prioritize?",
          exact: true,
        })
        .first()
        .click();
      await exists("Copilot · Simulated response");
    },
  );
  await check("CSV file upload reads actual quoted data", async () => {
    await go("feedback");
    await page.getByRole("button", { name: "Import CSV", exact: true }).click();
    await page.getByLabel("Choose CSV file").setInputFiles({
      name: "feedback.csv",
      mimeType: "text/csv",
      buffer: Buffer.from(
        'customer_name,content,sentiment\nDeva,"E2E CSV, quoted feedback",negative',
      ),
    });
    await page
      .getByRole("button", {
        name: /Import.*1|Ingest|Start Import|Import Records|Import 1/,
      })
      .last()
      .click();
    await page
      .getByText("E2E CSV, quoted feedback", { exact: false })
      .first()
      .waitFor();
  });
  await check("Workspace isolation by URL and reload", async () => {
    await go("features", "ws_002");
    assert.equal(
      await page.getByText("E2E Export Automation", { exact: true }).count(),
      0,
    );
    await page.reload();
    await page.locator("main h1").waitFor();
    assert.equal(
      await page.getByText("E2E Export Automation", { exact: true }).count(),
      0,
    );
    await go("features");
    await exists("E2E Export Automation");
  });
  await check("Workspace selector keeps URL and records aligned", async () => {
    // The selector text is CSS-truncated, so use its actual accessible text.
    await page.getByText("Nexus Cloud SaaS", { exact: true }).first().click();
    await page.getByText("Pulse Mobile App", { exact: true }).click();
    await page.waitForURL("**/app/ws_002/features");
    assert.equal(
      await page.getByText("E2E Export Automation", { exact: true }).count(),
      0,
    );
    await go("features");
  });
  await check("Global search finds persisted workspace record", async () => {
    await page.keyboard.press("Control+k");
    await page.getByLabel("Search workspace").fill("E2E Export Automation");
    await page
      .getByRole("dialog")
      .getByRole("button")
      .filter({ hasText: "E2E Export Automation" })
      .first()
      .waitFor();
    await page.keyboard.press("Escape");
  });
  await check(
    "All Phase 3–5 routes render in mobile light and dark without horizontal page overflow",
    async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      for (const theme of ["light", "dark"]) {
        await page.evaluate(
          (t) => localStorage.setItem("ai_pm_theme", t),
          theme,
        );
        for (const module of [
          "insights",
          "features",
          "prioritization",
          "prds",
          "stories",
          "copilot",
          "roadmap",
          "reports",
        ]) {
          await go(module);
          await page.waitForTimeout(150);
          assert.equal(
            await page.evaluate(
              () => document.documentElement.scrollWidth > window.innerWidth,
            ),
            false,
            `${module} ${theme} overflow`,
          );
          if (
            process.env.SCREENSHOT_DIR &&
            ["reports", "features"].includes(module)
          )
            await page.screenshot({
              path: `${process.env.SCREENSHOT_DIR}/${module}-${theme}.png`,
              fullPage: true,
            });
          assert.equal(
            await page
              .locator("html")
              .evaluate(
                (e, t) => e.classList.contains("dark") === (t === "dark"),
                theme,
              ),
            true,
          );
        }
      }
    },
  );
  await check(
    "Phase 2 route regression and unknown route handling",
    async () => {
      for (const module of ["overview", "feedback", "tickets", "analytics"])
        await go(module);
      await page.goto("http://127.0.0.1:5180/missing");
      await exists("Page Not Found");
      await page.goto("http://127.0.0.1:5180/app/unknown/features");
      await page.getByText("Workspace not found.", { exact: false }).waitFor();
    },
  );
  await check("No browser runtime exceptions", async () =>
    assert.deepEqual(errors, []),
  );
  console.log(`Browser checks passed: ${passed}`);
} finally {
  await browser.close();
  await server.close();
}
