import { RecentHyakutakeAlbumsSection } from "@/features/hyakutake/components/RecentHyakutakeAlbumsSection";

export function HyakutakeDashboard() {
  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-8 md:px-6">
      <RecentHyakutakeAlbumsSection />
    </main>
  );
}