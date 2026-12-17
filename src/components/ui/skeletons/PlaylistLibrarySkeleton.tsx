import { ListRowSkeleton } from "@/components/ui/skeletons/ListRowSkeleton";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";

const rowKeys = createSkeletonKeys("playlist-library", 6);

type PlaylistLibrarySkeletonProps = {
  rows?: number;
};

export function PlaylistLibrarySkeleton({ rows = 6 }: PlaylistLibrarySkeletonProps) {
  const keys = rowKeys.slice(0, rows);

  return (
    <ul
      aria-busy="true"
      aria-label="Loading playlists"
      className="flex max-w-xl flex-col gap-0.5"
      role="status"
    >
      {keys.map((key) => (
        <li key={key}>
          <ListRowSkeleton thumbnailClassName="size-12" />
        </li>
      ))}
    </ul>
  );
}