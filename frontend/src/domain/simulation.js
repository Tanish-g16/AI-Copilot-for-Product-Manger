import { rice } from "./product.js";
export const sections = [
  "Overview",
  "Problem statement",
  "Goals",
  "Non-goals",
  "Target users",
  "Customer evidence",
  "Scope",
  "Functional requirements",
  "User experience",
  "Data requirements",
  "API dependencies",
  "Success metrics",
  "Risks",
  "Dependencies",
  "Release plan",
  "Acceptance criteria",
  "Open questions",
];
export function simulate(kind, payload, state) {
  const f = state.features.find((x) => x.id === payload.featureId);
  if (["prds", "stories"].includes(kind) && !f)
    throw new Error("Select a feature from this workspace.");
  if (kind === "prds") {
    const goal = payload.goal?.trim();
    if (!goal) throw new Error("Describe the product goal.");
    const content = [
      `Deliver ${f.title}.`,
      f.description || `Address demand for ${f.title}.`,
      goal,
      "No unrelated platform redesign.",
      "Customers affected by the linked feedback.",
      `${f.evidenceIds.length} linked feedback records: ${f.evidenceIds.join(", ") || "None; customer research required."}`,
      f.title,
      `Allow users to complete ${f.title} with validation and recoverable errors.`,
      `Provide loading, empty, success and error states.`,
      `Confirm required fields and retention with the backend team.`,
      `FastAPI contracts require team review before integration.`,
      `Proposed: improve task completion; baseline and target must be measured.`,
      `Confidence ${f.confidence}%; assumptions need customer validation.`,
      `Backend API, design review and QA sign-off.`,
      `Pilot, measure, then expand after acceptance.`,
      `Given valid inputs, when the user submits, then save and show confirmation.`,
      `Confirm owner, target date, baseline metrics and accessibility review.`,
    ];
    return {
      title: f.title,
      featureId: f.id,
      goal,
      simulated: true,
      sections: sections.map((title, i) => ({ title, body: content[i] })),
    };
  }
  if (kind === "stories") {
    const persona = payload.persona?.trim() || "product manager";
    return {
      title: `Use ${f.title}`,
      featureId: f.id,
      prdId: payload.prdId || "",
      simulated: true,
      body: `As a ${persona}, I want to use ${f.title}, so that I can ${payload.outcome?.trim() || "complete my workflow with less manual effort"}.`,
      criteria: [
        {
          text: "Given valid input, when I submit, then the result is saved and confirmed.",
          done: false,
        },
        {
          text: "Given invalid input, when I submit, then a clear error appears without losing my work.",
          done: false,
        },
        {
          text: "Given another workspace, when I open this module, then this record is not visible.",
          done: false,
        },
      ],
    };
  }
  if (kind === "copilot") {
    const allowed = ["features", "prds", "stories", "roadmap"];
    if (!allowed.includes(payload.context))
      throw new Error("Choose a context.");
    const items = state[payload.context];
    const top =
      payload.context === "features"
        ? [...items].sort((a, b) => rice(b) - rice(a))[0]
        : items[0];
    return {
      role: "assistant",
      simulated: true,
      content: `Simulated response to: “${payload.prompt}”\n\nYour ${payload.context} context contains ${items.length} records. ${top ? `Review “${top.title}” first. ${payload.context === "features" ? `Its RICE score is ${rice(top)}. Validate reach and confidence before committing.` : "Confirm its scope, owner and delivery readiness with the team."}` : "Create a record in this module to ground the next discussion."}\n\nThis is a deterministic demo, not an LLM analysis.`,
      sources: top
        ? [{ id: top.id, title: top.title, module: payload.context }]
        : [],
    };
  }
  if (kind === "roadmap")
    return {
      simulated: true,
      items: [...state.features]
        .filter(
          (f) =>
            f.moscow !== "Won’t" &&
            !state.roadmap.some((r) => r.featureId === f.id),
        )
        .sort((a, b) => rice(b) - rice(a))
        .slice(0, 3)
        .map((f) => ({
          featureId: f.id,
          title: f.title,
          reason: `RICE ${rice(f)} · ${f.moscow} · effort ${f.effort} person-months. Check dependencies and team capacity.`,
        })),
    };
  if (kind === "reports") {
    const counts = {
      features: state.features.length,
      prds: state.prds.length,
      stories: state.stories.length,
      roadmap: state.roadmap.length,
      released: state.roadmap.filter((r) => r.status === "Released").length,
    };
    return {
      title: payload.title?.trim() || "Executive product summary",
      simulated: true,
      counts,
      body: `# Executive product summary\n\nSimulated narrative • ${new Date().toISOString()}\n\n${counts.features} feature opportunities, ${counts.prds} PRDs and ${counts.stories} user stories.\n\n## Delivery\n${counts.released} of ${counts.roadmap} roadmap items released.\n\n## Priorities\n${
        [...state.features]
          .sort((a, b) => rice(b) - rice(a))
          .slice(0, 3)
          .map((f) => `- ${f.title}: RICE ${rice(f)}, ${f.moscow}`)
          .join("\n") || "No priorities yet."
      }\n\n## Risks and next steps\nValidate estimates with customers. Review dependencies and milestone dates. No revenue or churn impact has been measured by this demo.`,
    };
  }
  throw new Error("Unsupported generation type");
}
