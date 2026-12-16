import { Skeleton } from "@heroui/react";
import clsx from "clsx";

type ArtistCircleCardSkeletonProps = {
  className?: string;
};

export function ArtistCircleCardSkeleton({ className }: ArtistCircleCardSkeletonProps) {
  return (
    <div
      aria-hidden
      className={clsx(
        "flex w-[11.5rem] max-w-full shrink-0 flex-col gap-3 p-2",
        className,
      )}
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