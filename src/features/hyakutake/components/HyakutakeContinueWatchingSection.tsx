import { useMemo } from "react";

import { HyakutakeContinueWatchingCard } from "@/features/hyakutake/components/HyakutakeContinueWatchingCard";
import { HyakutakeContinueWatchingHero } from "@/features/hyakutake/components/HyakutakeContinueWatchingHero";
import { HyakutakeShelfNavButtons } from "@/features/hyakutake/components/HyakutakeShelfNavButtons";
import { HyakutakeShelfRow } from "@/features/hyakutake/components/HyakutakeShelfRow";
import { HYAKUTAKE_CONTINUE_WATCHING_LIMIT } from "@/features/hyakutake/constants";
import { useHyakutakeShelfScroll } from "@/features/hyakutake/hooks/useHyakutakeShelfScroll";
import { useHyakutakeContinueWatchingStore } from "@/features/hyakutake/store/hyakutake-continue-watching-store";
import type { HyakutakeMediaType } from "@/features/hyakutake/types";

const RESUMABLE_TYPES = new Set<HyakutakeMediaType>(["video", "audio"]);

export function HyakutakeContinueWatchingSection() {
  const byMediaId = useHyakutakeContinueWatchingStore((state) => state.byMediaId);
  const listEntries = useHyakutakeContinueWatchingStore((state) => state.listEntries);
  const entries = useMemo(() => {
    return listEntries(HYAKUTAKE_CONTINUE_WATCHING_LIMIT).filter((entry) =>
      RESUMABLE_TYPES.has(entry.mediaType),
    );
  }, [byMediaId, listEntries]);

  const featured = entries[0];
  const shelfEntries = entries.length > 1 ? entries.slice(1) : [];

  const { scrollRef, canScrollBack, canScrollForward, scrollByPage, onScroll } =
    useHyakutakeShelfScroll([shelfEntries.length]);

  if (!featured) {
    return null;
  }

  return (
    <section className="flex flex-col gap-10">
      <HyakutakeContinueWatchingHero entry={featured} />

      {shelfEntries.length > 0 ? (
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-muted text-[0.7rem] font-semibold tracking-[0.22em] uppercase">
              Continue watching
            </p>
            <HyakutakeShelfNavButtons
              canScrollBack={canScrollBack}
              canScrollForward={canScrollForward}
              onScrollBack={() => scrollByPage(-1)}
              onScrollForward={() => scrollByPage(1)}
            />
          </div>
          <HyakutakeShelfRow
            ariaLabel="Continue watching"
            scrollRef={scrollRef}
            onScroll={onScroll}
          >
            {shelfEntries.map((entry) => (
              <HyakutakeContinueWatchingCard key={entry.mediaId} entry={entry} />
            ))}
          </HyakutakeShelfRow>
        </div>
      ) : null}
    </section>
  );
}