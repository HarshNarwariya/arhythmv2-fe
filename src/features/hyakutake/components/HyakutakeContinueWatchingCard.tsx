import clsx from "clsx";
import { Link } from "react-router-dom";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { HyakutakeContinueWatchingProgressBar } from "@/features/hyakutake/components/HyakutakeContinueWatchingProgressBar";
import { HyakutakeMediaTypeBadge } from "@/features/hyakutake/components/HyakutakeMediaTypeBadge";
import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";
import { hyakutakePlayPath } from "@/features/hyakutake/hyakutake-paths";
import { hyakutakePlaybackProgressPercent } from "@/features/hyakutake/lib/hyakutake-continue-watching";
import { formatPlayerTime } from "@/features/hyakutake/lib/format-player-time";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import type { HyakutakeContinueWatchingEntry } from "@/features/hyakutake/types";

const CONTINUE_WATCHING_BADGE_CLASS =
  "border-danger/25 bg-background/95 text-danger shadow-sm backdrop-blur-sm";

type HyakutakeContinueWatchingCardProps = {
  entry: HyakutakeContinueWatchingEntry;
  className?: string;
};

export function HyakutakeContinueWatchingCard({
  entry,
  className,
}: HyakutakeContinueWatchingCardProps) {
  const imageUrl = hyakutakeContentFileUrl(entry.thumbnailId);
  const percent = hyakutakePlaybackProgressPercent(
    entry.currentTimeSeconds,
    entry.durationSeconds,
  );
  const positionLabel = formatPlayerTime(entry.currentTimeSeconds);

  return (
    <Link
      className={clsx(
        "group/card text-foreground block w-[13rem] shrink-0 snap-start no-underline sm:w-[13.75rem]",
        className,
      )}
      role="listitem"
      state={{ autoResumeSeconds: entry.currentTimeSeconds }}
      to={hyakutakePlayPath(entry.mediaId)}
    >
      <div
        className="bg-default/35 relative w-full overflow-hidden rounded-2xl shadow-md shadow-black/15 ring-1 ring-black/[0.04] transition-shadow duration-300 group-hover/card:shadow-lg group-hover/card:shadow-black/20"
        style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
      >
        {imageUrl ? (
          <SkeletonMediaImage
            alt={`${entry.title} cover`}
            className="h-full w-full"
            imageClassName="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.02]"
            skeletonClassName="rounded-2xl"
            src={imageUrl}
          />
        ) : (
          <div className="bg-default/60 text-muted flex h-full w-full items-center justify-center px-2 text-center text-sm">
            {entry.title}
          </div>
        )}
        <div className="absolute top-2 left-2 z-10">
          <HyakutakeMediaTypeBadge
            className={CONTINUE_WATCHING_BADGE_CLASS}
            mediaType={entry.mediaType}
          />
        </div>
        <HyakutakeContinueWatchingProgressBar className="h-[3px]" percent={percent} />
      </div>
      <div className="mt-3.5 flex min-h-[4.25rem] flex-col px-0.5">
        <p className="text-foreground line-clamp-1 text-[0.95rem] leading-snug font-semibold">
          {entry.title}
        </p>
        <p className="text-muted/90 mt-1 line-clamp-1 text-xs leading-snug">{entry.albumTitle}</p>
        <p className="text-accent mt-auto pt-2 text-sm font-semibold tabular-nums">
          {positionLabel}
        </p>
      </div>
    </Link>
  );
}