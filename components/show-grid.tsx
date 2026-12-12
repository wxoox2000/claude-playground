import { connection } from "next/server";

import { ShowCard } from "@/components/show-card";
import { LoadErrorAlert } from "@/components/load-error-alert";
import { getShows, type Show } from "@/lib/tvmaze";

export const GRID_CLASS_NAME =
  "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

export async function ShowGrid() {
  await connection();

  let shows: Show[];
  try {
    shows = await getShows();
  } catch (error) {
    console.error(error);
    return <LoadErrorAlert />;
  }

  return (
    <div className={GRID_CLASS_NAME}>
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </div>
  );
}
