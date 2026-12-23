import clsx from "clsx";
import { Link } from "react-router-dom";
import { FiFileText } from "react-icons/fi";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { HyakutakeMediaHoverActionIcon } from "@/features/hyakutake/components/HyakutakeMediaHoverActionIcon";
import { HyakutakeMediaTypeBadge } from "@/features/hyakutake/components/HyakutakeMediaTypeBadge";
import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";
import { formatHyakutakeDuration } from "@/features/hyakutake/lib/format-hyakutake-duration";
import { formatHyakutakeEntryLabel } from "@/features/hyakutake/lib/format-hyakutake-entry-label";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import { hyakutakeMediaThumbnailFileId } from "@/features/hyakutake/lib/hyakutake-media-thumbnail";
import { hyakutakePlayPath } from "@/features/hyakutake/hyakutake-paths";
import type { HyakutakeMedia } from "@/features/hyakutake/types";

type HyakutakeAlbumMediaCardProps = {
  media: HyakutakeMedia;
  className?: string;
};

function MediaThumbnailPlaceholder({ media }: { media: HyakutakeMedia }) {
  if (media.media_type === "text") {
    const preview = media.text_content.trim();
    return (
      <div className="bg-default/35 text-muted flex h-full w-full flex-col items-center justify-center gap-2 px-3 text-center">
        <FiFileText aria-hidden className="size-8 shrink-0 opacity-80" />
        {preview ? (
          <p className="line-clamp-4 text-xs leading-relaxed">{preview}</p>
        ) : (
          <p className="text-xs">Text</p>
        )}
      </div>
    );
  }

  return (
    <div className="bg-default/45 text-muted flex h-full w-full items-center justify-center px-2 text-center text-xs">
      No preview
    </div>
  );
}

export function HyakutakeAlbumMediaCard({ media, className }: HyakutakeAlbumMediaCardProps) {
  const thumbnailUrl = hyakutakeContentFileUrl(hyakutakeMediaThumbnailFileId(media));
  const durationLabel = formatHyakutakeDuration(media.duration_seconds);
  const entryLabel = formatHyakutakeEntryLabel(media.order);

  return (
    <Link
      className={clsx(
        "group/card text-foreground flex flex-col gap-3 no-underline",
        "focus-visible:outline-accent rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
        className,
      )}
      to={hyakutakePlayPath(media.id)}
    >
      <div
        className="bg-default/30 relative w-full overflow-hidden rounded-xl shadow-md shadow-black/15 ring-1 ring-black/5 transition-shadow duration-300 group-hover/card:shadow-lg group-hover/card:shadow-black/20"
        style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
      >
        {thumbnailUrl ? (
          <SkeletonMediaImage
            alt={`${media.title} thumbnail`}
            className="h-full w-full"
            imageClassName="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.02]"
            skeletonClassName="rounded-xl"
            src={thumbnailUrl}
          />
        ) : (
          <MediaThumbnailPlaceholder media={media} />
        )}
        <HyakutakeMediaHoverActionIcon mediaType={media.media_type} />
        <div className="absolute top-2 left-2 z-20">
          <HyakutakeMediaTypeBadge mediaType={media.media_type} />
        </div>
        {durationLabel ? (
          <span className="absolute right-2 bottom-2 z-20 rounded-md bg-black/70 px-1.5 py-0.5 text-[0.65rem] font-semibold text-white tabular-nums">
            {durationLabel}
          </span>
        ) : null}
      </div>
      <div className="min-w-0 px-0.5">
        <p className="text-foreground line-clamp-2 text-sm leading-snug font-semibold">{media.title}</p>
        <p className="text-muted mt-1 text-xs tracking-wide">{entryLabel}</p>
      </div>
    </Link>
  );
}