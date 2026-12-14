import { Suspense } from "react";

import { SearchForm } from "@/components/search-form";
import { ShowGrid } from "@/components/show-grid";
import { ShowGridSkeleton } from "@/components/show-grid-skeleton";
import { normalizeQuery } from "@/lib/tvmaze";

type SearchParams = PageProps<"/">["searchParams"];

async function getQuery(searchParams: SearchParams): Promise<string> {
  const { q } = await searchParams;
  const value = Array.isArray(q) ? q[0] : q;
  return normalizeQuery(value ?? "");
}

async function Catalog({ searchParams }: { searchParams: SearchParams }) {
  const query = await getQuery(searchParams);
  return (
    <Suspense key={query} fallback={<ShowGridSkeleton />}>
      <ShowGrid query={query || undefined} />
    </Suspense>
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-brand-yellow">TV Shows</h1>
      <SearchForm />
      <main className="flex-1">
        <Suspense fallback={<ShowGridSkeleton />}>
          <Catalog searchParams={searchParams} />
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
