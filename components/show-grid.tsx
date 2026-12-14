import { connection } from "next/server";

import { ShowCard } from "@/components/show-card";
import { LoadErrorAlert } from "@/components/load-error-alert";
import { getShows, searchShows, type Show } from "@/lib/tvmaze";

export const GRID_CLASS_NAME =
  "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

export async function ShowGrid({ query }: { query?: string }) {
  await connection();

  let shows: Show[];
  try {
    shows = query ? await searchShows(query) : await getShows();
  } catch (error) {
    console.error(error);
    return query ? (
      <LoadErrorAlert message="Could not search shows. Please try again later." />
    ) : (
      <LoadErrorAlert />
    );
  }

  if (query && shows.length === 0) {
    return (
      <p className="text-muted-foreground">
        No shows found for &quot;{query}&quot;.
      </p>
    );
  }

  return (
    <div className={GRID_CLASS_NAME}>
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </div>
  );
}
