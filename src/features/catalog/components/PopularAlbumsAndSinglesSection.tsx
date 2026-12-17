import { Typography } from "@heroui/react";

import { ContentSection } from "@/features/catalog/components/ContentSection";
import { HorizontalMediaRow } from "@/features/catalog/components/HorizontalMediaRow";
import { MediaCard } from "@/features/catalog/components/MediaCard";
import { CatalogShelfSkeletonRow } from "@/features/catalog/components/skeletons/CatalogShelfSkeletonRow";
import { MediaCardSkeleton } from "@/features/catalog/components/skeletons/MediaCardSkeleton";
import { BROWSE_PATHS } from "@/features/browse/browse-paths";
import { CATALOG_HOME_SHELF_LIMIT, CATALOG_SHELF_SKELETON_COUNT } from "@/features/catalog/constants";
import { usePopularAlbumsAndSingles } from "@/features/catalog/hooks/usePopularAlbumsAndSingles";
import { usePlayer } from "@/features/player";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

const SECTION_LIMIT = CATALOG_HOME_SHELF_LIMIT;
const skeletonKeys = createSkeletonKeys("album-skeleton", CATALOG_SHELF_SKELETON_COUNT);

function formatArtistLine(artists: string[]) {
  return artists.join(", ");
}

export function PopularAlbumsAndSinglesSection() {
  const { albums, loading, error } = usePopularAlbumsAndSingles(SECTION_LIMIT);
  const { playAlbum } = usePlayer();

  return (
    <ContentSection
      showAllHref={BROWSE_PATHS.popularAlbumsAndSingles}
      title="Popular albums and singles"
    >
      {loading ? (
        <CatalogShelfSkeletonRow ariaLabel="Loading popular albums and singles">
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

      {!loading && !error && albums.length > 0 ? (
        <HorizontalMediaRow ariaLabel="Popular albums and singles">
          {albums.map((album) => (
            <MediaCard
              key={album.id}
              imageAlt={`${album.title} cover`}
              imageUrl={resolveCatalogMediaUrl(album.thumbnail_300)}
              subtitle={formatArtistLine(album.artists)}
              title={album.title}
              onPlay={() => void playAlbum(album.id, album.title)}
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