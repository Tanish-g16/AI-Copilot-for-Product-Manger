import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ScatterChart,
  Scatter,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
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
} from "../workspace/shared";
import { productService } from "../../services/productService";
import { newFeature, rice, clusterFeatures } from "../../domain/product";
export default function IntelligencePage({ mode }) {
  const state = useCollection("features");
  const { workspaceId } = useParams();
  const [insights, setInsights] = useState([]),
    [query, setQuery] = useState(""),
    [filter, setFilter] = useState("All"),
    [view, setView] = useState("RICE"),
    [editing, setEditing] = useState(null),
    [message, setMessage] = useState("");
  useEffect(() => {
    let live = true;
    productService
      .insights(workspaceId)
      .then((x) => {
        if (live) setInsights(x);
      })
      .catch((e) => {
        if (live) setMessage(e.message);
      });
    return () => {
      live = false;
    };
  }, [workspaceId]);
  const features = state.items.filter(
    (f) =>
      f.title.toLowerCase().includes(query.toLowerCase()) &&
      (filter === "All" || f.moscow === filter),
  );
  const update = (field, value) => setEditing({ ...editing, [field]: value });
  return (
    <Page
      title={
        mode === "insights"
          ? "AI Customer Insights"
          : mode === "features"
            ? "Feature Opportunities"
            : "Feature Prioritization"
      }
      description="Turn customer evidence into clear, measurable product decisions."
    >
      <Status state={state} />
      {message && (
        <p role="status" className="text-sm text-brand">
          {message}
        </p>
      )}
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-40">
          <Field
            label="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {mode !== "insights" && (
          <Select
            label="MoSCoW filter"
            value={filter}
            onChange={setFilter}
            options={["All", "Must", "Should", "Could", "Won’t"]}
          />
        )}
        <Button onClick={() => setEditing(newFeature())}>New feature</Button>
        <Link
          className="text-brand text-sm"
          to={`../${mode === "insights" ? "features" : "roadmap"}`}
        >
          {mode === "insights" ? "View features" : "Open roadmap"} →
        </Link>
      </div>
      {editing && (
        <Card className="p-5">
          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (await state.save(editing)) setEditing(null);
            }}
          >
            <h2 className="font-semibold">
              {editing.id ? "Edit feature" : "Create feature"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Feature title"
                required
                maxLength={200}
                value={editing.title}
                onChange={(e) => update("title", e.target.value)}
              />
              <Field
                label="Category"
                required
                value={editing.category}
                onChange={(e) => update("category", e.target.value)}
              />
              <Field label="Description">
                <textarea
                  className="studio-input"
                  value={editing.description}
                  onChange={(e) => update("description", e.target.value)}
                />
              </Field>
              <Select
                label="MoSCoW"
                value={editing.moscow}
                onChange={(v) => update("moscow", v)}
                options={["Must", "Should", "Could", "Won’t"]}
              />
              {["reach", "impact", "confidence", "effort"].map((k) => (
                <Field
                  key={k}
                  label={k}
                  type="number"
                  required
                  min={k === "effort" ? 0.1 : 0}
                  max={k === "confidence" ? 100 : undefined}
                  step="any"
                  value={editing[k]}
                  onChange={(e) => update(k, Number(e.target.value))}
                />
              ))}
            </div>
            <Button type="submit" disabled={state.busy}>
              Save feature
            </Button>{" "}
            <Button variant="secondary" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </form>
        </Card>
      )}
      {mode === "insights" ? (
        <>
          <Tabs
            values={["Themes", "Pain points", "Impact analysis"]}
            value={view === "RICE" ? "Themes" : view}
            onChange={setView}
          />
          {view === "Impact analysis" ? (
            <Card className="p-5">
              <h2 className="font-semibold">Customer friction by theme</h2>
              <div className="h-72">
                <ResponsiveContainer>
                  <BarChart data={insights}>
                    <XAxis dataKey="title" hide />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar
                      dataKey="negative"
                      fill="#6366f1"
                      name="Negative feedback"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-text-muted">
                Counts of observed feedback, not a revenue prediction.
              </p>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-2 gap-4">
              {insights
                .filter(
                  (t) =>
                    t.title.toLowerCase().includes(query.toLowerCase()) &&
                    (view !== "Pain points" || t.negative > 0),
                )
                .map((t) => (
                  <Card key={t.id} className="p-5 space-y-3">
                    <div className="flex justify-between gap-3">
                      <h2 className="font-semibold">{t.title}</h2>
                      <span className="text-xs text-brand">
                        {t.severity} severity
                      </span>
                    </div>
                    <p className="text-xs text-text-muted">
                      {t.evidence.length} mentions · {t.negative} negative ·
                      Simulated theme grouping
                    </p>
                    <details>
                      <summary className="cursor-pointer text-sm">
                        Customer evidence
                      </summary>
                      {t.evidence.map((f) => (
                        <blockquote
                          key={f.id}
                          className="mt-3 border-l-2 border-brand pl-3 text-sm"
                        >
                          {f.content}
                          <footer className="text-xs text-text-muted mt-1">
                            {f.customerName} · {f.id}
                          </footer>
                        </blockquote>
                      ))}
                    </details>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        setEditing({
                          ...newFeature(
                            t.title,
                            t.category,
                            t.evidence.map((f) => f.id),
                          ),
                          description: t.evidence[0]?.content || "",
                        })
                      }
                    >
                      Create feature from insight
                    </Button>
                  </Card>
                ))}
            </div>
          )}
        </>
      ) : (
        <>
          <Tabs
            values={
              mode === "features"
                ? ["Requests", "Clusters"]
                : ["RICE", "MoSCoW", "Value vs Effort", "Impact analysis"]
            }
            value={mode === "features" && view === "RICE" ? "Requests" : view}
            onChange={setView}
          />
          {view === "MoSCoW" ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {["Must", "Should", "Could", "Won’t"].map((priority) => (
                <Card key={priority} className="p-4 space-y-3">
                  <h2 className="font-semibold">
                    {priority} ·{" "}
                    {features.filter((f) => f.moscow === priority).length}
                  </h2>
                  {features
                    .filter((f) => f.moscow === priority)
                    .map((f) => (
                      <div
                        key={f.id}
                        className="border-t border-border-base pt-3 space-y-2"
                      >
                        <p className="text-sm">{f.title}</p>
                        <Select
                          label={`Priority: ${f.title}`}
                          value={f.moscow}
                          onChange={(v) => state.save({ ...f, moscow: v })}
                          options={["Must", "Should", "Could", "Won’t"]}
                        />
                      </div>
                    ))}
                </Card>
              ))}
            </div>
          ) : view === "Clusters" ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {clusterFeatures(features).map((c) => (
                <Card key={c.category} className="p-5">
                  <h2 className="font-semibold">{c.category}</h2>
                  <p className="text-xs text-text-muted my-2">
                    Simulated category clustering · {c.items.length} requests
                  </p>
                  {c.items.map((f) => (
                    <p className="text-sm py-2" key={f.id}>
                      {f.title}
                    </p>
                  ))}
                </Card>
              ))}
            </div>
          ) : view === "Value vs Effort" ? (
            <Card className="p-5">
              <h2>Value vs Effort Matrix</h2>
              <p className="text-xs text-text-muted">
                Left / high = quick wins; right / high = strategic investments.
                Values are estimates.
              </p>
              <div className="h-80">
                <ResponsiveContainer>
                  <ScatterChart
                    margin={{ top: 20, right: 20, bottom: 25, left: 15 }}
                  >
                    <CartesianGrid />
                    <ReferenceLine
                      x={3}
                      stroke="#94a3b8"
                      strokeDasharray="4 4"
                    />
                    <ReferenceLine
                      y={2}
                      stroke="#94a3b8"
                      strokeDasharray="4 4"
                    />
                    <XAxis
                      type="number"
                      dataKey="effort"
                      name="Effort"
                      label={{
                        value: "Effort (person-months)",
                        position: "bottom",
                      }}
                    />
                    <YAxis type="number" dataKey="impact" name="Impact" />
                    <Tooltip
                      cursor={{ strokeDasharray: "3 3" }}
                      content={({ active, payload }) =>
                        active && payload?.length ? (
                          <div className="bg-surface p-3 border border-border-base">
                            {payload[0].payload.title}
                            <p>
                              Impact {payload[0].payload.impact} / Effort{" "}
                              {payload[0].payload.effort}
                            </p>
                          </div>
                        ) : null
                      }
                    />
                    <Scatter data={features} fill="#6366f1" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </Card>
          ) : view === "Impact analysis" ? (
            <Card className="p-5">
              <h2>Estimated reach by feature</h2>
              <div className="h-72">
                <ResponsiveContainer>
                  <BarChart data={features}>
                    <XAxis dataKey="title" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="reach" fill="#6366f1" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs">
                Planning estimates only; validate against actual customer
                telemetry.
              </p>
            </Card>
          ) : (
            <Card
              className="overflow-x-auto"
              tabIndex={0}
              aria-label="Feature requests table"
            >
              <p className="sm:hidden text-xs text-text-muted px-4 pt-3">
                Scroll horizontally to see scores and actions.
              </p>
              <table className="studio-table min-w-[720px]">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Demand</th>
                    <th>RICE score</th>
                    <th>MoSCoW</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[...features]
                    .sort((a, b) => rice(b) - rice(a))
                    .map((f) => (
                      <tr key={f.id}>
                        <td className="min-w-48">
                          <strong>{f.title}</strong>
                          <p className="text-text-muted mt-1">{f.category}</p>
                        </td>
                        <td>{f.evidenceIds.length} linked</td>
                        <td>{rice(f)}</td>
                        <td>{f.moscow}</td>
                        <td>
                          <div className="flex flex-wrap gap-2">
                            <Button
                              size="xs"
                              variant="secondary"
                              onClick={() => setEditing(f)}
                            >
                              Edit scores
                            </Button>
                            <ConfirmDelete
                              onDelete={() => state.remove(f.id)}
                            />
                            <Link
                              className="text-brand"
                              to={`../prds?feature=${f.id}`}
                            >
                              Create PRD
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {!features.length && <Empty />}
            </Card>
          )}
        </>
      )}
    </Page>
  );
}
