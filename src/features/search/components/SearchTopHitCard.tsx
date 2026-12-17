import clsx from "clsx";
import { FiPlay } from "react-icons/fi";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import type { SearchTopHit } from "@/features/search/build-search-list-items";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

type SearchTopHitCardProps = {
  hit: SearchTopHit;
  onOpen: () => void;
  onPlay: () => void;
  className?: string;
};

export function SearchTopHitCard({ hit, onOpen, onPlay, className }: SearchTopHitCardProps) {
  const imageUrl = resolveCatalogMediaUrl(hit.imageUrl);
  const isRound = hit.kind === "artist";

  return (
    <div
      className={clsx(
        "bg-default/45 hover:bg-default/55 flex w-full cursor-pointer items-center gap-4 rounded-lg p-3 text-left transition-colors",
        className,
      )}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
    >
      {imageUrl ? (
        <SkeletonMediaImage
          alt=""
          className={clsx(
            "size-14 shrink-0 shadow-md",
            isRound ? "rounded-full" : "rounded-md",
          )}
          imageClassName={isRound ? "rounded-full" : "rounded-md"}
          skeletonClassName={isRound ? "rounded-full" : "rounded-md"}
          src={imageUrl}
        />
      ) : (
        <div
          aria-hidden
          className={clsx(
            "bg-default/70 flex size-14 shrink-0 items-center justify-center text-lg font-bold uppercase",
            isRound ? "rounded-full" : "rounded-md",
          )}
        >
          {hit.title.slice(0, 1)}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-foreground line-clamp-2 text-base font-bold leading-snug">{hit.title}</p>
        <p className="text-muted-foreground mt-0.5 truncate text-sm">{hit.subtitle}</p>
      </div>
      <button
        aria-label={`Play ${hit.title}`}
        className="bg-success text-background inline-flex size-12 shrink-0 items-center justify-center rounded-full shadow-lg"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onPlay();
        }}
      >
        <FiPlay className="ms-0.5 size-6" fill="currentColor" />
      </button>
    </div>
  );
}