import { Typography } from "@heroui/react";

import { ContentSection } from "@/features/catalog/components/ContentSection";
import { HorizontalMediaRow } from "@/features/catalog/components/HorizontalMediaRow";
import { MediaCard } from "@/features/catalog/components/MediaCard";
import { CatalogShelfSkeletonRow } from "@/features/catalog/components/skeletons/CatalogShelfSkeletonRow";
import { MediaCardSkeleton } from "@/features/catalog/components/skeletons/MediaCardSkeleton";
import { BROWSE_PATHS } from "@/features/browse/browse-paths";
import { CATALOG_HOME_SHELF_LIMIT, CATALOG_SHELF_SKELETON_COUNT } from "@/features/catalog/constants";
import { useRecommendedForToday } from "@/features/catalog/hooks/useRecommendedForToday";
import { usePlayer } from "@/features/player";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

const SECTION_LIMIT = CATALOG_HOME_SHELF_LIMIT;

const skeletonKeys = createSkeletonKeys("recommended-skeleton", CATALOG_SHELF_SKELETON_COUNT);

function formatArtistLine(artists: string[]) {
  return artists.join(", ");
}

export function RecommendedForTodaySection() {
  const isAuthenticated = useIsAuthenticated();
  const { songs, loading, error } = useRecommendedForToday(SECTION_LIMIT, isAuthenticated);
  const { playPlaybackSongs } = usePlayer();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <ContentSection showAllHref={BROWSE_PATHS.recommendedForToday} title="Recommended for today">
      {loading ? (
        <CatalogShelfSkeletonRow ariaLabel="Loading recommended for today">
          {skeletonKeys.map((key) => (
            <MediaCardSkeleton key={key} />
          ))}
        </CatalogShelfSkeletonRow>
      ) : null}

      {!loading && error ? (
        <Typography className="text-danger" type="body-sm">
          {error}
        </Typography>
      ) : null}

      {!loading && !error && songs.length > 0 ? (
        <HorizontalMediaRow ariaLabel="Recommended for today">
          {songs.map((song) => (
            <MediaCard
              key={song.id}
              imageAlt={`${song.original_name} cover`}
              imageUrl={resolveCatalogMediaUrl(song.thumbnail_300)}
              subtitle={formatArtistLine(song.artists)}
              title={song.original_name}
              onPlay={() =>
                playPlaybackSongs(songs, {
                  startSongId: song.id,
                  context: { type: "recommendations" },
                })
              }
            />
          ))}
        </HorizontalMediaRow>
      ) : null}

      {!loading && !error && songs.length === 0 ? (
        <Typography className="text-muted" type="body-sm">
          No recommendations yet.
        </Typography>
      ) : null}
    </ContentSection>
  );
}