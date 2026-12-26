// Site dates are calendar dates in Perth. Fail closed on missing or malformed metadata.
export function calendarDate(date) {
  if (date instanceof Date && Number.isFinite(date.valueOf())) date = date.toISOString();
  if (typeof date === "string") date = date.replace(/T00:00:00\.000Z$/, "");
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";
  const parsed = new Date(date);
  return Number.isFinite(parsed.valueOf()) && parsed.toISOString().startsWith(date)
    ? date : "";
}

export function publishable({ draft, date }, now = new Date()) {
  const day = calendarDate(date);
  return draft === false && day !== "" && day <= now.toLocaleDateString("sv-SE", { timeZone: "Australia/Perth" });
}
