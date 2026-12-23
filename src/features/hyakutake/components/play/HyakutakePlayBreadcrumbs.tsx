import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

import {
  HYAKUTAKE_HOME_PATH,
  hyakutakeAlbumPath,
} from "@/features/hyakutake/hyakutake-paths";

type HyakutakePlayBreadcrumbsProps = {
  albumId: number;
  albumTitle: string;
  mediaTitle: string;
  positionLabel?: string;
};

export function HyakutakePlayBreadcrumbs({
  albumId,
  albumTitle,
  mediaTitle,
  positionLabel,
}: HyakutakePlayBreadcrumbsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <nav aria-label="Breadcrumb" className="text-muted text-sm">
        <ol className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
          <li>
            <Link className="text-accent hover:text-accent/85 font-medium no-underline" to={HYAKUTAKE_HOME_PATH}>
              Shelf
            </Link>
          </li>
          <li aria-hidden className="flex items-center">
            <FiChevronRight className="size-4 opacity-60" />
          </li>
          <li>
            <Link
              className="text-accent hover:text-accent/85 font-medium no-underline"
              to={hyakutakeAlbumPath(albumId)}
            >
              {albumTitle}
            </Link>
          </li>
          <li aria-hidden className="flex items-center">
            <FiChevronRight className="size-4 opacity-60" />
          </li>
          <li className="text-foreground/85 line-clamp-1 font-medium">{mediaTitle}</li>
        </ol>
      </nav>
      {positionLabel ? (
        <span className="bg-surface-secondary border-separator/70 text-foreground shrink-0 rounded-full border px-3 py-1 text-sm font-semibold tabular-nums">
          {positionLabel}
        </span>
      ) : null}
    </div>
  );
}