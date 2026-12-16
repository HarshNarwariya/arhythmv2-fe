import { Skeleton } from "@heroui/react";

export function ArtistCircleCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex w-[11.5rem] shrink-0 flex-col gap-3 p-2"
      role="presentation"
    >
      <Skeleton className="aspect-square w-full rounded-full" />
      <div className="space-y-2 px-0.5 pb-1">
        <Skeleton className="h-3.5 w-[75%] rounded-md" />
        <Skeleton className="h-3 w-12 rounded-md" />
      </div>
    </div>
  );
}