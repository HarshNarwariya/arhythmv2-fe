import { Skeleton } from "@heroui/react";
import clsx from "clsx";

type MediaCardSkeletonProps = {
  className?: string;
};

export function MediaCardSkeleton({ className }: MediaCardSkeletonProps) {
  return (
    <div
      aria-hidden
      className={clsx(
        "flex w-[11.5rem] max-w-full shrink-0 flex-col gap-3 p-2",
        className,
      )}
      role="presentation"
    >
      <Skeleton className="aspect-square w-full rounded-md" />
      <div className="space-y-2 px-0.5 pb-1">
        <Skeleton className="h-3.5 w-[85%] rounded-md" />
        <Skeleton className="h-3 w-full rounded-md" />
        <Skeleton className="h-3 w-[70%] rounded-md" />
      </div>
    </div>
  );
}