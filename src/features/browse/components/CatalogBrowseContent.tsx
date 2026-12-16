import { Spinner, Typography } from "@heroui/react";

import { BrowsePageHeader } from "@/features/browse/components/BrowsePageHeader";
import { CatalogMediaGrid } from "@/features/browse/components/CatalogMediaGrid";
import { BROWSE_PAGE_TITLES, type BrowseSectionId } from "@/features/browse/browse-paths";
import { ArtistCircleCard } from "@/features/catalog/components/ArtistCircleCard";
import { MediaCard } from "@/features/catalog/components/MediaCard";
import { ArtistCircleCardSkeleton } from "@/features/catalog/components/skeletons/ArtistCircleCardSkeleton";
import { MediaCardSkeleton } from "@/features/catalog/components/skeletons/MediaCardSkeleton";
import {
  CATALOG_BROWSE_CARD_CLASS,
  CATALOG_BROWSE_PAGE_LIMIT,
} from "@/features/catalog/constants";
import { usePopularAlbumsAndSingles } from "@/features/catalog/hooks/usePopularAlbumsAndSingles";
import { usePopularArtists } from "@/features/catalog/hooks/usePopularArtists";
import { useRecommendedForToday } from "@/features/catalog/hooks/useRecommendedForToday";
import { usePlayer } from "@/features/player";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

type CatalogBrowseContentProps = {
  sectionId: BrowseSectionId;
};

function formatArtistLine(artists: string[]) {
  return artists.join(", ");
}

export function CatalogBrowseContent({ sectionId }: CatalogBrowseContentProps) {
  if (sectionId === "recommendedForToday") {
    return <RecommendedForTodayBrowse />;
  }
  if (sectionId === "popularAlbumsAndSingles") {
    return <PopularAlbumsBrowse />;
  }
  return <PopularArtistsBrowse />;
}

function RecommendedForTodayBrowse() {
  const title = BROWSE_PAGE_TITLES.recommendedForToday;
  const isAuthenticated = useIsAuthenticated();
  const { songs, loading, error } = useRecommendedForToday(
    CATALOG_BROWSE_PAGE_LIMIT,
    isAuthenticated,
  );
  const { playPlaybackSongs } = usePlayer();

  return (
    <BrowsePageLayout title={title}>
      <BrowseAsyncState
        empty={songs.length === 0}
        emptyLabel="No songs to show."
        error={error}
        loading={loading}
        skeletonVariant="media"
      >
        <CatalogMediaGrid ariaLabel={title}>
          {songs.map((song) => (
            <MediaCard
              key={song.id}
              className={CATALOG_BROWSE_CARD_CLASS}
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
        </CatalogMediaGrid>
      </BrowseAsyncState>
    </BrowsePageLayout>
  );
}

function PopularAlbumsBrowse() {
  const title = BROWSE_PAGE_TITLES.popularAlbumsAndSingles;
  const { albums, loading, error } = usePopularAlbumsAndSingles(CATALOG_BROWSE_PAGE_LIMIT);
  const { playAlbum } = usePlayer();

  return (
    <BrowsePageLayout title={title}>
      <BrowseAsyncState
        empty={albums.length === 0}
        emptyLabel="No albums to show."
        error={error}
        loading={loading}
        skeletonVariant="media"
      >
        <CatalogMediaGrid ariaLabel={title}>
          {albums.map((album) => (
            <MediaCard
              key={album.id}
              className={CATALOG_BROWSE_CARD_CLASS}
              imageAlt={`${album.title} cover`}
              imageUrl={resolveCatalogMediaUrl(album.thumbnail_300)}
              subtitle={formatArtistLine(album.artists)}
              title={album.title}
              onPlay={() => void playAlbum(album.id, album.title)}
            />
          ))}
        </CatalogMediaGrid>
      </BrowseAsyncState>
    </BrowsePageLayout>
  );
}

function PopularArtistsBrowse() {
  const title = BROWSE_PAGE_TITLES.popularArtists;
  const { artists, loading, error } = usePopularArtists(CATALOG_BROWSE_PAGE_LIMIT);
  const { playArtist } = usePlayer();

  return (
    <BrowsePageLayout title={title}>
      <BrowseAsyncState
        empty={artists.length === 0}
        emptyLabel="No artists to show."
        error={error}
        loading={loading}
        skeletonVariant="artist"
      >
        <CatalogMediaGrid ariaLabel={title}>
          {artists.map((artist) => (
            <ArtistCircleCard
              key={artist.id}
              className={CATALOG_BROWSE_CARD_CLASS}
              imageUrl={resolveCatalogMediaUrl(artist.thumbnail_300)}
              name={artist.name}
              onPlay={() => void playArtist(artist.id, artist.name)}
            />
          ))}
        </CatalogMediaGrid>
      </BrowseAsyncState>
    </BrowsePageLayout>
  );
}

function BrowsePageLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-4 md:p-6">
      <BrowsePageHeader title={title} />
      {children}
    </div>
  );
}

const skeletonKeys = Array.from({ length: 18 }, (_, index) => `browse-skeleton-${index}`);

function BrowseAsyncState({
  children,
  loading,
  error,
  empty,
  emptyLabel,
  skeletonVariant,
}: {
  children: React.ReactNode;
  loading: boolean;
  error: string | null;
  empty: boolean;
  emptyLabel: string;
  skeletonVariant: "media" | "artist";
}) {
  if (loading) {
    return (
      <div aria-busy="true" className="flex flex-col gap-6" role="status">
        <div className="flex items-center gap-2">
          <Spinner size="sm" />
          <Typography className="text-muted" type="body-sm">
            Loading…
          </Typography>
        </div>
        <CatalogMediaGrid ariaLabel="Loading">
          {skeletonKeys.map((key) =>
            skeletonVariant === "artist" ? (
              <ArtistCircleCardSkeleton key={key} className={CATALOG_BROWSE_CARD_CLASS} />
            ) : (
              <MediaCardSkeleton key={key} className={CATALOG_BROWSE_CARD_CLASS} />
            ),
          )}
        </CatalogMediaGrid>
      </div>
    );
  }

  if (error) {
    return (
      <Typography className="text-danger" type="body-sm">
        {error}
      </Typography>
    );
  }

  if (empty) {
    return (
      <Typography className="text-muted" type="body-sm">
        {emptyLabel}
      </Typography>
    );
  }

  return children;
}