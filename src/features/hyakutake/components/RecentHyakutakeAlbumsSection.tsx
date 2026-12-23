import { Typography } from "@heroui/react";

import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { ContentSection } from "@/features/catalog/components/ContentSection";
import { HorizontalMediaRow } from "@/features/catalog/components/HorizontalMediaRow";
import { CatalogShelfSkeletonRow } from "@/features/catalog/components/skeletons/CatalogShelfSkeletonRow";
import { CATALOG_SHELF_SKELETON_COUNT } from "@/features/catalog/constants";
import { HyakutakeAlbumCard } from "@/features/hyakutake/components/HyakutakeAlbumCard";
import { HyakutakeAlbumCardSkeleton } from "@/features/hyakutake/components/HyakutakeAlbumCardSkeleton";
import { HYAKUTAKE_RECENT_ALBUMS_LIMIT } from "@/features/hyakutake/constants";
import { useRecentHyakutakeAlbums } from "@/features/hyakutake/hooks/useRecentHyakutakeAlbums";
import { hyakutakeGoogleDriveImageUrl } from "@/features/hyakutake/lib/google-drive-media-url";

const SECTION_LIMIT = HYAKUTAKE_RECENT_ALBUMS_LIMIT;
const skeletonKeys = createSkeletonKeys("hyakutake-album", CATALOG_SHELF_SKELETON_COUNT);
const HYAKUTAKE_ROW_NAV_TOP = "top-[7.25rem]";

export function RecentHyakutakeAlbumsSection() {
  const { albums, loading, error } = useRecentHyakutakeAlbums(SECTION_LIMIT);

  return (
    <ContentSection title="Recent albums">
      {loading ? (
        <CatalogShelfSkeletonRow ariaLabel="Loading recent albums">
          {skeletonKeys.map((key) => (
            <HyakutakeAlbumCardSkeleton key={key} />
          ))}
        </CatalogShelfSkeletonRow>
      ) : null}

      {!loading && error ? (
        <Typography className="text-danger" type="body-sm">
          {error}
        </Typography>
      ) : null}

      {!loading && !error && albums.length > 0 ? (
        <HorizontalMediaRow
          ariaLabel="Recent albums"
          navTopClassName={HYAKUTAKE_ROW_NAV_TOP}
        >
          {albums.map((album) => (
            <HyakutakeAlbumCard
              key={album.id}
              imageUrl={hyakutakeGoogleDriveImageUrl(album.thumbnail_id)}
              title={album.title}
            />
          ))}
        </HorizontalMediaRow>
      ) : null}

      {!loading && !error && albums.length === 0 ? (
        <Typography className="text-muted" type="body-sm">
          No albums yet.
        </Typography>
      ) : null}
    </ContentSection>
  );
}