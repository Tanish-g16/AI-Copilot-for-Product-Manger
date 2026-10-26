import { validateRoadmap } from "../domain/roadmap.js";
import apiClient from "./apiClient.js";
import { mockStorage } from "../mocks/mockStorage.js";
import { themes, newFeature, validateFeature } from "../domain/product.js";
export const MOCK_MODE = import.meta.env?.VITE_USE_MOCK_API !== "false";
const collections = [
  "features",
  "prds",
  "stories",
  "conversations",
  "roadmap",
  "milestones",
  "reports",
];
const key = (ws) => `ai_pm_product_v1_${ws}`;
function read(ws) {
  if (!ws) throw new Error("Workspace is required.");
  const raw = localStorage.getItem(key(ws));
  if (raw) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error(
        "Workspace data is unreadable. Export or restore browser storage before continuing.",
      );
    }
    if (!collections.every((c) => Array.isArray(parsed[c])))
      throw new Error("Invalid workspace data.");
    return parsed;
  }
  const state = Object.fromEntries(collections.map((c) => [c, []]));
  state.features = mockStorage
    .getFeedback(ws)
    .slice(0, 5)
    .map((f) => ({
      ...newFeature(
        f.relatedFeature || f.associatedTheme || f.content.slice(0, 80),
        f.category,
        [f.id],
      ),
      id: crypto.randomUUID(),
      description: f.content,
    }));
  return state;
}
function write(ws, data) {
  localStorage.setItem(key(ws), JSON.stringify(data));
}
const path = (ws, c, id) =>
  `/api/v1/workspaces/${encodeURIComponent(ws)}/${c}${id ? `/${encodeURIComponent(id)}` : ""}`;
export const productService = {
  async list(ws, c) {
    if (!collections.includes(c)) throw new Error("Unknown collection");
    if (!MOCK_MODE) return (await apiClient.get(path(ws, c))).data.items;
    const state = read(ws);
    write(ws, state);
    return structuredClone(state[c]);
  },
  async save(ws, c, item) {
    if (!collections.includes(c)) throw new Error("Unknown collection");
    if (c === "features") item = validateFeature(item);
    if (c === "roadmap") validateRoadmap(item);
    if (
      ["prds", "stories", "reports", "conversations"].includes(c) &&
      !item.title?.trim()
    )
      throw new Error("Title is required.");
    if (
      c === "prds" &&
      (!Array.isArray(item.sections) ||
        !item.sections.length ||
        item.sections.some((s) => !s.title?.trim() || !s.body?.trim()))
    )
      throw new Error("Every PRD section needs content.");
    if (
      c === "stories" &&
      (!item.body?.trim() ||
        !Array.isArray(item.criteria) ||
        !item.criteria.length ||
        item.criteria.some((x) => !x.text?.trim()))
    )
      throw new Error(
        "A story and at least one acceptance criterion are required.",
      );
    if (
      c === "milestones" &&
      (!item.title?.trim() || !Number.isFinite(Date.parse(item.date)))
    )
      throw new Error("Milestone title and valid date required.");
    if (!MOCK_MODE)
      return (
        await apiClient[item.id ? "put" : "post"](path(ws, c, item.id), item)
      ).data;
    const state = read(ws);
    if (item.featureId && !state.features.some((f) => f.id === item.featureId))
      throw new Error("Feature does not belong to this workspace.");
    if (
      item.prdId &&
      !state.prds.some(
        (p) => p.id === item.prdId && p.featureId === item.featureId,
      )
    )
      throw new Error("PRD does not match this feature.");
    if (
      item.milestoneId &&
      !state.milestones.some((m) => m.id === item.milestoneId)
    )
      throw new Error("Milestone does not belong to this workspace.");
    if (
      c === "roadmap" &&
      state.roadmap.some(
        (r) => r.featureId === item.featureId && r.id !== item.id,
      )
    )
      throw new Error("Feature is already on the roadmap.");
    const index = state[c].findIndex((x) => x.id === item.id);
    if (item.id && index < 0)
      throw new Error("Record does not belong to this workspace.");
    const saved = {
      ...item,
      id: item.id || crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    };
    if (index < 0) state[c].push(saved);
    else state[c][index] = saved;
    write(ws, state);
    return structuredClone(saved);
  },
  async remove(ws, c, id) {
    if (!collections.includes(c)) throw new Error("Unknown collection");
    if (!MOCK_MODE) return apiClient.delete(path(ws, c, id));
    const state = read(ws);
    if (
      c === "features" &&
      ["prds", "stories", "roadmap"].some((k) =>
        state[k].some((x) => x.featureId === id),
      )
    )
      throw new Error("Remove linked PRDs, stories and roadmap items first.");
    if (c === "prds" && state.stories.some((x) => x.prdId === id))
      throw new Error("Remove linked stories first.");
    if (c === "milestones" && state.roadmap.some((x) => x.milestoneId === id))
      throw new Error("Unlink roadmap items first.");
    state[c] = state[c].filter((x) => x.id !== id);
    write(ws, state);
  },
  async insights(ws) {
    if (!MOCK_MODE)
      return (await apiClient.get(path(ws, "insights"))).data.items;
    return themes(mockStorage.getFeedback(ws));
  },
  async generate(ws, kind, payload) {
    if (!MOCK_MODE)
      return (await apiClient.post(path(ws, `${kind}/generate`), payload)).data;
    const { simulate } = await import("../domain/simulation.js");
    return simulate(kind, payload, read(ws));
  },
};
