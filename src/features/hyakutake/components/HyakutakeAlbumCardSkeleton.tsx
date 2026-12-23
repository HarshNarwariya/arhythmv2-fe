import { Card, Skeleton } from "@heroui/react";
import clsx from "clsx";

import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";

type HyakutakeAlbumCardSkeletonProps = {
  className?: string;
};

export function HyakutakeAlbumCardSkeleton({ className }: HyakutakeAlbumCardSkeletonProps) {
  return (
    <Card className={clsx("w-[11.5rem] shrink-0 p-2", className)} variant="transparent">
      <Card.Content className="flex flex-col gap-3 p-0">
        <Skeleton
          className="w-full rounded-md"
          style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
        />
        <Skeleton className="h-4 w-4/5 rounded-md" />
        <Skeleton className="h-4 w-3/5 rounded-md" />
      </Card.Content>
    </Card>
  );
}