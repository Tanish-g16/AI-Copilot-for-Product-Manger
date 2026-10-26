export const rice = ({ reach, impact, confidence, effort }) => {
  if (
    ![reach, impact, confidence, effort].every((v) =>
      Number.isFinite(Number(v)),
    ) ||
    reach < 0 ||
    impact < 0 ||
    confidence < 0 ||
    confidence > 100 ||
    effort <= 0
  )
    throw new Error(
      "Use nonnegative scores, confidence 0–100, and effort greater than zero.",
    );
  return Math.round(((reach * impact * confidence) / 100 / effort) * 100) / 100;
};
export function themes(feedback) {
  const groups = new Map();
  for (const f of feedback) {
    const name = f.associatedTheme || f.category || "General feedback";
    if (!groups.has(name))
      groups.set(name, {
        id: name,
        title: name,
        category: f.category || "general",
        evidence: [],
        negative: 0,
      });
    const group = groups.get(name);
    group.evidence.push(f);
    group.negative += f.sentiment === "negative" ? 1 : 0;
  }
  return [...groups.values()]
    .map((t) => ({
      ...t,
      severity: t.evidence.some((f) => f.priority === "high")
        ? "high"
        : "medium",
    }))
    .sort((a, b) => b.negative - a.negative);
}
export function validateFeature(f) {
  if (!f.title?.trim()) throw new Error("Feature title is required.");
  rice(f);
  if (!["Must", "Should", "Could", "Won’t"].includes(f.moscow))
    throw new Error("Choose a MoSCoW priority.");
  return { ...f, title: f.title.trim() };
}
export const newFeature = (
  title = "",
  category = "general",
  evidenceIds = [],
) => ({
  title,
  category,
  evidenceIds,
  description: "",
  reach: 100,
  impact: 2,
  confidence: 70,
  effort: 2,
  moscow: "Should",
  status: "Proposed",
});
export function clusterFeatures(features) {
  return [...new Set(features.map((f) => f.category))].map((category) => ({
    category,
    items: features.filter((f) => f.category === category),
  }));
}
