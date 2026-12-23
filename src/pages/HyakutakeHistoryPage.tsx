import { Button, Typography } from "@heroui/react";
import clsx from "clsx";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { HyakutakeHistoryCard } from "@/features/hyakutake/components/HyakutakeHistoryCard";
import { HyakutakeMediaPagination } from "@/features/hyakutake/components/HyakutakeMediaPagination";
import { HyakutakePageMain } from "@/features/hyakutake/components/HyakutakePageMain";
import { HYAKUTAKE_HISTORY_PAGE_SIZE } from "@/features/hyakutake/constants";
import { useHyakutakeMergedHistory } from "@/features/hyakutake/hooks/useHyakutakeMergedHistory";
import { useHyakutakeContinueWatchingStore } from "@/features/hyakutake/store/hyakutake-continue-watching-store";
import { useHyakutakeHistoryStore } from "@/features/hyakutake/store/hyakutake-history-store";
import { formatDocumentTitle } from "@/routes/document-title";

const HISTORY_GRID_CLASS =
  "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

function parsePageParam(raw: string | null) {
  const parsed = Number.parseInt(raw ?? "1", 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

export default function HyakutakeHistoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = useMemo(() => parsePageParam(searchParams.get("page")), [searchParams]);
  const entries = useHyakutakeMergedHistory();
  const clearHistory = useHyakutakeHistoryStore((state) => state.clearAll);
  const clearContinueWatching = useHyakutakeContinueWatchingStore((state) => state.clearAll);

  const count = entries.length;
  const totalPages = Math.max(1, Math.ceil(count / HYAKUTAKE_HISTORY_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageEntries = entries.slice(
    (safePage - 1) * HYAKUTAKE_HISTORY_PAGE_SIZE,
    safePage * HYAKUTAKE_HISTORY_PAGE_SIZE,
  );

  useEffect(() => {
    document.title = formatDocumentTitle("Your history");
  }, []);

  useEffect(() => {
    if (page > totalPages) {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          if (totalPages <= 1) {
            next.delete("page");
          } else {
            next.set("page", String(totalPages));
          }
          return next;
        },
        { replace: true },
      );
    }
  }, [page, setSearchParams, totalPages]);

  const handlePageChange = (nextPage: number) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (nextPage <= 1) {
          next.delete("page");
        } else {
          next.set("page", String(nextPage));
        }
        return next;
      },
      { replace: true },
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearHistory = () => {
    clearHistory();
    clearContinueWatching();
    setSearchParams({}, { replace: true });
  };

  return (
    <HyakutakePageMain className="gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-accent text-[0.68rem] font-bold tracking-[0.18em] uppercase">
            Your activity
          </p>
          <Typography className="text-3xl font-bold tracking-tight md:text-4xl" type="h1">
            History
          </Typography>
          {count > 0 ? (
            <Typography className="text-muted" type="body-sm">
              Recently opened albums and media on this device
            </Typography>
          ) : null}
        </div>
        {count > 0 ? (
          <Button size="sm" variant="secondary" onPress={handleClearHistory}>
            Clear history
          </Button>
        ) : null}
      </header>

      {count === 0 ? (
        <Typography className="text-muted" type="body-sm">
          Nothing here yet. Play something in Hyakutake and it will show up in your history.
        </Typography>
      ) : null}

      {pageEntries.length > 0 ? (
        <>
          <ul className={clsx(HISTORY_GRID_CLASS, "m-0 list-none p-0")}>
            {pageEntries.map((entry) => (
              <li key={entry.mediaId} className="min-w-0">
                <HyakutakeHistoryCard entry={entry} />
              </li>
            ))}
          </ul>
          <HyakutakeMediaPagination
            page={safePage}
            pageSize={HYAKUTAKE_HISTORY_PAGE_SIZE}
            totalCount={count}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      ) : null}
    </HyakutakePageMain>
  );
}