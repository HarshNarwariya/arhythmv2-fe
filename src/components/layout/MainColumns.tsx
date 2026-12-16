import type { ReactNode } from "react";

/** Spotify-style shell: fixed side rails + fluid center. */
export const MAIN_LAYOUT_LEFT_MAX_PX = 338;
export const MAIN_LAYOUT_RIGHT_MAX_PX = 280;

type MainColumnsProps = {
  children: ReactNode;
  firstColumn?: ReactNode;
  lastColumn?: ReactNode;
};

export function MainColumns({
  children,
  firstColumn,
  lastColumn,
}: MainColumnsProps) {
  return (
    <div
      className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,338px)_minmax(0,1fr)_minmax(0,280px)]"
    >
      <aside
        aria-label="Library"
        className="border-separator hidden min-h-0 max-w-[338px] overflow-auto border-r lg:block"
      >
        {firstColumn}
      </aside>
      <section
        aria-label="Main content"
        className="border-separator min-h-0 min-w-0 overflow-auto lg:border-r"
      >
        {children}
      </section>
      <aside
        aria-label="Now playing details"
        className="border-separator hidden min-h-0 max-w-[280px] overflow-auto lg:block"
      >
        {lastColumn}
      </aside>
    </div>
  );
}