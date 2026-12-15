import Image from "next/image";

import { ShowDetailsDialog } from "@/components/show-details-dialog";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { Show } from "@/lib/tvmaze";

export function ShowCard({ show }: { show: Show }) {
  const imageUrl = show.image?.medium ?? show.image?.original ?? null;
  const rating = show.rating?.average;  const year = show.premiered?.slice(0, 4) ?? "";

  return (
    <ShowDetailsDialog showId={show.id} showName={show.name}>
      <Card className="h-full cursor-pointer border border-foreground pt-0 ring-0 transition-shadow duration-200 hover:shadow-[0_2px_4px_0_color-mix(in_oklab,var(--brand-yellow)_50%,transparent)]">
        <div className="relative aspect-[210/295] w-full bg-muted">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={show.name}
              fill
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 25vw, 20vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No image
            </div>
          )}
        </div>
        <CardContent className="flex flex-col gap-1">
          <CardTitle>{show.name}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {rating != null ? `★ ${rating.toFixed(1)}` : "No rating"}
          </p>
          <p className="h-5 text-sm text-muted-foreground">{year}</p>
        </CardContent>
      </Card>
    </ShowDetailsDialog>
  );
}
