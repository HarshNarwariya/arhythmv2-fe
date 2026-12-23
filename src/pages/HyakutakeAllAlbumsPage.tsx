import { Typography } from "@heroui/react";
import clsx from "clsx";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { HyakutakeMediaPagination } from "@/features/hyakutake/components/HyakutakeMediaPagination";
import { HyakutakePageMain } from "@/features/hyakutake/components/HyakutakePageMain";
import { HyakutakeShelfCard } from "@/features/hyakutake/components/HyakutakeShelfCard";
import { HyakutakeShelfCardSkeleton } from "@/features/hyakutake/components/HyakutakeShelfCardSkeleton";
import { HYAKUTAKE_ALL_ALBUMS_PAGE_SIZE } from "@/features/hyakutake/constants";
import { hyakutakeAlbumPath } from "@/features/hyakutake/hyakutake-paths";
import { useHyakutakeAlbumsPage } from "@/features/hyakutake/hooks/useHyakutakeAlbumsPage";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import { formatDocumentTitle } from "@/routes/document-title";

const ALBUM_GRID_CLASS =
  "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

function formatLoggedItems(count?: number) {
  const value = count ?? 0;
  const noun = value === 1 ? "item" : "items";
  return `${value} logged ${noun}`;
}

function parsePageParam(raw: string | null) {
  const parsed = Number.parseInt(raw ?? "1", 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

export default function HyakutakeAllAlbumsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = useMemo(() => parsePageParam(searchParams.get("page")), [searchParams]);

  const { albums, count, totalPages, pageSize, loading, error } = useHyakutakeAlbumsPage(
    page,
    HYAKUTAKE_ALL_ALBUMS_PAGE_SIZE,
  );

  useEffect(() => {
    document.title = formatDocumentTitle("All albums");
  }, []);

  useEffect(() => {
    if (!loading && page > totalPages && totalPages >= 1) {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          if (totalPages <= 1) {
            next.delete("page");
          } else {
            next.set("page", String(totalPages));
          }
          return next;
        },
        { replace: true },
      );
    }
  }, [loading, page, setSearchParams, totalPages]);

  const handlePageChange = (nextPage: number) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (nextPage <= 1) {
          next.delete("page");
        } else {
          next.set("page", String(nextPage));
        }
        return next;
      },
      { replace: true },
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <HyakutakePageMain className="gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-accent text-[0.68rem] font-bold tracking-[0.18em] uppercase">
          Browse collection
        </p>
        <Typography className="text-3xl font-bold tracking-tight md:text-4xl" type="h1">
          All albums
        </Typography>
        {!loading && count > 0 ? (
          <Typography className="text-muted" type="body-sm">
            {count} {count === 1 ? "album" : "albums"} in Hyakutake
          </Typography>
        ) : null}
      </header>

      {loading ? (
        <div
          aria-busy="true"
          aria-label="Loading albums"
          className={ALBUM_GRID_CLASS}
          role="status"
        >
          {Array.from({ length: HYAKUTAKE_ALL_ALBUMS_PAGE_SIZE }, (_, index) => (
            <HyakutakeShelfCardSkeleton key={index} className="!w-full max-w-none" />
          ))}
        </div>
      ) : null}

      {!loading && error ? (
        <Typography className="text-danger" type="body-sm">
          {error}
        </Typography>
      ) : null}

      {!loading && !error && albums.length === 0 ? (
        <Typography className="text-muted" type="body-sm">
          No albums yet.
        </Typography>
      ) : null}

      {!loading && !error && albums.length > 0 ? (
        <>
          <ul className={clsx(ALBUM_GRID_CLASS, "m-0 list-none p-0")}>
            {albums.map((album, index) => (
              <li key={album.id} className="min-w-0">
                <HyakutakeShelfCard
                  badgeLabel={album.media_count != null ? String(album.media_count) : undefined}
                  className="!w-full max-w-none"
                  imageUrl={hyakutakeContentFileUrl(album.thumbnail_id)}
                  indexLabel={String((page - 1) * pageSize + index + 1).padStart(2, "0")}
                  subtitle={formatLoggedItems(album.media_count)}
                  title={album.title}
                  to={hyakutakeAlbumPath(album.id)}
                />
              </li>
            ))}
          </ul>
          <HyakutakeMediaPagination
            page={page}
            pageSize={pageSize}
            totalCount={count}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      ) : null}
    </HyakutakePageMain>
  );
}