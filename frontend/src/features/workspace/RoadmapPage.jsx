import React, { useState } from "react";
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
import { statuses, timeline, csv } from "../../domain/roadmap";
export default function RoadmapPage() {
  const state = useCollection("roadmap"),
    features = useCollection("features"),
    milestones = useCollection("milestones");
  const [view, setView] = useState("Timeline"),
    [draft, setDraft] = useState(null),
    [milestone, setMilestone] = useState(null),
    [suggestions, setSuggestions] = useState([]),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState("All");
  const items = state.items.filter(
    (i) =>
      i.title.toLowerCase().includes(query.toLowerCase()) &&
      (status === "All" || status === i.status),
  );
  const chart = timeline(items);
  const begin = (f) =>
    setDraft({
      title: f?.title || "",
      featureId: f?.id || "",
      owner: "",
      start: new Date().toISOString().slice(0, 10),
      end: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
      status: "Planned",
      milestoneId: "",
    });
  const field = (k, v) => setDraft({ ...draft, [k]: v });
  const itemCard = (i) => (
    <Card className="p-4 space-y-3" key={i.id}>
      <h3 className="text-sm font-semibold">{i.title}</h3>
      <p className="text-xs text-text-muted">
        {i.owner || "Unassigned"} · {i.start} → {i.end}
      </p>
      <p className="text-xs">
        {milestones.items.find((m) => m.id === i.milestoneId)?.title ||
          "No milestone"}
      </p>
      <Select
        label={`Status: ${i.title}`}
        value={i.status}
        onChange={(v) => state.save({ ...i, status: v })}
        options={statuses}
      />
      <Button size="xs" variant="secondary" onClick={() => setDraft(i)}>
        Edit item
      </Button>
      <ConfirmDelete onDelete={() => state.remove(i.id)} />
    </Card>
  );
  return (
    <Page
      title="Product Roadmap"
      description="Connect prioritized features to delivery owners, dates and milestones."
    >
      <Status state={state} />
      <Status state={milestones} />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => begin()}>Schedule feature</Button>
        <Button
          variant="secondary"
          onClick={() => setMilestone({ title: "", date: "", description: "" })}
        >
          New milestone
        </Button>
        <Button
          variant="secondary"
          disabled={state.busy}
          onClick={() =>
            state.run(async () =>
              setSuggestions(
                (
                  await productService.generate(
                    state.workspaceId,
                    "roadmap",
                    {},
                  )
                ).items,
              ),
            )
          }
        >
          Recommend roadmap
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            download(
              "roadmap.csv",
              csv([
                ["Feature", "Owner", "Start", "End", "Status"],
                ...items.map((i) => [
                  i.title,
                  i.owner,
                  i.start,
                  i.end,
                  i.status,
                ]),
              ]),
              "text/csv",
            )
          }
        >
          Export CSV
        </Button>
      </div>
      {!!suggestions.length && (
        <Card className="p-5 space-y-3">
          <h2 className="font-semibold">
            Simulated recommendations — review before scheduling
          </h2>
          {suggestions.map((s) => (
            <div
              key={s.featureId}
              className="flex flex-wrap gap-3 justify-between border-b border-border-base pb-3"
            >
              <div>
                <p className="text-sm">{s.title}</p>
                <p className="text-xs text-text-muted">{s.reason}</p>
              </div>
              <Button
                size="sm"
                onClick={() => begin({ id: s.featureId, title: s.title })}
              >
                Review suggestion
              </Button>
            </div>
          ))}
        </Card>
      )}
      {draft && (
        <Card className="p-5">
          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (await state.save(draft)) {
                setDraft(null);
                setSuggestions([]);
              }
            }}
          >
            <h2 className="font-semibold">Roadmap item</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Select
                label="Feature"
                value={draft.featureId}
                onChange={(id) => {
                  const f = features.items.find((x) => x.id === id);
                  setDraft({ ...draft, featureId: id, title: f?.title || "" });
                }}
                options={[
                  { value: "", label: "Select a feature" },
                  ...features.items.map((f) => ({
                    value: f.id,
                    label: f.title,
                  })),
                ]}
              />
              <Field
                label="Title"
                required
                value={draft.title}
                onChange={(e) => field("title", e.target.value)}
              />
              <Field
                label="Owner"
                value={draft.owner}
                onChange={(e) => field("owner", e.target.value)}
              />
              <Select
                label="Delivery status"
                value={draft.status}
                onChange={(v) => field("status", v)}
                options={statuses}
              />
              <Field
                label="Start date"
                type="date"
                required
                value={draft.start}
                onChange={(e) => field("start", e.target.value)}
              />
              <Field
                label="End date"
                type="date"
                min={draft.start}
                required
                value={draft.end}
                onChange={(e) => field("end", e.target.value)}
              />
              <Select
                label="Milestone"
                value={draft.milestoneId}
                onChange={(v) => field("milestoneId", v)}
                options={[
                  { value: "", label: "No milestone" },
                  ...milestones.items.map((m) => ({
                    value: m.id,
                    label: m.title,
                  })),
                ]}
              />
            </div>
            <Button type="submit" disabled={state.busy || !draft.featureId}>
              Save roadmap item
            </Button>{" "}
            <Button variant="secondary" onClick={() => setDraft(null)}>
              Cancel
            </Button>
          </form>
        </Card>
      )}
      {milestone && (
        <Card className="p-5">
          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (await milestones.save(milestone)) setMilestone(null);
            }}
          >
            <Field
              label="Milestone name"
              required
              value={milestone.title}
              onChange={(e) =>
                setMilestone({ ...milestone, title: e.target.value })
              }
            />
            <Field
              label="Milestone date"
              type="date"
              required
              value={milestone.date}
              onChange={(e) =>
                setMilestone({ ...milestone, date: e.target.value })
              }
            />
            <Field
              label="Success criteria"
              value={milestone.description}
              onChange={(e) =>
                setMilestone({ ...milestone, description: e.target.value })
              }
            />
            <Button type="submit">Save milestone</Button>{" "}
            <Button variant="secondary" onClick={() => setMilestone(null)}>
              Cancel
            </Button>
          </form>
        </Card>
      )}
      <div className="grid sm:grid-cols-2 gap-3">
        <Field
          label="Search roadmap"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select
          label="Filter status"
          value={status}
          onChange={setStatus}
          options={["All", ...statuses]}
        />
      </div>
      <Tabs
        values={["Timeline", "Kanban", "List", "Milestones"]}
        value={view}
        onChange={setView}
      />
      {view === "Milestones" ? (
        <div className="grid sm:grid-cols-2 gap-3">
          {milestones.items.map((m) => (
            <Card key={m.id} className="p-5 space-y-3">
              <h2>{m.title}</h2>
              <p className="text-sm">
                {m.date} · {m.description}
              </p>
              <p className="text-xs">
                {state.items.filter((i) => i.milestoneId === m.id).length}{" "}
                linked items
              </p>
              <Button size="sm" onClick={() => setMilestone(m)}>
                Edit milestone
              </Button>
              <ConfirmDelete onDelete={() => milestones.remove(m.id)} />
            </Card>
          ))}
          {!milestones.items.length && <Empty>No milestones yet.</Empty>}
        </div>
      ) : view === "Kanban" ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {statuses.map((s) => (
            <div
              key={s}
              className="space-y-3 rounded-xl bg-surface-elevated/60 p-3"
            >
              <h2 className="text-sm font-semibold">
                {s} · {items.filter((i) => i.status === s).length}
              </h2>
              {items.filter((i) => i.status === s).map(itemCard)}
            </div>
          ))}
        </div>
      ) : view === "Timeline" ? (
        <Card className="p-5 space-y-4">
          <div className="flex justify-between text-xs text-text-muted">
            <span>{new Date(chart.min).toLocaleDateString()}</span>
            <span>{new Date(chart.max).toLocaleDateString()}</span>
          </div>
          {chart.bars.map((i) => (
            <div key={i.id}>
              <button
                className="text-sm text-brand text-left cursor-pointer"
                onClick={() => setDraft(i)}
              >
                {i.title} · {i.status}
              </button>
              <p className="text-xs text-text-muted mb-2">
                {i.start} — {i.end}
              </p>
              <div className="h-5 bg-surface-elevated rounded overflow-hidden">
                <div
                  className="h-full bg-brand rounded"
                  style={{ marginLeft: `${i.left}%`, width: `${i.width}%` }}
                />
              </div>
            </div>
          ))}
          {!items.length && (
            <Empty>Schedule a feature to start your timeline.</Empty>
          )}
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {items.map(itemCard)}
          {!items.length && <Empty />}
        </div>
      )}
    </Page>
  );
}
