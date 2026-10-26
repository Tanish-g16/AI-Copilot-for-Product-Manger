import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Page,
  Card,
  Button,
  Field,
  Select,
  Status,
  Empty,
  ConfirmDelete,
  useCollection,
} from "./shared";
import { productService } from "../../services/productService";
export default function CopilotPage() {
  const state = useCollection("conversations");
  const [active, setActive] = useState(""),
    [prompt, setPrompt] = useState(""),
    [context, setContext] = useState("features");
  const conversation = state.items.find((c) => c.id === active);
  const send = () =>
    state.run(async () => {
      const text = prompt.trim();
      if (!text) return;
      const response = await productService.generate(
        state.workspaceId,
        "copilot",
        { prompt: text, context },
      );
      const saved = await productService.save(
        state.workspaceId,
        "conversations",
        {
          ...conversation,
          title: conversation?.title || text.slice(0, 70),
          context,
          messages: [
            ...(conversation?.messages || []),
            { role: "user", content: text },
            response,
          ],
        },
      );
      setActive(saved.id);
      setPrompt("");
    });
  return (
    <Page
      title="AI Product Copilot"
      description="Explore product decisions with workspace context and traceable responses."
    >
      <Status state={state} />
      <div className="grid lg:grid-cols-[250px_1fr] gap-5">
        <Card className="p-4 space-y-3">
          <Button
            onClick={() => {
              setActive("");
              setPrompt("");
            }}
          >
            New conversation
          </Button>
          <h2 className="text-sm font-semibold">Conversation history</h2>
          {state.items.map((c) => (
            <div key={c.id} className="border-b border-border-base pb-3">
              <button
                className="text-left text-sm text-brand cursor-pointer"
                onClick={() => {
                  setActive(c.id);
                  setContext(c.context);
                }}
              >
                {c.title}
              </button>
              <ConfirmDelete
                onDelete={async () => {
                  if (await state.remove(c.id)) setActive("");
                }}
              />
            </div>
          ))}
        </Card>
        <Card className="p-5 space-y-4">
          <Select
            label="Chat context"
            value={context}
            onChange={setContext}
            options={["features", "prds", "stories", "roadmap"]}
          />
          <div className="space-y-4 min-h-60" role="log" aria-live="polite">
            {!conversation && (
              <Empty>
                Choose a context and ask about priorities, scope or delivery.
              </Empty>
            )}
            {conversation?.messages.map((m, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl ${m.role === "user" ? "bg-surface-elevated" : "bg-brand-subtle"}`}
              >
                <p className="text-xs font-semibold mb-2">
                  {m.role === "user"
                    ? "You"
                    : m.simulated
                      ? "Copilot · Simulated response"
                      : "Copilot"}
                </p>
                <p className="whitespace-pre-wrap break-words text-sm leading-6">
                  {m.content}
                </p>
                {m.sources?.map((s) => (
                  <Link
                    key={s.id}
                    className="text-xs text-brand underline"
                    to={`../${s.module}`}
                  >
                    Source: {s.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {["What should we prioritize?", "What needs review?"].map((q) => (
              <Button
                key={q}
                size="xs"
                variant="secondary"
                onClick={() => setPrompt(q)}
              >
                {q}
              </Button>
            ))}
          </div>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <Field label="Message">
              <textarea
                required
                maxLength={4000}
                className="studio-input"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </Field>
            <Button
              type="submit"
              disabled={state.busy || !prompt.trim()}
              isLoading={state.busy}
            >
              Send message
            </Button>
          </form>
        </Card>
      </div>
    </Page>
  );
}
