import clsx from "clsx";
import { Link } from "react-router-dom";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { HyakutakeMediaHoverActionIcon } from "@/features/hyakutake/components/HyakutakeMediaHoverActionIcon";
import { HyakutakeMediaTypeBadge } from "@/features/hyakutake/components/HyakutakeMediaTypeBadge";
import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";
import type { HyakutakeMediaType } from "@/features/hyakutake/types";

type HyakutakeShelfCardProps = {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  to: string;
  className?: string;
  /** Faint index on the artwork, e.g. "01". */
  indexLabel?: string;
  /** Badge on cover corner, e.g. item count. */
  badgeLabel?: string;
  /** When set, shows type badge and hover action (recommended media shelves). */
  mediaType?: HyakutakeMediaType;
};

export function HyakutakeShelfCard({
  title,
  subtitle,
  imageUrl,
  to,
  className,
  indexLabel,
  badgeLabel,
  mediaType,
}: HyakutakeShelfCardProps) {
  return (
    <Link
      className={clsx(
        "group/card text-foreground block w-[11.5rem] shrink-0 snap-start rounded-xl no-underline",
        "transition-transform duration-300 hover:-translate-y-0.5",
        "focus-visible:outline-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
        className,
      )}
      role="listitem"
      to={to}
    >
      <div
        className="bg-default/40 relative w-full overflow-hidden rounded-xl shadow-lg shadow-black/20 ring-1 ring-black/5"
        style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
      >
        {imageUrl ? (
          <SkeletonMediaImage
            alt={`${title} cover`}
            className="h-full w-full"
            draggable={false}
            imageClassName="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
            skeletonClassName="rounded-xl"
            src={imageUrl}
          />
        ) : (
          <div className="bg-default/60 text-muted flex h-full w-full items-center justify-center px-2 text-center text-sm">
            {title}
          </div>
        )}
        {mediaType ? <HyakutakeMediaHoverActionIcon mediaType={mediaType} /> : null}
        {mediaType ? (
          <div className="absolute top-2 left-2 z-20">
            <HyakutakeMediaTypeBadge mediaType={mediaType} />
          </div>
        ) : null}
        {indexLabel ? (
          <span className="pointer-events-none absolute bottom-2 left-2 text-4xl font-bold tracking-tight text-white/25 select-none">
            {indexLabel}
          </span>
        ) : null}
        {badgeLabel ? (
          <span className="bg-background/92 text-foreground absolute top-2 right-2 flex size-7 items-center justify-center rounded-full text-xs font-bold shadow-sm ring-1 ring-black/5">
            {badgeLabel}
          </span>
        ) : null}
      </div>
      <div className="mt-3.5 min-w-0 px-0.5">
        <p className="text-foreground line-clamp-2 text-[0.95rem] leading-snug font-semibold">
          {title}
        </p>
        {subtitle ? (
          <p className="text-muted mt-1 line-clamp-1 text-xs leading-snug">{subtitle}</p>
        ) : null}
      </div>
    </Link>
  );
}