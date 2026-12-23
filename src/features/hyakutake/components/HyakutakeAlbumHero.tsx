import { Skeleton } from "@heroui/react";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { HyakutakeStatPill } from "@/features/hyakutake/components/HyakutakeStatPill";
import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import { hyakutakeMediaTypeLabel } from "@/features/hyakutake/lib/hyakutake-media-labels";
import type { HyakutakeAlbum, HyakutakeMediaType } from "@/features/hyakutake/types";

type HyakutakeAlbumHeroProps = {
  album: HyakutakeAlbum;
};

const STAT_TONE: Record<HyakutakeMediaType, "video" | "audio" | "image" | "text"> = {
  video: "video",
  audio: "audio",
  image: "image",
  text: "text",
  pdf: "image",
};

function formatAlbumDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function HyakutakeAlbumHero({ album }: HyakutakeAlbumHeroProps) {
  const coverUrl = hyakutakeContentFileUrl(album.thumbnail_id);
  const updatedLabel = formatAlbumDate(album.updated_at);
  const mediaCount = album.media_count ?? 0;
  const typeCounts = album.media_type_counts;

  return (
    <section className="border-separator/80 border-b px-4 py-8 md:px-6 md:py-10">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 sm:flex-row sm:items-start">
        <div
          className="relative mx-auto w-56 shrink-0 overflow-hidden rounded-2xl shadow-2xl shadow-black/25 ring-1 ring-black/10 sm:mx-0 sm:w-64 md:w-72 lg:w-80"
          style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
        >
          {coverUrl ? (
            <SkeletonMediaImage
              alt={`${album.title} cover`}
              className="h-full w-full"
              imageClassName="h-full w-full object-cover"
              skeletonClassName="rounded-2xl"
              src={coverUrl}
            />
          ) : (
            <div className="bg-default/60 text-muted flex h-full w-full items-center justify-center px-3 text-center text-sm">
              {album.title}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="text-muted text-xs font-semibold tracking-widest uppercase">Album</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-[2.35rem] md:leading-tight">
            {album.title}
          </h1>
          {updatedLabel ? (
            <p className="text-muted mt-2 text-sm">Updated {updatedLabel}</p>
          ) : null}
          {mediaCount > 0 ? (
            <p className="text-muted mt-1 text-sm tabular-nums">
              {mediaCount} {mediaCount === 1 ? "item" : "items"} in this collection
            </p>
          ) : null}
          <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
            {mediaCount > 0 ? (
              <HyakutakeStatPill tone="neutral">
                {mediaCount} {mediaCount === 1 ? "item" : "items"}
              </HyakutakeStatPill>
            ) : null}
            {typeCounts
              ? (Object.keys(STAT_TONE) as HyakutakeMediaType[]).map((type) => {
                  const count = typeCounts[type];
                  if (!count) {
                    return null;
                  }
                  return (
                    <HyakutakeStatPill key={type} tone={STAT_TONE[type]}>
                      {count} {hyakutakeMediaTypeLabel(type).toLowerCase()}
                    </HyakutakeStatPill>
                  );
                })
              : null}
          </div>
          {album.description.trim() ? (
            <p className="text-foreground/80 mx-auto mt-6 max-w-2xl text-sm leading-relaxed sm:mx-0">
              {album.description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function HyakutakeAlbumHeroSkeleton() {
  return (
    <section className="border-separator/80 border-b px-4 py-8 md:px-6 md:py-10">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 sm:flex-row sm:items-start">
        <Skeleton
          className="mx-auto w-56 shrink-0 rounded-2xl sm:mx-0 sm:w-64 md:w-72 lg:w-80"
          style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
        />
        <div className="flex min-w-0 flex-1 flex-col items-center gap-3 sm:items-start">
          <Skeleton className="h-4 w-36 rounded-md" />
          <Skeleton className="h-12 w-2/3 max-w-md rounded-md" />
          <Skeleton className="h-4 w-40 rounded-md" />
          <div className="mt-2 flex gap-2">
            <Skeleton className="h-8 w-24 rounded-full" />
            <Skeleton className="h-8 w-28 rounded-full" />
          </div>
          <Skeleton className="mt-4 h-16 w-full max-w-2xl rounded-md" />
        </div>
      </div>
    </section>
  );
}