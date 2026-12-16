import clsx from "clsx";
import { FiMusic } from "react-icons/fi";

type LibraryThumbnailProps = {
  className?: string;
  label?: string;
};

export function LibraryThumbnail({ className, label = "Playlist cover" }: LibraryThumbnailProps) {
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