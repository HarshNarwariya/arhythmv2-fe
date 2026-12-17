import clsx from "clsx";
import { FiMusic } from "react-icons/fi";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";

type LibraryThumbnailProps = {
  className?: string;
  imageUrl?: string;
  label?: string;
};

export function LibraryThumbnail({
  className,
  imageUrl,
  label = "Playlist cover",
}: LibraryThumbnailProps) {
  if (imageUrl) {
    return (
      <SkeletonMediaImage
        alt={label}
        className={clsx("size-12 shrink-0 shadow-sm", className)}
        imageClassName="rounded-md"
        skeletonClassName="rounded-md"
        src={imageUrl}
      />
    );
  }

  return (
    <div
      aria-hidden={label ? undefined : true}
      className={clsx(
        "bg-surface flex size-12 shrink-0 items-center justify-center rounded-md",
        className,
      )}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <FiMusic className="text-muted size-5" />
    </div>
  );
}