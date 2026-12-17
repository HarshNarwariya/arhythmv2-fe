import { Skeleton } from "@heroui/react";

import { ListRowSkeleton } from "@/components/ui/skeletons/ListRowSkeleton";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";

const rowKeys = createSkeletonKeys("search-skeleton", 8);

export function SearchPageSkeleton() {
  return (
    <div aria-busy="true" className="flex w-full flex-col gap-4" role="status">
      <div className="bg-default/30 flex w-full items-center gap-4 rounded-lg p-3">
        <Skeleton className="size-14 shrink-0 rounded-md" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-5 w-[45%] max-w-sm rounded-md" />
          <Skeleton className="h-4 w-24 rounded-md" />
        </div>
        <Skeleton className="size-12 shrink-0 rounded-full" />
      </div>
      <ul className="flex flex-col">
        {rowKeys.map((key) => (
          <li key={key}>
            <ListRowSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}