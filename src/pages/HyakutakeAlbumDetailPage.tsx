import { Button, Typography } from "@heroui/react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  HyakutakeAlbumHero,
  HyakutakeAlbumHeroSkeleton,
} from "@/features/hyakutake/components/HyakutakeAlbumHero";
import { HyakutakeAlbumMediaSection } from "@/features/hyakutake/components/HyakutakeAlbumMediaSection";
import { useHyakutakeAlbum } from "@/features/hyakutake/hooks/useHyakutakeAlbum";
import { HYAKUTAKE_HOME_PATH } from "@/features/hyakutake/hyakutake-paths";
import type { HyakutakeAlbumMediaFilter } from "@/features/hyakutake/types";
import { formatDocumentTitle } from "@/routes/document-title";

export default function HyakutakeAlbumDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const albumId = id ? Number(id) : Number.NaN;
  const [page, setPage] = useState(1);
  const [mediaFilter, setMediaFilter] = useState<HyakutakeAlbumMediaFilter>("all");
  const { album, loading, error } = useHyakutakeAlbum(albumId);

  useEffect(() => {
    setPage(1);
    setMediaFilter("all");
  }, [albumId]);

  useEffect(() => {
    setPage(1);
  }, [mediaFilter]);

  useEffect(() => {
    if (album?.title) {
      document.title = formatDocumentTitle(album.title);
    }
  }, [album?.title]);

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
  };

  const handleMediaFilterChange = (filter: HyakutakeAlbumMediaFilter) => {
    setMediaFilter(filter);
  };

  if (Number.isNaN(albumId)) {
    return (
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-start gap-4 px-4 py-16">
        <Typography className="text-danger" type="body-sm">
          Invalid album link.
        </Typography>
        <Button variant="secondary" onPress={() => navigate(HYAKUTAKE_HOME_PATH)}>
          Back to Hyakutake
        </Button>
      </main>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      {loading ? <HyakutakeAlbumHeroSkeleton /> : null}
      {!loading && error ? (
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-start gap-4 px-4 py-16">
          <Typography className="text-danger" type="body-sm">
            {error}
          </Typography>
          <Button variant="secondary" onPress={() => navigate(HYAKUTAKE_HOME_PATH)}>
            Back to Hyakutake
          </Button>
        </main>
      ) : null}
      {!loading && album ? (
        <>
          <HyakutakeAlbumHero album={album} />
          <HyakutakeAlbumMediaSection
            albumId={album.id}
            mediaCount={album.media_count ?? 0}
            mediaFilter={mediaFilter}
            mediaTypeCounts={album.media_type_counts}
            page={page}
            onMediaFilterChange={handleMediaFilterChange}
            onPageChange={handlePageChange}
          />
        </>
      ) : null}
    </div>
  );
}