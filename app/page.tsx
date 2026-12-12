import { Suspense } from "react";

import { ShowGrid } from "@/components/show-grid";
import { ShowGridSkeleton } from "@/components/show-grid-skeleton";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-brand-yellow">TV Shows</h1>
      <main className="flex-1">
        <Suspense fallback={<ShowGridSkeleton />}>
          <ShowGrid />
        </Suspense>
      </main>
      <footer className="text-sm text-muted-foreground">
        Data from{" "}
        <a
          href="https://www.tvmaze.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          TVmaze
        </a>
      </footer>
    </div>
  );
}
