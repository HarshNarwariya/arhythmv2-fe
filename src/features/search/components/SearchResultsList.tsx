import { Button } from "@heroui/react";
import clsx from "clsx";
import { FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { CatalogTextAvatar } from "@/features/catalog/components/CatalogTextAvatar";
import {
  actorPath,
  albumPath,
  artistPath,
  languagePath,
} from "@/features/catalog/catalog-paths";
import type { SearchListItem } from "@/features/search/build-search-list-items";
import {
  searchResultSubtitleClass,
  searchResultTitleClass,
} from "@/features/search/search-ui-styles";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

type SearchResultsListProps = {
  items: SearchListItem[];
  onPlaySong: (id: number) => void;
};

export function SearchResultsList({ items, onPlaySong }: SearchResultsListProps) {
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <p className="text-muted-foreground px-1 py-8 text-center text-sm">No more results.</p>
    );
  }

  return (
    <ul className="flex flex-col">
      {items.map((item) => {
        const imageUrl =
          "imageUrl" in item && item.imageUrl
            ? resolveCatalogMediaUrl(item.imageUrl)
            : undefined;

        const onActivate = () => {
          switch (item.kind) {
            case "artist":
              navigate(artistPath(item.id));
              break;
            case "album":
              navigate(albumPath(item.id));
              break;
            case "song":
              void onPlaySong(item.id);
              break;
            case "actor":
              navigate(actorPath(item.id));
              break;
            case "language":
              navigate(languagePath(item.id));
              break;
            default:
              break;
          }
        };

        return (
          <li key={`${item.kind}-${item.id}`}>
            <button
              className="hover:bg-default/45 flex w-full items-center gap-3 rounded-md px-1 py-2 text-left transition-colors"
              type="button"
              onClick={onActivate}
            >
              {imageUrl ? (
                <SkeletonMediaImage
                  alt=""
                  className={clsx("size-12 shrink-0", item.roundImage ? "rounded-full" : "rounded-md")}
                  imageClassName={item.roundImage ? "rounded-full" : "rounded-md"}
                  skeletonClassName={item.roundImage ? "rounded-full" : "rounded-md"}
                  src={imageUrl}
                />
              ) : item.kind === "language" ? (
                <CatalogTextAvatar
                  className="size-12 text-sm"
                  label={item.title}
                  shape={item.roundImage ? "circle" : "rounded"}
                />
              ) : (
                <div
                  aria-hidden
                  className={clsx(
                    "bg-default/60 text-muted-foreground flex size-12 shrink-0 items-center justify-center text-sm font-semibold uppercase",
                    item.roundImage ? "rounded-full" : "rounded-md",
                  )}
                >
                  {item.title.slice(0, 1)}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className={searchResultTitleClass}>{item.title}</p>
                <p className={searchResultSubtitleClass}>{item.subtitle}</p>
              </div>
              {item.kind === "artist" ? (
                <Button
                  isDisabled
                  className="pointer-events-none shrink-0 rounded-full px-4"
                  size="sm"
                  variant="secondary"
                >
                  Follow
                </Button>
              ) : (
                <Button
                  isDisabled
                  aria-label="Save (coming soon)"
                  className="text-muted shrink-0"
                  isIconOnly
                  size="sm"
                  variant="ghost"
                >
                  <FiPlus aria-hidden className="size-5" />
                </Button>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}