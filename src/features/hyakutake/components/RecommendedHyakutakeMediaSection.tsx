import { Typography } from "@heroui/react";

import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { CATALOG_SHELF_SKELETON_COUNT } from "@/features/catalog/constants";
import { HyakutakeSection } from "@/features/hyakutake/components/HyakutakeSection";
import { HyakutakeShelfCard } from "@/features/hyakutake/components/HyakutakeShelfCard";
import { HyakutakeShelfCardSkeleton } from "@/features/hyakutake/components/HyakutakeShelfCardSkeleton";
import { HyakutakeShelfNavButtons } from "@/features/hyakutake/components/HyakutakeShelfNavButtons";
import { HyakutakeShelfRow } from "@/features/hyakutake/components/HyakutakeShelfRow";
import { HYAKUTAKE_HOME_SHELF_LIMIT } from "@/features/hyakutake/constants";
import { useHyakutakeShelfScroll } from "@/features/hyakutake/hooks/useHyakutakeShelfScroll";
import { useRecommendedHyakutakeMedia } from "@/features/hyakutake/hooks/useRecommendedHyakutakeMedia";
import { hyakutakePlayPath } from "@/features/hyakutake/hyakutake-paths";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import { hyakutakeMediaThumbnailFileId } from "@/features/hyakutake/lib/hyakutake-media-thumbnail";
import { hyakutakeMediaTypeLabel } from "@/features/hyakutake/lib/hyakutake-media-labels";

const skeletonKeys = createSkeletonKeys("hyakutake-recommended", CATALOG_SHELF_SKELETON_COUNT);

export function RecommendedHyakutakeMediaSection() {
  const { media, loading, error } = useRecommendedHyakutakeMedia(HYAKUTAKE_HOME_SHELF_LIMIT);
  const { scrollRef, canScrollBack, canScrollForward, scrollByPage, onScroll } =
    useHyakutakeShelfScroll([media.length, loading]);

  return (
    <HyakutakeSection
      eyebrow="Today"
      headerEnd={
        !loading && media.length > 0 ? (
          <HyakutakeShelfNavButtons
            canScrollBack={canScrollBack}
            canScrollForward={canScrollForward}
            onScrollBack={() => scrollByPage(-1)}
            onScrollForward={() => scrollByPage(1)}
          />
        ) : null
      }
      title="Recommended for you"
      titleAside={
        media.length > 0 ? (
          <>
            <span className="text-accent font-bold tabular-nums">{media.length}</span>
            <span>picks</span>
          </>
        ) : null
      }
    >
      {loading ? (
        <div
          aria-busy="true"
          aria-label="Loading recommended for today"
          className="flex flex-row gap-4 overflow-hidden"
          role="status"
        >
          {skeletonKeys.map((key) => (
            <HyakutakeShelfCardSkeleton key={key} />
          ))}
        </div>
      ) : null}

      {!loading && error ? (
        <Typography className="text-danger" type="body-sm">
          {error}
        </Typography>
      ) : null}

      {!loading && !error && media.length > 0 ? (
        <HyakutakeShelfRow
          ariaLabel="Recommended for today"
          scrollRef={scrollRef}
          onScroll={onScroll}
        >
          {media.map((item, index) => (
            <HyakutakeShelfCard
              key={item.id}
              imageUrl={hyakutakeContentFileUrl(hyakutakeMediaThumbnailFileId(item))}
              indexLabel={String(index + 1).padStart(2, "0")}
              mediaType={item.media_type}
              subtitle={`${item.album_title} · ${hyakutakeMediaTypeLabel(item.media_type)}`}
              title={item.title}
              to={hyakutakePlayPath(item.id)}
            />
          ))}
        </HyakutakeShelfRow>
      ) : null}

      {!loading && !error && media.length === 0 ? (
        <Typography className="text-muted" type="body-sm">
          No recommendations yet.
        </Typography>
      ) : null}
    </HyakutakeSection>
  );
}