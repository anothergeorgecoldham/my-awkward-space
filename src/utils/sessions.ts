import fallback from "../data/sessions.json";

type Session = (typeof fallback)[number];

export async function getSessions(): Promise<Session[]> {
  try {
    const response = await fetch("https://sessionize.com/api/speaker/json/d4m9fc7xg4", {
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const { sessions } = await response.json();
    if (!Array.isArray(sessions) || !sessions.length || !sessions.every(s =>
      Number.isInteger(s?.id) && typeof s.title === "string" && s.title.trim() &&
      typeof s.description === "string"
    )) throw new Error("Invalid session data");
    return sessions;
  } catch (error) {
    console.warn("Using the checked-in Sessionize snapshot", error);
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
