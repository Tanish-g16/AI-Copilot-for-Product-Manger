import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Page,
  Card,
  Button,
  Field,
  Select,
  Tabs,
  Status,
  Empty,
  ConfirmDelete,
  useCollection,
  download,
} from "./shared";
import { productService } from "../../services/productService";
export default function DocumentsPage({ kind }) {
  const state = useCollection(kind),
    features = useCollection("features"),
    prds = useCollection("prds");
  const [params] = useSearchParams();
  const [featureId, setFeatureId] = useState(params.get("feature") || ""),
    [goal, setGoal] = useState(""),
    [persona, setPersona] = useState("product manager"),
    [prdId, setPrdId] = useState(""),
    [draft, setDraft] = useState(null),
    [view, setView] = useState("Editor"),
    [query, setQuery] = useState("");
  const isPrd = kind === "prds";
  const markdown = draft
    ? isPrd
      ? `# ${draft.title}\n\n${draft.simulated ? "Simulated AI draft — review required." : ""}\n\n${draft.sections.map((s) => `## ${s.title}\n${s.body}`).join("\n\n")}`
      : `# ${draft.title}\n\n${draft.body}\n\n${draft.criteria.map((c) => `- [${c.done ? "x" : " "}] ${c.text}`).join("\n")}`
    : "";
  const generate = () =>
    state.run(async () => {
      const generated = await productService.generate(state.workspaceId, kind, {
        featureId,
        goal,
        persona,
        outcome: goal,
        prdId,
      });
      const saved = await productService.save(
        state.workspaceId,
        kind,
        generated,
      );
      setDraft(saved);
    });
  return (
    <Page
      title={isPrd ? "PRD Studio" : "User Stories & Acceptance Criteria"}
      description={
        isPrd
          ? "Build a clear product specification from a prioritized opportunity."
          : "Turn product scope into editable, testable delivery stories."
      }
    >
      <Status state={state} />
      <Status state={features} />
      <Card className="p-5">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            generate();
          }}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Select
              label="Source feature"
              value={featureId}
              onChange={(v) => {
                setFeatureId(v);
                setPrdId("");
              }}
              options={[
                { value: "", label: "Select a feature" },
                ...features.items.map((f) => ({ value: f.id, label: f.title })),
              ]}
            />
            <Field
              label={isPrd ? "Product goal" : "Desired outcome"}
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
            {!isPrd && (
              <>
                <Field
                  label="Persona"
                  required
                  value={persona}
                  onChange={(e) => setPersona(e.target.value)}
                />
                <Select
                  label="Linked PRD (optional)"
                  value={prdId}
                  onChange={setPrdId}
                  options={[
                    { value: "", label: "No PRD" },
                    ...prds.items
                      .filter((p) => p.featureId === featureId)
                      .map((p) => ({ value: p.id, label: p.title })),
                  ]}
                />
              </>
            )}
          </div>
          <Button
            type="submit"
            disabled={!featureId || state.busy}
            isLoading={state.busy}
          >
            Generate {isPrd ? "PRD" : "story"}
          </Button>
        </form>
      </Card>
      <div className="grid lg:grid-cols-[260px_1fr] gap-5">
        <Card className="p-4 space-y-3 self-start">
          <Field
            label="Search saved documents"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {state.items
            .filter((d) => d.title.toLowerCase().includes(query.toLowerCase()))
            .map((d) => (
              <div className="border-b border-border-base pb-3" key={d.id}>
                <button
                  className="text-left text-sm font-medium text-brand cursor-pointer"
                  onClick={() => setDraft(structuredClone(d))}
                >
                  {d.title}
                </button>
                <p className="text-xs text-text-muted my-2">
                  {new Date(d.updatedAt).toLocaleDateString()} ·{" "}
                  {d.simulated ? "Simulated" : "Draft"}
                </p>
                <ConfirmDelete
                  onDelete={async () => {
                    if (await state.remove(d.id)) setDraft(null);
                  }}
                />
              </div>
            ))}
          {!state.items.length && <Empty />}
        </Card>
        {draft ? (
          <Card className="p-5 space-y-4 min-w-0">
            <div className="flex flex-wrap gap-2">
              <Tabs
                values={["Editor", "Preview"]}
                value={view}
                onChange={setView}
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => download(`${kind}-${draft.id}.md`, markdown)}
              >
                Export Markdown
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setView("Preview");
                  setTimeout(() => window.print(), 100);
                }}
              >
                Print / PDF
              </Button>
              {isPrd && (
                <Link
                  className="text-sm text-brand self-center"
                  to={`../stories?feature=${draft.featureId}`}
                >
                  Generate stories →
                </Link>
              )}
            </div>
            {view === "Editor" ? (
              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (await state.save(draft)) setView("Preview");
                }}
              >
                <Field
                  label="Document title"
                  required
                  value={draft.title}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                />
                {isPrd ? (
                  draft.sections.map((s, i) => (
                    <Field key={s.title} label={s.title}>
                      <textarea
                        required
                        rows={3}
                        className="studio-input"
                        value={s.body}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            sections: draft.sections.map((x, j) =>
                              j === i ? { ...x, body: e.target.value } : x,
                            ),
                          })
                        }
                      />
                    </Field>
                  ))
                ) : (
                  <>
                    <Field label="User story">
                      <textarea
                        required
                        rows={4}
                        className="studio-input"
                        value={draft.body}
                        onChange={(e) =>
                          setDraft({ ...draft, body: e.target.value })
                        }
                      />
                    </Field>
                    <h2 className="font-semibold">Acceptance criteria</h2>
                    {draft.criteria.map((c, i) => (
                      <div key={i} className="flex gap-2 items-start">
                        <input
                          aria-label={`Criterion ${i + 1} complete`}
                          type="checkbox"
                          checked={c.done}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              criteria: draft.criteria.map((x, j) =>
                                i === j ? { ...x, done: e.target.checked } : x,
                              ),
                            })
                          }
                        />
                        <textarea
                          aria-label={`Criterion ${i + 1}`}
                          required
                          className="studio-input"
                          value={c.text}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              criteria: draft.criteria.map((x, j) =>
                                i === j ? { ...x, text: e.target.value } : x,
                              ),
                            })
                          }
                        />
                        <Button
                          size="xs"
                          variant="ghost"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              criteria: draft.criteria.filter(
                                (_, j) => j !== i,
                              ),
                            })
                          }
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="secondary"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          criteria: [
                            ...draft.criteria,
                            { text: "Given … when … then …", done: false },
                          ],
                        })
                      }
                    >
                      Add criterion
                    </Button>
                  </>
                )}
                <div>
                  <Button type="submit" disabled={state.busy}>
                    Save document
                  </Button>
                </div>
              </form>
            ) : (
              <article className="print-document whitespace-pre-wrap break-words text-sm leading-7">
                {markdown}
              </article>
            )}
          </Card>
        ) : (
          <Card>
            <Empty>Select a saved document, or generate one above.</Empty>
          </Card>
        )}
      </div>
    </Page>
  );
}
