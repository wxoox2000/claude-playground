import { GRID_CLASS_NAME } from "@/components/show-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_COUNT = 20;

export function ShowGridSkeleton() {
  return (
    <div className={GRID_CLASS_NAME} aria-busy="true" aria-label="Loading shows">
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <Card key={index} className="border border-brand-white pt-0 ring-0">
          <Skeleton className="aspect-[210/295] w-full rounded-none" />
          <CardContent className="flex flex-col gap-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/4" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
