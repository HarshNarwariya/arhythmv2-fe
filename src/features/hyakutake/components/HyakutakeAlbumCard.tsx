import { Card, Typography } from "@heroui/react";
import clsx from "clsx";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { HYAKUTAKE_ALBUM_THUMB_ASPECT } from "@/features/hyakutake/constants";

type HyakutakeAlbumCardProps = {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  className?: string;
};

export function HyakutakeAlbumCard({
  title,
  subtitle,
  imageUrl,
  className,
}: HyakutakeAlbumCardProps) {
  return (
    <Card
      className={clsx(
        "group/card w-[11.5rem] shrink-0 p-2 transition-colors",
        "hover:bg-default/35",
        className,
      )}
      role="listitem"
      variant="transparent"
    >
      <Card.Content className="flex flex-col gap-3 p-0">
        <div
          className="relative w-full overflow-hidden rounded-md bg-default/50 shadow-md shadow-black/20"
          style={{ aspectRatio: HYAKUTAKE_ALBUM_THUMB_ASPECT }}
        >
          {imageUrl ? (
            <SkeletonMediaImage
              alt={`${title} cover`}
              className="h-full w-full"
              draggable={false}
              imageClassName="select-none object-cover"
              skeletonClassName="rounded-md"
              src={imageUrl}
            />
          ) : (
            <div className="bg-default/60 text-muted flex h-full w-full items-center justify-center px-2 text-center text-sm">
              {title}
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          <Typography className="line-clamp-2 font-semibold leading-snug" type="body-sm">
            {title}
          </Typography>
          {subtitle ? (
            <Typography className="text-muted line-clamp-1 text-sm" type="body-sm">
              {subtitle}
            </Typography>
          ) : null}
        </div>
      </Card.Content>
    </Card>
  );
}