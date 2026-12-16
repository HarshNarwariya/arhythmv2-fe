import { AppHeader } from "@/components/layout/header";
import { MainColumns } from "@/components/layout/MainColumns";
import { MusicPlayerBar } from "@/components/layout/MusicPlayerBar";
import { LibrarySidebar } from "@/features/library";
import { LibrarySidebarProvider } from "@/features/library/context/LibrarySidebarContext";

export default function DefaultLayout({
  children = null,
}: {
  children?: React.ReactNode;
}) {
  return (
    <LibrarySidebarProvider>
      <div className="bg-background text-foreground flex h-dvh flex-col overflow-hidden">
        <AppHeader />
        <div className="flex min-h-0 flex-1 flex-col">
          <MainColumns firstColumn={<LibrarySidebar />}>{children}</MainColumns>
          <MusicPlayerBar />
        </div>
      </div>
    </LibrarySidebarProvider>
  );
}