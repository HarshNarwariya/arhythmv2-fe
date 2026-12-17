import { Skeleton } from "@heroui/react";
import clsx from "clsx";

type ListRowSkeletonProps = {
  className?: string;
  thumbnailClassName?: string;
  thumbnailRound?: boolean;
};

export function ListRowSkeleton({
  className,
  thumbnailClassName = "size-12",
  thumbnailRound = false,
}: ListRowSkeletonProps) {
  return (
    <div
      aria-hidden
      className={clsx("flex w-full items-center gap-3 px-1 py-2", className)}
      role="presentation"
    >
      <Skeleton
        className={clsx(
          "shrink-0",
          thumbnailClassName,
          thumbnailRound ? "rounded-full" : "rounded-md",
        )}
      />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-4 w-[55%] max-w-xs rounded-md" />
        <Skeleton className="h-3 w-[40%] max-w-[12rem] rounded-md" />
      </div>
      <Skeleton className="hidden h-8 w-16 shrink-0 rounded-full sm:block" />
    </div>
  );
}