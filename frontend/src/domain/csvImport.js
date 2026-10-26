// RFC 4180-style quoted fields, escaped quotes, CRLF and embedded newlines.
export function parseFeedbackCsv(text) {
  if (text.length > 5 * 1024 * 1024) throw new Error("CSV limit is 5 MB.");
  text = text.replace(/^\uFEFF/, "");
  let rows = [],
    row = [],
    cell = "",
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (quoted && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (quoted || !cell) quoted = !quoted;
      else throw new Error("Unexpected quote in CSV.");
    } else if (ch === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some((v) => v.trim())) rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (quoted) throw new Error("Unclosed quoted field.");
  row.push(cell);
  if (row.some((v) => v.trim())) rows.push(row);
  if (rows.length < 2)
    throw new Error("CSV must contain headers and at least one row.");
  const aliases = {
    customer_name: "customerName",
    customer_email: "customerEmail",
    feedback: "content",
    created_at: "createdAt",
    associated_theme: "associatedTheme",
  };
  const allowed = [
    "customerName",
    "customerEmail",
    "company",
    "content",
    "source",
    "sentiment",
    "category",
    "priority",
    "createdAt",
    "associatedTheme",
  ];
  const headers = rows.shift().map((h) => aliases[h.trim()] || h.trim());
  if (!headers.includes("content"))
    throw new Error("Required content column is missing.");
  if (new Set(headers).size !== headers.length)
    throw new Error("Duplicate headers are not supported.");
  if (rows.length > 10000) throw new Error("Import at most 10,000 rows.");
  return rows.map((values, i) => {
    if (values.length !== headers.length)
      throw new Error(`Row ${i + 2}: column count mismatch.`);
    const record = {};
    headers.forEach((h, j) => {
      if (allowed.includes(h)) record[h] = values[j].trim();
    });
    if (!record.content) throw new Error(`Row ${i + 2}: content is required.`);
    if (
      record.sentiment &&
      !["positive", "neutral", "negative"].includes(record.sentiment)
    )
      throw new Error(`Row ${i + 2}: invalid sentiment.`);
    return record;
  });
}
