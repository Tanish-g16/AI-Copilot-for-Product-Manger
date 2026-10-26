import { test } from "node:test";
import assert from "node:assert/strict";
import { apiClient } from "../services/apiClient.js";
globalThis.localStorage = { getItem: () => null };
test("Axios sends JSON to workspace endpoint with credentials", async () => {
  const result = await apiClient.get("/api/v1/workspaces/ws_001/features", {
    adapter: async (config) => {
      assert.equal(config.withCredentials, true);
      assert.equal(config.timeout, 15000);
      assert.equal(config.url, "/api/v1/workspaces/ws_001/features");
      return {
        data: { items: [] },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    },
  });
  assert.deepEqual(result.data, { items: [] });
});
test("FastAPI 422 detail arrays normalize to renderable messages", async () => {
  await assert.rejects(
    apiClient.get("/validation", {
      adapter: async () => {
        throw {
          response: {
            status: 422,
            data: {
              detail: [{ msg: "Field required" }, { msg: "Invalid date" }],
            },
          },
        };
      },
    }),
    (e) => e.status === 422 && e.message === "Field required; Invalid date",
  );
});
