import { Avatar, Button, Card } from "@heroui/react";
import clsx from "clsx";
import { FiPlay } from "react-icons/fi";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { artistInitials } from "@/features/catalog/utils/artist-initials";

type ArtistCircleCardProps = {
  imageUrl?: string;
  name: string;
  className?: string;
  onPlay?: () => void;
};

export function ArtistCircleCard({
  imageUrl,
  name,
  className,
  onPlay,
}: ArtistCircleCardProps) {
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
        <div className="relative aspect-square w-full">
          {imageUrl ? (
            <SkeletonMediaImage
              alt={`${name} photo`}
              className="size-full rounded-full shadow-md shadow-black/20"
              imageClassName="rounded-full"
              skeletonClassName="rounded-full"
              src={imageUrl}
            />
          ) : (
            <Avatar className="size-full rounded-full shadow-md shadow-black/20">
              <Avatar.Fallback className="text-lg font-semibold">
                {artistInitials(name)}
              </Avatar.Fallback>
            </Avatar>
          )}
          <Button
            isIconOnly
            aria-label={`Play ${name}`}
            className={clsx(
              "bg-success text-background absolute right-1 bottom-1 size-11",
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
          <Card.Title className="truncate text-sm font-semibold">{name}</Card.Title>
          <Card.Description className="text-sm">Artist</Card.Description>
        </Card.Header>
      </Card.Content>
    </Card>
  );
}