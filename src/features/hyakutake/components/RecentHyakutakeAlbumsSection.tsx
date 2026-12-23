import { Typography } from "@heroui/react";

import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { CATALOG_SHELF_SKELETON_COUNT } from "@/features/catalog/constants";
import { HyakutakeSection } from "@/features/hyakutake/components/HyakutakeSection";
import { HyakutakeShelfCard } from "@/features/hyakutake/components/HyakutakeShelfCard";
import { HyakutakeShelfCardSkeleton } from "@/features/hyakutake/components/HyakutakeShelfCardSkeleton";
import { HyakutakeShelfNavButtons } from "@/features/hyakutake/components/HyakutakeShelfNavButtons";
import { HyakutakeShelfRow } from "@/features/hyakutake/components/HyakutakeShelfRow";
import { HYAKUTAKE_HOME_SHELF_LIMIT } from "@/features/hyakutake/constants";
import { useHyakutakeShelfScroll } from "@/features/hyakutake/hooks/useHyakutakeShelfScroll";
import { useRecentHyakutakeAlbums } from "@/features/hyakutake/hooks/useRecentHyakutakeAlbums";
import { hyakutakeAlbumPath } from "@/features/hyakutake/hyakutake-paths";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";

function formatLoggedItems(count?: number) {
  const value = count ?? 0;
  const noun = value === 1 ? "item" : "items";
  return `${value} logged ${noun}`;
}

const skeletonKeysFixed = createSkeletonKeys("hyakutake-album", CATALOG_SHELF_SKELETON_COUNT);

export function RecentHyakutakeAlbumsSection() {
  const { albums, loading, error } = useRecentHyakutakeAlbums(HYAKUTAKE_HOME_SHELF_LIMIT);
  const { scrollRef, canScrollBack, canScrollForward, scrollByPage, onScroll } =
    useHyakutakeShelfScroll([albums.length, loading]);

  const titleAside =
    albums.length > 0 ? (
      <>
        <span className="text-accent font-bold tabular-nums">{albums.length}</span>
        <span>albums on shelf</span>
      </>
    ) : null;

  return (
    <HyakutakeSection
      eyebrow="Your collection"
      headerEnd={
        !loading && albums.length > 0 ? (
          <HyakutakeShelfNavButtons
            canScrollBack={canScrollBack}
            canScrollForward={canScrollForward}
            onScrollBack={() => scrollByPage(-1)}
            onScrollForward={() => scrollByPage(1)}
          />
        ) : null
      }
      title="Recent albums"
      titleAside={titleAside}
    >
      {loading ? (
        <div
          aria-busy="true"
          aria-label="Loading recent albums"
          className="flex flex-row gap-4 overflow-hidden"
          role="status"
        >
          {skeletonKeysFixed.map((key) => (
            <HyakutakeShelfCardSkeleton key={key} />
          ))}
        </div>
      ) : null}

      {!loading && error ? (
        <Typography className="text-danger" type="body-sm">
          {error}
        </Typography>
      ) : null}

      {!loading && !error && albums.length > 0 ? (
        <HyakutakeShelfRow
          ariaLabel="Recent albums"
          scrollRef={scrollRef}
          onScroll={onScroll}
        >
          {albums.map((album, index) => (
            <HyakutakeShelfCard
              key={album.id}
              badgeLabel={album.media_count != null ? String(album.media_count) : undefined}
              imageUrl={hyakutakeContentFileUrl(album.thumbnail_id)}
              indexLabel={String(index + 1).padStart(2, "0")}
              subtitle={formatLoggedItems(album.media_count)}
              title={album.title}
              to={hyakutakeAlbumPath(album.id)}
            />
          ))}
        </HyakutakeShelfRow>
      ) : null}

      {!loading && !error && albums.length === 0 ? (
        <Typography className="text-muted" type="body-sm">
          No albums yet.
        </Typography>
      ) : null}
    </HyakutakeSection>
  );
}