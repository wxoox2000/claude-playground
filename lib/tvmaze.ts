import { cacheLife } from "next/cache";

const TVMAZE_API_URL = "https://api.tvmaze.com";
const SHOWS_COUNT = 20;

export type Show = {
  id: number;
  name: string;
  premiered: string | null;
  rating?: { average?: number | null } | null;
  image: { medium?: string | null; original?: string | null } | null;
};

export async function getShows(): Promise<Show[]> {
  "use cache";
  cacheLife({ revalidate: 3600 });

  const response = await fetch(`${TVMAZE_API_URL}/shows?page=0`, {
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    throw new Error(`TVmaze request failed with status ${response.status}`);
  }

  const shows: Show[] = await response.json();
  return shows.slice(0, SHOWS_COUNT);
}

type SearchResult = { score: number; show: Show };

// Trims the query and collapses runs of whitespace into one space.
export function normalizeQuery(query: string): string {
  return query.trim().replace(/\s+/g, " ");
}

// Normalizes the query before the cached call, so "Girls", "girls " and
// "GIRLS" share one cache entry and one TVmaze request.
export async function searchShows(query: string): Promise<Show[]> {
  return searchShowsCached(normalizeQuery(query).toLowerCase());
}

async function searchShowsCached(query: string): Promise<Show[]> {
  "use cache";
  cacheLife({ revalidate: 600 });

  const response = await fetch(
    `${TVMAZE_API_URL}/search/shows?q=${encodeURIComponent(query)}`,
    { signal: AbortSignal.timeout(30_000) },
  );

  if (!response.ok) {
    throw new Error(`TVmaze search failed with status ${response.status}`);
  }

  const results: SearchResult[] = await response.json();
  return results.map((result) => result.show);
}
