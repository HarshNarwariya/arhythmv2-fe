import { Button, Card } from "@heroui/react";
import clsx from "clsx";
import { FiPlay } from "react-icons/fi";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";

type MediaCardProps = {
  imageUrl?: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  className?: string;
  onPlay?: () => void;
};

export function MediaCard({
  imageUrl,
  imageAlt,
  title,
  subtitle,
  className,
  onPlay,
}: MediaCardProps) {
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
        <div className="relative aspect-square w-full overflow-hidden rounded-md bg-default/50 shadow-md shadow-black/20">
          {imageUrl ? (
            <SkeletonMediaImage
              alt={imageAlt}
              className="h-full w-full"
              draggable={false}
              imageClassName="select-none"
              skeletonClassName="rounded-md"
              src={imageUrl}
            />
          ) : (
            <div className="bg-default/60 text-muted flex h-full w-full items-center justify-center px-2 text-center text-sm">
              {title}
            </div>
          )}
          <Button
            isIconOnly
            aria-label={`Play ${title}`}
            className={clsx(
              "bg-success text-background absolute right-2 bottom-2 size-11",
              "translate-y-1 opacity-0 shadow-lg transition-all",
              "group-hover/card:translate-y-0 group-hover/card:opacity-100",
            )}
            size="sm"
            variant="primary"
            onPress={onPlay}
          >
            <FiPlay className="ms-0.5 size-5" fill="currentColor" />
          </Button>
        </div>
        <Card.Header className="min-w-0 gap-0.5 p-0 px-0.5 pb-1">
          <Card.Title className="truncate text-sm font-semibold">{title}</Card.Title>
          {subtitle ? (
            <Card.Description className="line-clamp-2 text-sm">{subtitle}</Card.Description>
          ) : null}
        </Card.Header>
      </Card.Content>
    </Card>
  );
}