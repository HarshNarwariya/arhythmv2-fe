import { Skeleton } from "@heroui/react";
import clsx from "clsx";

import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";

type TrackListSkeletonProps = {
  rows?: number;
  className?: string;
  showPlayCount?: boolean;
};

const defaultRowKeys = createSkeletonKeys("track-row", 10);

export function TrackListSkeleton({
  rows = 10,
  className,
  showPlayCount = true,
}: TrackListSkeletonProps) {
  const keys = defaultRowKeys.slice(0, rows);

  return (
    <ul
      aria-busy="true"
      aria-label="Loading tracks"
      className={clsx("flex flex-col", className)}
      role="status"
    >
      {keys.map((key) => (
        <li key={key}>
          <div
            aria-hidden
            className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-4 px-3 py-2 sm:grid-cols-[auto_minmax(0,1fr)_minmax(5rem,auto)_auto]"
          >
            <Skeleton className="h-4 w-6 rounded-md" />
            <div className="flex min-w-0 items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-md" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-3.5 w-[70%] rounded-md" />
                <Skeleton className="h-3 w-[45%] rounded-md" />
              </div>
            </div>
            {showPlayCount ? (
              <Skeleton className="hidden h-3 w-12 rounded-md sm:block" />
            ) : (
              <span className="hidden sm:block" />
            )}
            <Skeleton className="h-3 w-10 rounded-md" />
          </div>
        </li>
      ))}
    </ul>
  );
}