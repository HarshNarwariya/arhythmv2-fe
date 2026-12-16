import { AppHeader } from "@/components/layout/header";
import { MainColumns } from "@/components/layout/MainColumns";
import { MusicPlayerBar } from "@/components/layout/MusicPlayerBar";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-foreground flex h-dvh flex-col overflow-hidden">
      <AppHeader />
      <div className="flex min-h-0 flex-1 flex-col">
        <MainColumns>{children}</MainColumns>
        <MusicPlayerBar />
      </div>
    </div>
  );
}