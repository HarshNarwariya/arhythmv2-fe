import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { FiPlay } from "react-icons/fi";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { HyakutakeMediaTypeBadge } from "@/features/hyakutake/components/HyakutakeMediaTypeBadge";
import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";
import { hyakutakeAlbumPath, hyakutakePlayPath } from "@/features/hyakutake/hyakutake-paths";
import { hyakutakePlaybackProgressPercent } from "@/features/hyakutake/lib/hyakutake-continue-watching";
import { formatPlayerTime } from "@/features/hyakutake/lib/format-player-time";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import type { HyakutakeContinueWatchingEntry } from "@/features/hyakutake/types";

const CONTINUE_WATCHING_BADGE_CLASS =
  "border-danger/25 bg-background/95 text-danger shadow-sm backdrop-blur-sm";

type HyakutakeContinueWatchingHeroProps = {
  entry: HyakutakeContinueWatchingEntry;
};

export function HyakutakeContinueWatchingHero({ entry }: HyakutakeContinueWatchingHeroProps) {
  const navigate = useNavigate();
  const imageUrl = hyakutakeContentFileUrl(entry.thumbnailId);
  const percent = hyakutakePlaybackProgressPercent(
    entry.currentTimeSeconds,
    entry.durationSeconds,
  );

  const handleResume = () => {
    navigate(hyakutakePlayPath(entry.mediaId), {
      state: { autoResumeSeconds: entry.currentTimeSeconds },
    });
  };

  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-stretch md:gap-10">
      <div
        className="relative mx-auto w-56 shrink-0 overflow-hidden rounded-2xl shadow-xl shadow-black/15 ring-1 ring-black/5 sm:mx-0 sm:w-64 md:w-72 lg:w-80"
        style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
      >
        {imageUrl ? (
          <SkeletonMediaImage
            alt={`${entry.title} cover`}
            className="h-full w-full"
            imageClassName="h-full w-full object-cover"
            skeletonClassName="rounded-2xl"
            src={imageUrl}
          />
        ) : (
          <div className="bg-default/60 text-muted flex h-full w-full items-center justify-center px-2 text-center text-sm">
            {entry.title}
          </div>
        )}
        <div className="absolute top-2.5 left-2.5">
          <HyakutakeMediaTypeBadge
            className={CONTINUE_WATCHING_BADGE_CLASS}
            mediaType={entry.mediaType}
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center text-center md:text-left">
        <p className="text-accent text-[0.68rem] font-bold tracking-[0.18em] uppercase">
          <span aria-hidden className="opacity-80">
            •{" "}
          </span>
          Continue watching
          <span className="mx-2 opacity-70">·</span>
          {entry.albumTitle}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-[2rem] md:leading-tight">
          {entry.title}
        </h2>
        <p className="text-muted mt-3 text-sm tabular-nums">
          {formatPlayerTime(entry.currentTimeSeconds)} / {formatPlayerTime(entry.durationSeconds)}
          <span className="mx-2 opacity-40">·</span>
          {percent}% through
        </p>
        <div className="bg-default/70 mt-4 h-1 max-w-xl overflow-hidden rounded-full md:mx-0 md:mr-auto">
          <div className="bg-accent h-full rounded-full transition-[width] duration-300" style={{ width: `${percent}%` }} />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
          <Button className="min-w-[8.5rem] font-semibold" variant="primary" onPress={handleResume}>
            <FiPlay aria-hidden className="size-4 fill-current" />
            Resume
          </Button>
          <Button
            className="min-w-[8.5rem] font-semibold"
            variant="secondary"
            onPress={() => navigate(hyakutakeAlbumPath(entry.albumId))}
          >
            View Album
          </Button>
        </div>
      </div>
    </div>
  );
}