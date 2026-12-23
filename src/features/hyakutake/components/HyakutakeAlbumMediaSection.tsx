import { Typography } from "@heroui/react";
import clsx from "clsx";

import { HyakutakeAlbumMediaCard } from "@/features/hyakutake/components/HyakutakeAlbumMediaCard";
import { HyakutakeAlbumMediaCardSkeleton } from "@/features/hyakutake/components/HyakutakeAlbumMediaCardSkeleton";
import { HyakutakeAlbumMediaTypeFilters } from "@/features/hyakutake/components/HyakutakeAlbumMediaTypeFilters";
import { HyakutakeMediaPagination } from "@/features/hyakutake/components/HyakutakeMediaPagination";
import { HyakutakePageMain } from "@/features/hyakutake/components/HyakutakePageMain";
import { HYAKUTAKE_ALBUM_MEDIA_PAGE_SIZE } from "@/features/hyakutake/constants";
import { useHyakutakeAlbumMediaPage } from "@/features/hyakutake/hooks/useHyakutakeAlbumMediaPage";
import type { HyakutakeAlbumMediaFilter, HyakutakeMediaTypeCounts } from "@/features/hyakutake/types";

const MEDIA_GRID_CLASS =
  "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

type HyakutakeAlbumMediaSectionProps = {
  albumId: number;
  page: number;
  mediaCount: number;
  mediaTypeCounts?: HyakutakeMediaTypeCounts;
  mediaFilter: HyakutakeAlbumMediaFilter;
  onMediaFilterChange: (filter: HyakutakeAlbumMediaFilter) => void;
  onPageChange: (page: number) => void;
};

export function HyakutakeAlbumMediaSection({
  albumId,
  page,
  mediaCount,
  mediaTypeCounts,
  mediaFilter,
  onMediaFilterChange,
  onPageChange,
}: HyakutakeAlbumMediaSectionProps) {
  const { media, count, totalPages, pageSize, loading, error } = useHyakutakeAlbumMediaPage(
    albumId,
    page,
    HYAKUTAKE_ALBUM_MEDIA_PAGE_SIZE,
    mediaFilter,
  );

  return (
    <HyakutakePageMain className="gap-8 pt-2">
      <HyakutakeAlbumMediaTypeFilters
        activeFilter={mediaFilter}
        mediaCount={mediaCount}
        mediaTypeCounts={mediaTypeCounts}
        onFilterChange={onMediaFilterChange}
      />

      <section aria-label="Album media" className="flex flex-col gap-6">
        {loading ? (
          <div
            aria-busy="true"
            aria-label="Loading album media"
            className={MEDIA_GRID_CLASS}
            role="status"
          >
            {Array.from({ length: HYAKUTAKE_ALBUM_MEDIA_PAGE_SIZE }, (_, index) => (
              <HyakutakeAlbumMediaCardSkeleton key={index} />
            ))}
          </div>
        ) : null}

        {!loading && error ? (
          <Typography className="text-danger" type="body-sm">
            {error}
          </Typography>
        ) : null}

        {!loading && !error && media.length === 0 ? (
          <Typography className="text-muted" type="body-sm">
            No media in this album yet.
          </Typography>
        ) : null}

        {!loading && !error && media.length > 0 ? (
          <ul className={clsx(MEDIA_GRID_CLASS, "m-0 list-none p-0")}>
            {media.map((item) => (
              <li key={item.id} className="min-w-0">
                <HyakutakeAlbumMediaCard media={item} />
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {!loading && !error && count > 0 ? (
        <HyakutakeMediaPagination
          page={page}
          pageSize={pageSize}
          totalCount={count}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      ) : null}
    </HyakutakePageMain>
  );
}