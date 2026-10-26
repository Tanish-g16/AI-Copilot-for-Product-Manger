import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  Page,
  Card,
  Button,
  Field,
  Status,
  Empty,
  ConfirmDelete,
  useCollection,
  download,
} from "./shared";
import { productService } from "../../services/productService";
import { csv, statuses } from "../../domain/roadmap";
export default function ReportsPage() {
  const state = useCollection("reports"),
    roadmap = useCollection("roadmap"),
    features = useCollection("features");
  const [title, setTitle] = useState("Executive product summary"),
    [selected, setSelected] = useState(null);
  return (
    <Page
      title="Reports & Executive Intelligence"
      description="Review current delivery health and save point-in-time stakeholder summaries."
    >
      <Status state={state} />
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          ["Feature opportunities", features.items.length],
          ["Scheduled features", roadmap.items.length],
          [
            "Released",
            roadmap.items.filter((i) => i.status === "Released").length,
          ],
        ].map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-xs text-text-muted">{label}</p>
            <p className="text-3xl font-semibold mt-2">{value}</p>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h2 className="font-semibold">Delivery status</h2>
        <div className="h-60">
          <ResponsiveContainer>
            <BarChart
              data={statuses.map((status) => ({
                status,
                count: roadmap.items.filter((i) => i.status === status).length,
              }))}
            >
              <XAxis dataKey="status" interval={0} tick={{ fontSize: 10 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card className="p-5">
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            state.run(async () => {
              const report = await productService.generate(
                state.workspaceId,
                "reports",
                { title },
              );
              setSelected(
                await productService.save(state.workspaceId, "reports", report),
              );
            });
          }}
        >
          <div className="min-w-0 w-full sm:flex-1 sm:w-auto">
            <Field
              label="Report title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={state.busy}>
            Generate executive summary
          </Button>
        </form>
      </Card>
      <div className="grid lg:grid-cols-[250px_1fr] gap-4">
        <Card className="p-4 space-y-4">
          {state.items.map((r) => (
            <div key={r.id}>
              <button
                className="text-brand text-sm cursor-pointer text-left"
                onClick={() => setSelected(r)}
              >
                {r.title}
              </button>
              <p className="text-xs text-text-muted">
                {new Date(r.updatedAt).toLocaleString()}
              </p>
              <ConfirmDelete
                onDelete={async () => {
                  if (await state.remove(r.id)) setSelected(null);
                }}
              />
            </div>
          ))}
          {!state.items.length && <Empty>No saved reports.</Empty>}
        </Card>
        {selected ? (
          <Card className="p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                onClick={() => download("executive-summary.md", selected.body)}
              >
                Export Markdown
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  download(
                    "report-metrics.csv",
                    csv([
                      ["Metric", "Count"],
                      ...Object.entries(selected.counts),
                    ]),
                    "text/csv",
                  )
                }
              >
                Export CSV
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => window.print()}
              >
                Print / PDF
              </Button>
            </div>
            <article className="print-document whitespace-pre-wrap break-words text-sm leading-7">
              {selected.body}
            </article>
          </Card>
        ) : (
          <Card>
            <Empty>Generate or select a report.</Empty>
          </Card>
        )}
      </div>
    </Page>
  );
}
