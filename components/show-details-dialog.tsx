"use client";

import { cn } from "cn";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { LoadErrorAlert } from "@/components/load-error-alert";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchShowDetails, stripHtml, type ShowDetails } from "@/lib/show-details";

const CAST_LIMIT = 8;

type DetailsState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; show: ShowDetails };

export function ShowDetailsDialog({
  showId,
  showName,
  children,
}: {
  showId: number;
  showName: string;
  children: ReactNode;
}) {
  const [state, setState] = useState<DetailsState>({ status: "idle" });
  const abortRef = useRef<AbortController | null>(null);

  // Cancel an unfinished request when the card unmounts (for example,
  // after navigation while the dialog is open).
  useEffect(() => () => abortRef.current?.abort(), []);

  function load() {
    const controller = new AbortController();
    abortRef.current = controller;
    setState({ status: "loading" });

    fetchShowDetails(showId, controller.signal)
      .then((show) => {
        if (!controller.signal.aborted) setState({ status: "success", show });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        // warn, not error: the failure is handled by the Alert, and
        // console.error would raise the Next.js dev error overlay.
        console.warn(error);
        setState({ status: "error" });
      });
  }

  function handleOpenChange(open: boolean) {
    if (open) {
      if (state.status !== "success") load();
      return;
    }
    // Closing: cancel an unfinished request, so the next open starts again.
    if (abortRef.current && state.status === "loading") {
      abortRef.current.abort();
      setState({ status: "idle" });
    }
    abortRef.current = null;
  }

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <DialogTrigger
        nativeButton={false}
        render={
          <div className="h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
        }
        aria-label={`Show details: ${showName}`}
      >
        {children}
      </DialogTrigger>
      {/* Max 70vh. The title row stays fixed; the body row takes the rest
          (minmax(0, 1fr)), so long content scrolls inside the body. */}
      <DialogContent className="max-h-[70vh] grid-rows-[auto_minmax(0,1fr)] overflow-hidden border border-foreground bg-background p-6 text-foreground ring-0 sm:max-w-3xl">
        <DialogTitle className="pr-8 text-xl font-semibold">{showName}</DialogTitle>
        {state.status === "error" ? (
          <LoadErrorAlert message="Could not load show details. Please try again later." />
        ) : state.status === "success" ? (
          <ShowDetailsBody show={state.show} />
        ) : (
          <ShowDetailsSkeleton />
        )}
      </DialogContent>
    </Dialog>
  );
}

function ShowDetailsSkeleton() {
  return (
    <div
      className="grid min-h-0 gap-6 overflow-hidden sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      aria-busy="true"
      aria-label="Loading show details"
    >
      <Skeleton className="aspect-[210/295] w-full" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-2/5" />
        <Skeleton className="mt-2 h-24 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}

function getYears(show: ShowDetails): string | null {
  const start = show.premiered?.slice(0, 4);
  if (!start) return null;
  const end = show.ended?.slice(0, 4);
  return end ? `${start} – ${end}` : start;
}

function getChannel(show: ShowDetails): string | null {
  const networkName = show.network?.name;
  if (networkName) {
    const country = show.network?.country?.name;
    return country ? `${networkName} (${country})` : networkName;
  }
  return show.webChannel?.name || null;
}

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex gap-2">
      <dt className="text-muted-foreground">{label}:</dt>
      <dd>{value}</dd>
    </div>
  );
}

function ShowDetailsBody({ show }: { show: ShowDetails }) {
  const imageUrl = show.image?.original || show.image?.medium || null;
  const rating = show.rating?.average;
  const genres = show.genres?.filter(Boolean) ?? [];
  const years = getYears(show);
  const runtime = show.runtime ?? show.averageRuntime;
  const channel = getChannel(show);
  const summary = show.summary ? stripHtml(show.summary) : "";
  const cast = (show._embedded?.cast ?? [])
    .filter((member) => member.person?.name)
    .slice(0, CAST_LIMIT);
  const details: Array<[label: string, value: string]> = [];
  if (rating != null) details.push(["Rating", `★ ${rating.toFixed(1)}`]);
  if (genres.length > 0) details.push(["Genres", genres.join(", ")]);
  if (show.status) details.push(["Status", show.status]);
  if (years) details.push(["Years", years]);
  if (runtime != null) details.push(["Runtime", `${runtime} min`]);
  if (channel) details.push(["Channel", channel]);

  return (
    // Narrow screens: one column, the whole body scrolls.
    // sm and up: the body row is fixed to the dialog height and only the
    // info column on the right scrolls.
    <div
      className={cn(
        "grid min-h-0 auto-rows-max gap-6 overflow-y-auto sm:grid-rows-[minmax(0,1fr)] sm:overflow-hidden",
        imageUrl && "sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
      )}
    >
      {imageUrl && (
        <div className="relative aspect-[210/295] w-full self-start overflow-hidden rounded-md bg-muted sm:max-h-full">
          <Image
            src={imageUrl}
            alt={show.name}
            fill
            sizes="(max-width: 639px) 100vw, 300px"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-col gap-4 text-sm sm:min-h-0 sm:overflow-y-auto sm:pr-2">
        {details.length > 0 && (
          <dl className="flex flex-col gap-1">
            {details.map(([label, value]) => (
              <DetailRow key={label} label={label} value={value} />
            ))}
          </dl>
        )}
        {summary && <p className="whitespace-pre-line leading-relaxed">{summary}</p>}
        {cast.length > 0 && (
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">Cast</h3>
            <ul className="flex flex-col gap-0.5">
              {cast.map((member, index) => (
                <li key={`${index}-${member.person?.id}`}>
                  {member.person?.name}
                  {member.character?.name && (
                    <span className="text-muted-foreground"> as {member.character.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
        {show.url && (
          <a
            href={show.url}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start underline underline-offset-4"
          >
            View on TVmaze
          </a>
        )}
      </div>
    </div>
  );
}
