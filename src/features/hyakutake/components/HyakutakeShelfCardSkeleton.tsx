import { Skeleton } from "@heroui/react";
import clsx from "clsx";

import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";

type HyakutakeShelfCardSkeletonProps = {
  className?: string;
};

export function HyakutakeShelfCardSkeleton({ className }: HyakutakeShelfCardSkeletonProps) {
  return (
    <div className={clsx("w-[11.5rem] shrink-0 snap-start p-2", className)}>
      <Skeleton
        className="w-full rounded-lg"
        style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
      />
      <Skeleton className="mt-3 h-4 w-4/5 rounded-md" />
      <Skeleton className="mt-2 h-3 w-3/5 rounded-md" />
    </div>
  );
}