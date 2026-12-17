import { Skeleton } from "@heroui/react";
import clsx from "clsx";

import { TrackListSkeleton } from "@/components/ui/skeletons/TrackListSkeleton";

type EntityDetailPageSkeletonProps = {
  imageShape?: "circle" | "square";
  trackRows?: number;
  showPlayCount?: boolean;
};

export function EntityDetailPageSkeleton({
  imageShape = "square",
  trackRows = 10,
  showPlayCount = true,
}: EntityDetailPageSkeletonProps) {
  return (
    <div aria-busy="true" className="flex min-h-full flex-col" role="status">
      <section className="from-accent/20 via-background to-background bg-gradient-to-b px-4 pt-8 pb-6 md:px-8 md:pt-12 md:pb-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <Skeleton
            className={clsx(
              "shrink-0 shadow-2xl",
              imageShape === "circle"
                ? "size-44 rounded-full md:size-56"
                : "size-44 rounded-lg md:size-56",
            )}
          />
          <div className="min-w-0 flex-1 space-y-4">
            <Skeleton className="h-3 w-16 rounded-md" />
            <Skeleton className="h-10 w-[min(100%,20rem)] rounded-lg md:h-14" />
            <Skeleton className="h-4 w-48 max-w-full rounded-md" />
          </div>
        </div>
      </section>
      <section className="flex items-center gap-4 px-4 py-4 md:px-8">
        <Skeleton className="size-14 shrink-0 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
      </section>
      <section className="px-2 pb-8 md:px-6">
        <Skeleton className="mb-4 h-7 w-28 rounded-md px-3" />
        <TrackListSkeleton rows={trackRows} showPlayCount={showPlayCount} />
      </section>
    </div>
  );
}