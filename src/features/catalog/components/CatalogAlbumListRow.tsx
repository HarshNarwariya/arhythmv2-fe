import { Typography } from "@heroui/react";
import clsx from "clsx";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import type { CatalogAlbumSummary } from "@/features/catalog/types";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

type CatalogAlbumListRowProps = {
  index: number;
  album: CatalogAlbumSummary;
  onOpen: () => void;
};

export function CatalogAlbumListRow({ index, album, onOpen }: CatalogAlbumListRowProps) {
  const artworkUrl = resolveCatalogMediaUrl(album.thumbnail_300);
  const artistLine = album.artists.join(", ");
  const meta = album.year ? `${album.year} • ${artistLine}` : artistLine;

  return (
    <button
      className={clsx(
        "hover:bg-default/40 flex w-full items-center gap-4 rounded-md px-3 py-2 text-left transition-colors",
      )}
      type="button"
      onClick={onOpen}
    >
      <span className="text-muted w-6 text-center text-sm tabular-nums">{index + 1}</span>
      {artworkUrl ? (
        <SkeletonMediaImage
          alt=""
          className="size-10 shrink-0 shadow-sm"
          imageClassName="rounded"
          skeletonClassName="rounded"
          src={artworkUrl}
        />
      ) : (
        <div aria-hidden className="bg-muted/30 size-10 shrink-0 rounded" />
      )}
      <div className="min-w-0 flex-1">
        <Typography className="truncate text-sm font-medium" type="body-sm">
          {album.title}
        </Typography>
        <Typography className="text-muted truncate text-sm" type="body-sm">
          {meta}
        </Typography>
      </div>
    </button>
  );
}