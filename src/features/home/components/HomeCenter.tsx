import { MainContentFooter } from "@/components/layout/main-footer";
import { PopularAlbumsAndSinglesSection } from "@/features/catalog/components/PopularAlbumsAndSinglesSection";
import { PopularArtistsSection } from "@/features/catalog/components/PopularArtistsSection";
import { RecommendedForTodaySection } from "@/features/catalog/components/RecommendedForTodaySection";
import { HomeFeedFilterBadges } from "@/features/home/components/HomeFeedFilterBadges";

export function HomeCenter() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-6">
      <HomeFeedFilterBadges />
      <RecommendedForTodaySection />
      <PopularAlbumsAndSinglesSection />
      <PopularArtistsSection />
      <MainContentFooter />
    </div>
  );
}