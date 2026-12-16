import clsx from "clsx";
import type { ReactNode } from "react";

import {
  LIBRARY_SIDEBAR_COLLAPSED_WIDTH_PX,
  LIBRARY_SIDEBAR_EXPANDED_WIDTH_PX,
} from "@/features/library/constants";
import { useLibrarySidebar } from "@/features/library/context/LibrarySidebarContext";

/** Spotify-style shell: fixed side rails + fluid center. */
export const MAIN_LAYOUT_LEFT_MAX_PX = LIBRARY_SIDEBAR_EXPANDED_WIDTH_PX;
export const MAIN_LAYOUT_RIGHT_MAX_PX = 280;

type MainColumnsProps = {
  children: ReactNode;
  firstColumn?: ReactNode;
  lastColumn?: ReactNode;
  showRightColumn?: boolean;
};

export function MainColumns({
  children,
  firstColumn,
  lastColumn,
  showRightColumn = false,
}: MainColumnsProps) {
  const { collapsed } = useLibrarySidebar();
  const leftWidth = collapsed
    ? LIBRARY_SIDEBAR_COLLAPSED_WIDTH_PX
    : LIBRARY_SIDEBAR_EXPANDED_WIDTH_PX;

  const rightColumnClass = showRightColumn
    ? collapsed
      ? "lg:grid-cols-[72px_minmax(0,1fr)_minmax(0,280px)]"
      : "lg:grid-cols-[minmax(0,338px)_minmax(0,1fr)_minmax(0,280px)]"
    : collapsed
      ? "lg:grid-cols-[72px_minmax(0,1fr)]"
      : "lg:grid-cols-[minmax(0,338px)_minmax(0,1fr)]";

  return (
    <div className={clsx("grid min-h-0 flex-1 grid-cols-1", rightColumnClass)}>
      <aside
        aria-label="Library"
        className="border-separator hidden min-h-0 overflow-auto border-r lg:block"
        style={{ maxWidth: leftWidth, width: leftWidth }}
      >
        {firstColumn}
      </aside>
      <section
        aria-label="Main content"
        className={clsx(
          "@container/main border-separator min-h-0 min-w-0 overflow-auto",
          showRightColumn && "lg:border-r",
        )}
      >
        {children}
      </section>
      {showRightColumn ? (
        <aside
          aria-label="Queue"
          className="border-separator hidden min-h-0 max-w-[280px] overflow-hidden lg:block"
        >
          {lastColumn}
        </aside>
      ) : null}
    </div>
  );
}