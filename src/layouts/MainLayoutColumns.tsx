import clsx from "clsx";
import type { ReactNode } from "react";

import { MUSIC_PLAYER_BAR_BOTTOM_OFFSET_CLASS } from "@/components/layout/music-player/constants";
import { MainColumns } from "@/components/layout/MainColumns";
import { QueuePanel } from "@/features/player/components/QueuePanel";
import { usePlayer } from "@/features/player";
import { LibrarySidebar } from "@/features/library";

type MainLayoutColumnsProps = {
  children: ReactNode;
};

export function MainLayoutColumns({ children }: MainLayoutColumnsProps) {
  const { currentTrack, queuePanelOpen, setQueuePanelOpen } = usePlayer();
  const showQueuePanel = queuePanelOpen && Boolean(currentTrack);
  const queuePanelBottomClass = currentTrack
    ? MUSIC_PLAYER_BAR_BOTTOM_OFFSET_CLASS
    : "bottom-0";

  return (
    <>
      <MainColumns
        firstColumn={<LibrarySidebar />}
        lastColumn={showQueuePanel ? <QueuePanel /> : null}
        showRightColumn={showQueuePanel}
      >
        {children}
      </MainColumns>

      {showQueuePanel ? (
        <div
          aria-hidden
          className="bg-black/50 fixed inset-0 z-20 lg:hidden"
          onClick={() => setQueuePanelOpen(false)}
        />
      ) : null}

      {showQueuePanel ? (
        <aside
          aria-label="Queue"
          className={clsx(
            "border-separator bg-background fixed top-16 right-0 z-30 w-full max-w-[280px] border-l shadow-xl lg:hidden",
            queuePanelBottomClass,
          )}
        >
          <QueuePanel />
        </aside>
      ) : null}
    </>
  );
}