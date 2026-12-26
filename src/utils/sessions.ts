import fallback from "../data/sessions.json";

type Session = (typeof fallback)[number];

export async function getSessions(): Promise<Session[]> {
  try {
    const response = await fetch("https://sessionize.com/api/speaker/json/d4m9fc7xg4", {
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    if (!response.body) throw new Error("Missing Sessionize body");
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let size = 0;
    let body = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 512 * 1024) {
        await reader.cancel();
        throw new Error("Sessionize feed exceeds 512 KiB");
      }
      body += decoder.decode(value, { stream: true });
    }
    const { sessions } = JSON.parse(body + decoder.decode());
    if (!Array.isArray(sessions) || sessions.length < 1 || sessions.length > 100 ||
      !sessions.every(s => Number.isSafeInteger(s?.id) && s.id > 0 &&
        typeof s.title === "string" && s.title.trim() && s.title.length <= 300 &&
        typeof s.description === "string" && s.description.length <= 16000) ||
      new Set(sessions.map(s => s.id)).size !== sessions.length
    ) throw new Error("Invalid session data");
    return sessions;
  } catch (error) {
    // Avoid logging untrusted response text from JSON parsing failures.
    const reason = error instanceof SyntaxError ? "Malformed JSON"
      : error instanceof Error ? (error.name + " — " + error.message).replace(/\s+/g, " ").slice(0, 160)
      : "Unknown feed error";
    console.warn("::warning::Using the checked-in Sessionize snapshot. " + reason.replaceAll("%", "%25"));
    return fallback;
  }
}

// Render plain text and bullet lists without interpreting remote HTML.
export function paragraphs(description: string) {
  return description.trim().split(/\r?\n\s*\r?\n/).map(block => {
    const lines = block.trim().split(/\r?\n/);
    return lines.every(line => /^\s*[*-]\s+/.test(line))
      ? lines.map(line => line.replace(/^\s*[*-]\s+/, ""))
      : block;
  });
}
