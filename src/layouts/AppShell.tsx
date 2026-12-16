import { Outlet } from "react-router-dom";

import { AppHeader } from "@/components/layout/header";
import { MusicPlayerBar } from "@/components/layout/MusicPlayerBar";
import { LibrarySidebarProvider } from "@/features/library/context/LibrarySidebarContext";
import { MainLayoutColumns } from "@/layouts/MainLayoutColumns";

/** Persistent app chrome (library, player, queue) — survives child route changes. */
export function AppShell() {
  return (
    <LibrarySidebarProvider>
      <div className="bg-background text-foreground flex h-dvh flex-col overflow-hidden">
        <AppHeader />
        <div className="flex min-h-0 flex-1 flex-col">
          <MainLayoutColumns>
            <Outlet />
          </MainLayoutColumns>
          <MusicPlayerBar />
        </div>
      </div>
    </LibrarySidebarProvider>
  );
}