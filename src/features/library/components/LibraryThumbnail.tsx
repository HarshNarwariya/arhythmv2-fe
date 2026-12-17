import clsx from "clsx";
import { FiMusic } from "react-icons/fi";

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
      <img
        alt=""
        className={clsx("size-12 shrink-0 rounded-md object-cover shadow-sm", className)}
        height={48}
        src={imageUrl}
        width={48}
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