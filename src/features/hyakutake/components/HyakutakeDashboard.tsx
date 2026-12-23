import { RecentHyakutakeAlbumsSection } from "@/features/hyakutake/components/RecentHyakutakeAlbumsSection";
import { RecommendedHyakutakeMediaSection } from "@/features/hyakutake/components/RecommendedHyakutakeMediaSection";

export function HyakutakeDashboard() {
  return (
    <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-8 px-4 py-8 md:px-6">
      <RecommendedHyakutakeMediaSection />
      <RecentHyakutakeAlbumsSection />
    </main>
  );
}