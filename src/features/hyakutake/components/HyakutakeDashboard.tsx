import { HyakutakeContinueWatchingSection } from "@/features/hyakutake/components/HyakutakeContinueWatchingSection";
import { RecentHyakutakeAlbumsSection } from "@/features/hyakutake/components/RecentHyakutakeAlbumsSection";
import { RecommendedHyakutakeMediaSection } from "@/features/hyakutake/components/RecommendedHyakutakeMediaSection";
import { HyakutakePageMain } from "@/features/hyakutake/components/HyakutakePageMain";

export function HyakutakeDashboard() {
  return (
    <HyakutakePageMain>
      <HyakutakeContinueWatchingSection />
      <RecommendedHyakutakeMediaSection />
      <RecentHyakutakeAlbumsSection />
    </HyakutakePageMain>
  );
}