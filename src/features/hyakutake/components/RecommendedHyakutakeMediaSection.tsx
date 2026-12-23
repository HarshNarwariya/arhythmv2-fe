import { Typography } from "@heroui/react";

import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { ContentSection } from "@/features/catalog/components/ContentSection";
import { HorizontalMediaRow } from "@/features/catalog/components/HorizontalMediaRow";
import { CatalogShelfSkeletonRow } from "@/features/catalog/components/skeletons/CatalogShelfSkeletonRow";
import { CATALOG_SHELF_SKELETON_COUNT } from "@/features/catalog/constants";
import { HyakutakeAlbumCard } from "@/features/hyakutake/components/HyakutakeAlbumCard";
import { HyakutakeAlbumCardSkeleton } from "@/features/hyakutake/components/HyakutakeAlbumCardSkeleton";
import { HYAKUTAKE_HOME_SHELF_LIMIT } from "@/features/hyakutake/constants";
import { useRecommendedHyakutakeMedia } from "@/features/hyakutake/hooks/useRecommendedHyakutakeMedia";
import { hyakutakeGoogleDriveImageUrl } from "@/features/hyakutake/lib/google-drive-media-url";
import { hyakutakeMediaThumbnailFileId } from "@/features/hyakutake/lib/hyakutake-media-thumbnail";

const SECTION_LIMIT = HYAKUTAKE_HOME_SHELF_LIMIT;
const skeletonKeys = createSkeletonKeys("hyakutake-recommended", CATALOG_SHELF_SKELETON_COUNT);
const HYAKUTAKE_ROW_NAV_TOP = "top-[7.25rem]";

function formatMediaSubtitle(albumTitle: string, mediaType: string) {
  const label = mediaType.charAt(0).toUpperCase() + mediaType.slice(1);
  return `${albumTitle} · ${label}`;
}

export function RecommendedHyakutakeMediaSection() {
  const { media, loading, error } = useRecommendedHyakutakeMedia(SECTION_LIMIT);

  return (
    <ContentSection title="Recommended for today">
      {loading ? (
        <CatalogShelfSkeletonRow ariaLabel="Loading recommended for today">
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

      {!loading && !error && media.length > 0 ? (
        <HorizontalMediaRow
          ariaLabel="Recommended for today"
          navTopClassName={HYAKUTAKE_ROW_NAV_TOP}
        >
          {media.map((item) => (
            <HyakutakeAlbumCard
              key={item.id}
              imageUrl={hyakutakeGoogleDriveImageUrl(hyakutakeMediaThumbnailFileId(item))}
              subtitle={formatMediaSubtitle(item.album_title, item.media_type)}
              title={item.title}
            />
          ))}
        </HorizontalMediaRow>
      ) : null}

      {!loading && !error && media.length === 0 ? (
        <Typography className="text-muted" type="body-sm">
          No recommendations yet.
        </Typography>
      ) : null}
    </ContentSection>
  );
}