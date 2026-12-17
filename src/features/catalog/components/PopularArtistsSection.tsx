import { Typography } from "@heroui/react";

import { ArtistCircleCard } from "@/features/catalog/components/ArtistCircleCard";
import { ContentSection } from "@/features/catalog/components/ContentSection";
import { HorizontalMediaRow } from "@/features/catalog/components/HorizontalMediaRow";
import { ArtistCircleCardSkeleton } from "@/features/catalog/components/skeletons/ArtistCircleCardSkeleton";
import { CatalogShelfSkeletonRow } from "@/features/catalog/components/skeletons/CatalogShelfSkeletonRow";
import { BROWSE_PATHS } from "@/features/browse/browse-paths";
import { CATALOG_HOME_SHELF_LIMIT, CATALOG_SHELF_SKELETON_COUNT } from "@/features/catalog/constants";
import { usePopularArtists } from "@/features/catalog/hooks/usePopularArtists";
import { usePlayer } from "@/features/player";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

const SECTION_LIMIT = CATALOG_HOME_SHELF_LIMIT;
const skeletonKeys = createSkeletonKeys("artist-skeleton", CATALOG_SHELF_SKELETON_COUNT);

export function PopularArtistsSection() {
  const { artists, loading, error } = usePopularArtists(SECTION_LIMIT);
  const { playArtist } = usePlayer();

  return (
    <ContentSection showAllHref={BROWSE_PATHS.popularArtists} title="Popular artists">
      {loading ? (
        <CatalogShelfSkeletonRow ariaLabel="Loading popular artists">
          {skeletonKeys.map((key) => (
            <ArtistCircleCardSkeleton key={key} />
          ))}
        </CatalogShelfSkeletonRow>
      ) : null}

      {!loading && error ? (
        <Typography className="text-danger" type="body-sm">
          {error}
        </Typography>
      ) : null}

      {!loading && !error && artists.length > 0 ? (
        <HorizontalMediaRow ariaLabel="Popular artists">
          {artists.map((artist) => (
            <ArtistCircleCard
              key={artist.id}
              imageUrl={resolveCatalogMediaUrl(artist.thumbnail_300)}
              name={artist.name}
              onPlay={() => void playArtist(artist.id, artist.name)}
            />
          ))}
        </HorizontalMediaRow>
      ) : null}

      {!loading && !error && artists.length === 0 ? (
        <Typography className="text-muted" type="body-sm">
          No artists yet.
        </Typography>
      ) : null}
    </ContentSection>
  );
}