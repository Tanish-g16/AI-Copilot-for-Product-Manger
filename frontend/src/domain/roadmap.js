export const statuses = ["Planned", "In Progress", "In Review", "Released"];
export function validateRoadmap(item) {
  if (!item.title?.trim() || !item.featureId)
    throw new Error("Select a feature and enter a title.");
  if (
    !item.start ||
    !item.end ||
    !Number.isFinite(Date.parse(item.start)) ||
    !Number.isFinite(Date.parse(item.end)) ||
    item.end < item.start
  )
    throw new Error("End date must be on or after start date.");
  if (!statuses.includes(item.status))
    throw new Error("Invalid delivery status.");
  return item;
}
export function csv(rows) {
  const safe = (v) => {
    let s = String(v ?? "");
    if (/^[\s]*[=+@-]/.test(s)) s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  return rows.map((r) => r.map(safe).join(",")).join("\r\n");
}
export function timeline(items) {
  const dates = items
    .flatMap((i) => [Date.parse(i.start), Date.parse(i.end)])
    .filter(Number.isFinite);
  const min = dates.length ? Math.min(...dates) : Date.now();
  const max = dates.length ? Math.max(...dates) : min;
  const span = Math.max(86400000, max - min);
  return {
    min,
    max,
    bars: items.map((i) => ({
      ...i,
      left: Math.max(0, ((Date.parse(i.start) - min) / span) * 100),
      width: Math.max(
        1,
        ((Date.parse(i.end) - Date.parse(i.start)) / span) * 100,
      ),
    })),
  };
}
