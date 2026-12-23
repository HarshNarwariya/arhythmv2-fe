import { Outlet } from "react-router-dom";

import { AppHeader } from "@/components/layout/header";
import { MusicPlayerBar } from "@/components/layout/MusicPlayerBar";
import { LibrarySidebarProvider } from "@/features/library/context/LibrarySidebarContext";
import { FullscreenNowPlaying } from "@/features/player/components/FullscreenNowPlaying";
import { PlayerAudioEngine } from "@/features/player/PlayerAudioEngine";
import { usePlayerStore } from "@/features/player/player-store";
import { MainLayoutColumns } from "@/layouts/MainLayoutColumns";

function AppShellChrome() {
  const fullscreenOpen = usePlayerStore((state) => state.fullscreenOpen);

  return (
    <>
      {!fullscreenOpen ? <AppHeader /> : null}
      <div className="flex min-h-0 flex-1 flex-col">
        {!fullscreenOpen ? (
          <MainLayoutColumns>
            <Outlet />
          </MainLayoutColumns>
        ) : null}
        {!fullscreenOpen ? <MusicPlayerBar /> : null}
      </div>
      <FullscreenNowPlaying />
    </>
  );
}

/** Persistent app chrome (library, player, queue) — survives child route changes. */
export function AppShell() {
  return (
    <LibrarySidebarProvider>
      <PlayerAudioEngine />
      <div className="bg-background text-foreground flex h-dvh flex-col overflow-hidden">
        <AppShellChrome />
      </div>
    </LibrarySidebarProvider>
  );
}