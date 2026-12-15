// Client-side TVmaze helpers for the show details dialog.
// Keep this file free of server-only imports (next/cache), because a client
// component imports it.

const TVMAZE_API_URL = "https://api.tvmaze.com";
const REQUEST_TIMEOUT_MS = 30_000;

export type ShowDetails = {
  id: number;
  name: string;
  url?: string | null;
  genres?: string[] | null;
  status?: string | null;
  premiered?: string | null;
  ended?: string | null;
  runtime?: number | null;
  averageRuntime?: number | null;
  rating?: { average?: number | null } | null;
  network?: { name?: string | null; country?: { name?: string | null } | null } | null;
  webChannel?: { name?: string | null } | null;
  image?: { medium?: string | null; original?: string | null } | null;
  summary?: string | null;
  _embedded?: {
    cast?: Array<{
      person?: { id?: number; name?: string | null } | null;
      character?: { id?: number; name?: string | null } | null;
    }> | null;
  } | null;
};

export async function fetchShowDetails(
  id: number,
  signal: AbortSignal,
): Promise<ShowDetails> {
  // One controller aborted by the caller's signal or by the timeout.
  // AbortSignal.any is not used: it needs Safari 17.4+ / Chrome 116+,
  // older than the browsers Next.js 16 supports.
  const controller = new AbortController();
  const abort = () => controller.abort(signal.reason);
  if (signal.aborted) abort();
  signal.addEventListener("abort", abort);
  const timer = setTimeout(
    () => controller.abort(new DOMException("Request timed out", "TimeoutError")),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const response = await fetch(`${TVMAZE_API_URL}/shows/${id}?embed=cast`, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`TVmaze show request failed with status ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", abort);
  }
}

// Turns TVmaze summary HTML into plain text: one blank line between
// paragraphs, other tags dropped, entities decoded. Browser only (DOMParser).
export function stripHtml(html: string): string {
  // Collapse source whitespace first, so raw newlines inside a paragraph
  // do not become line breaks (the text is rendered with pre-line).
  const withBreaks = html
    .replace(/\s+/g, " ")
    .replace(/<\/p>\s*/gi, "</p>\n\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const document = new DOMParser().parseFromString(withBreaks, "text/html");
  return (document.body.textContent ?? "").trim();
}
