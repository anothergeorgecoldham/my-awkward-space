// Site dates are calendar dates in Perth. Fail closed on missing or malformed metadata.
export function publishable({ draft, date }, now = new Date()) {
  if (typeof date === "string") date = date.replace(/T00:00:00\.000Z$/, "");
  if (draft !== false || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date);
  return Number.isFinite(parsed.valueOf()) && parsed.toISOString().startsWith(date)
    && date <= now.toLocaleDateString("sv-SE", { timeZone: "Australia/Perth" });
}
