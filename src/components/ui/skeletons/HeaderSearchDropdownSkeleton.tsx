import { ListRowSkeleton } from "@/components/ui/skeletons/ListRowSkeleton";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";

const rowKeys = createSkeletonKeys("header-search", 5);

export function HeaderSearchDropdownSkeleton() {
  return (
    <ul aria-busy="true" aria-label="Loading search results" className="p-2" role="status">
      {rowKeys.map((key) => (
        <li key={key}>
          <ListRowSkeleton thumbnailClassName="size-11" />
        </li>
      ))}
    </ul>
  );
}