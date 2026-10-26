import React, { useEffect, useState, useId } from "react";
import { useParams } from "react-router-dom";
import { productService, MOCK_MODE } from "../../services/productService";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
export { Button, Card };
export function Field({ label, children, ...props }) {
  const id = useId();
  return (
    <div className="block text-xs font-medium space-y-1.5">
      <label htmlFor={id}>{label}</label>
      {children ? (
        React.cloneElement(children, { id })
      ) : (
        <input id={id} className="studio-input" {...props} />
      )}
    </div>
  );
}
export function Select({ label, value, onChange, options }) {
  return (
    <Field label={label}>
      <select
        className="studio-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    </Field>
  );
}
export function Page({ title, description, children }) {
  return (
    <section className="space-y-5 min-w-0">
      <div>
        <p className="text-xs font-semibold text-brand uppercase tracking-widest mb-2">
          Product workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-text-muted mt-2">{description}</p>
      </div>
      <div className="rounded-lg border border-brand/20 bg-brand-subtle px-4 py-2 text-xs">
        {MOCK_MODE
          ? "Demo mode · All AI outputs are simulated. Data is saved in this browser per workspace."
          : "Connected API mode · Responses provided by your backend."}
      </div>
      {children}
    </section>
  );
}
export function useCollection(collection) {
  const { workspaceId } = useParams();
  const [items, setItems] = useState([]),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false);
  const refresh = async () => {
    const data = await productService.list(workspaceId, collection);
    setItems(data);
  };
  useEffect(() => {
    let live = true;
    setItems([]);
    setLoading(true);
    setError("");
    productService
      .list(workspaceId, collection)
      .then((x) => {
        if (live) setItems(x);
      })
      .catch((e) => {
        if (live) setError(e.message);
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [workspaceId, collection]);
  const run = async (fn) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      await refresh();
      return true;
    } catch (e) {
      setError(e.message || "Action failed. Please retry.");
      return false;
    } finally {
      setBusy(false);
    }
  };
  return {
    workspaceId,
    items,
    error,
    loading,
    busy,
    run,
    refresh,
    save: (item) =>
      run(() => productService.save(workspaceId, collection, item)),
    remove: (id) =>
      run(() => productService.remove(workspaceId, collection, id)),
  };
}
export function Status({ state }) {
  return (
    <>
      {state.loading && <p role="status">Loading workspace…</p>}
      {state.error && (
        <p role="alert" className="text-error bg-error/10 p-3 rounded-lg">
          {state.error}
        </p>
      )}
    </>
  );
}
export function Empty({
  children = "No records yet. Create one to get started.",
}) {
  return <p className="p-8 text-center text-sm text-text-muted">{children}</p>;
}
export function Tabs({ values, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="View options">
      {values.map((v) => (
        <Button
          key={v}
          variant={v === value ? "primary" : "secondary"}
          size="sm"
          aria-pressed={v === value}
          onClick={() => onChange(v)}
        >
          {v}
        </Button>
      ))}
    </div>
  );
}
export function download(name, text, type = "text/markdown") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function ConfirmDelete({ onDelete, label = "Delete" }) {
  const [confirm, setConfirm] = useState(false);
  return confirm ? (
    <span className="inline-flex gap-2">
      <Button
        size="xs"
        variant="danger"
        onClick={async () => {
          await onDelete();
          setConfirm(false);
        }}
      >
        Confirm delete
      </Button>
      <Button size="xs" variant="ghost" onClick={() => setConfirm(false)}>
        Cancel
      </Button>
    </span>
  ) : (
    <Button variant="ghost" size="xs" onClick={() => setConfirm(true)}>
      {label}
    </Button>
  );
}
