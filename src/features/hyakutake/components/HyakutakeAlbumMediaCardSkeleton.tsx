import { Skeleton } from "@heroui/react";

import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";

export function HyakutakeAlbumMediaCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton
        className="w-full rounded-xl"
        style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
      />
      <div className="flex flex-col gap-2 px-0.5">
        <Skeleton className="h-4 w-4/5 rounded-md" />
        <Skeleton className="h-3 w-1/3 rounded-md" />
      </div>
    </div>
  );
}