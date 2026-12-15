"use client";

import Form from "next/form";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Reads `?q=` from the URL. It is inside its own Suspense boundary, so the
// input itself stays in the static shell and is never replaced by a fallback.
function UrlQuerySync({ onUrlQuery }: { onUrlQuery: (query: string) => void }) {
  const urlQuery = useSearchParams().get("q") ?? "";

  useEffect(() => {
    onUrlQuery(urlQuery);
  }, [urlQuery, onUrlQuery]);

  return null;
}

export function SearchForm() {
  const [value, setValue] = useState("");
  // The `?q=` value the input already matches: the last one read from the URL
  // or the last one the user submitted. `null` until the URL is read.
  const [syncedQuery, setSyncedQuery] = useState<string | null>(null);
  // True when the user has typed since the last submit.
  const [isDirty, setIsDirty] = useState(false);

  // Keep the input in step with the URL (first load, back/forward), but never
  // overwrite text the user is still typing.
  const handleUrlQuery = (urlQuery: string) => {
    if (urlQuery === syncedQuery) return;
    setSyncedQuery(urlQuery);
    if (!isDirty) setValue(urlQuery);
  };

  return (
    <Form
      action=""
      className="flex max-w-md gap-2"
      onSubmit={() => {
        setSyncedQuery(value);
        setIsDirty(false);
      }}
    >
      <Suspense fallback={null}>
        <UrlQuerySync onUrlQuery={handleUrlQuery} />
      </Suspense>
      <Input
        name="q"
        type="search"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setIsDirty(true);
        }}
        placeholder="Search by title"
        aria-label="Search shows by title"
        className="duration-200 light:border-foreground focus-visible:border-brand-yellow focus-visible:ring-brand-yellow/50"
      />
      <Button
        type="submit"
        className="border-foreground duration-200 hover:bg-brand-yellow hover:text-brand-black active:bg-brand-yellow active:text-brand-black"
      >
        Search
      </Button>
    </Form>
  );
}
