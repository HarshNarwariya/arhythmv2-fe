import { Typography } from "@heroui/react";

import { EntityDetailPageSkeleton } from "@/components/ui/skeletons";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import { albumPath } from "@/features/catalog/catalog-paths";
import { CatalogAlbumListRow } from "@/features/catalog/components/CatalogAlbumListRow";
import { CatalogEntityDetailLayout } from "@/features/catalog/components/CatalogEntityDetailLayout";
import type { CatalogAlbumSummary, CatalogArtistSummary } from "@/features/catalog/types";
import { usePlayer } from "@/features/player";

export default function ActorDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const actorId = id ? Number(id) : Number.NaN;

  const [actor, setActor] = useState<CatalogArtistSummary | null>(null);
  const [albums, setAlbums] = useState<CatalogAlbumSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { playAlbum } = usePlayer();

  useEffect(() => {
    if (Number.isNaN(actorId)) {
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    void Promise.all([catalogApi.getActor(actorId), catalogApi.getActorAlbums(actorId)])
      .then(([actorResponse, albumsResponse]) => {
        if (!cancelled) {
          setActor(actorResponse.data);
          setAlbums(albumsResponse.data.results);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Actor not found.");
          setActor(null);
          setAlbums([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [actorId]);

  const meta = useMemo(() => {
    if (albums.length === 0) {
      return undefined;
    }
    return `${albums.length} ${albums.length === 1 ? "album" : "albums"}`;
  }, [albums.length]);

  if (Number.isNaN(actorId)) {
    return <Navigate replace to="/search" />;
  }

  if (loading) {
    return <EntityDetailPageSkeleton imageShape="circle" showPlayCount={false} />;
  }

  if (error || !actor) {
    return (
      <div className="p-4 md:p-6">
        <Typography className="text-danger" type="body-sm">
          {error ?? "Actor not found."}
        </Typography>
      </div>
    );
  }

  const onHeroPlayPause = () => {
    const first = albums[0];
    if (!first) {
      return;
    }
    void playAlbum(first.id, first.title);
  };

  return (
    <CatalogEntityDetailLayout
      eyebrow="Actor"
      imageShape="circle"
      imageUrl={actor.thumbnail_1200 || actor.thumbnail_300}
      isHeroPlaying={false}
      listHeading="Albums"
      meta={meta}
      title={actor.name}
      onHeroPlayPause={onHeroPlayPause}
    >
      <ul className="flex flex-col">
        {albums.map((album, index) => (
          <li key={album.id}>
            <CatalogAlbumListRow
              album={album}
              index={index}
              onOpen={() => navigate(albumPath(album.id))}
            />
          </li>
        ))}
      </ul>
      {albums.length === 0 ? (
        <Typography className="text-muted px-3 py-4" type="body-sm">
          No albums found for this actor.
        </Typography>
      ) : null}
    </CatalogEntityDetailLayout>
  );
}