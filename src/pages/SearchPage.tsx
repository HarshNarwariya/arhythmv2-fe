import { Spinner, Typography } from "@heroui/react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import { albumPath, artistPath } from "@/features/catalog/catalog-paths";
import { usePlayer } from "@/features/player/use-player";
import {
  buildSearchListItems,
  pickSearchTopHit,
} from "@/features/search/build-search-list-items";
import { SearchFilterChips } from "@/features/search/components/SearchFilterChips";
import { SearchResultsList } from "@/features/search/components/SearchResultsList";
import { SearchTopHitCard } from "@/features/search/components/SearchTopHitCard";
import { useDebouncedValue } from "@/features/search/hooks/useDebouncedValue";
import { parseSearchFilter } from "@/features/search/search-filters";
import { useSearchDraftStore } from "@/features/search/search-draft-store";
import type { CatalogSearchResponse } from "@/features/search/types";

const SEARCH_PAGE_LIMIT = 24;

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q")?.trim() ?? "";
  const draft = useSearchDraftStore((state) => state.draft);
  const setDraft = useSearchDraftStore((state) => state.setDraft);
  const debouncedDraft = useDebouncedValue(draft, 280);
  const query = debouncedDraft.trim() || urlQuery;
  const actorId = searchParams.get("actor_id");
  const languageId = searchParams.get("language_id");
  const filter = parseSearchFilter(searchParams.get("filter"));

  useEffect(() => {
    if (urlQuery && !draft) {
      setDraft(urlQuery);
    }
  }, [draft, setDraft, urlQuery]);

  const { playAlbum, playArtist, playSongById } = usePlayer();
  const [data, setData] = useState<CatalogSearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const isScopedBrowse = Boolean(actorId || languageId);

  useEffect(() => {
    let cancelled = false;

    if (!query && !actorId && !languageId) {
      setData(null);
      setLoading(false);
      setError(false);
      return;
    }

    setLoading(true);
    setError(false);

    const params = actorId
      ? { actor_id: Number(actorId), limit: SEARCH_PAGE_LIMIT }
      : languageId
        ? { language_id: Number(languageId), limit: SEARCH_PAGE_LIMIT }
        : { q: query, limit: SEARCH_PAGE_LIMIT };

    void catalogApi
      .search(params)
      .then((response) => {
        if (!cancelled) {
          setData(response.data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setData(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [actorId, languageId, query]);

  const topHit = useMemo(() => (data ? pickSearchTopHit(data, filter) : null), [data, filter]);

  const listItems = useMemo(
    () => (data ? buildSearchListItems(data, filter, topHit) : []),
    [data, filter, topHit],
  );

  const openTopHit = () => {
    if (!topHit) {
      return;
    }
    switch (topHit.kind) {
      case "artist":
        navigate(artistPath(topHit.id));
        break;
      case "album":
        navigate(albumPath(topHit.id));
        break;
      case "song":
        break;
      default:
        break;
    }
  };

  const playTopHit = () => {
    if (!topHit) {
      return;
    }
    switch (topHit.kind) {
      case "artist":
        void playArtist(topHit.id, topHit.title);
        break;
      case "album":
        void playAlbum(topHit.id, topHit.title);
        break;
      case "song":
        void playSongById(topHit.id);
        break;
      default:
        break;
    }
  };

  const showFilters = Boolean(query.trim()) && !isScopedBrowse;

  return (
    <div className="flex h-full min-h-0 flex-col">
      {showFilters || isScopedBrowse ? (
        <div className="border-separator/60 shrink-0 space-y-3 border-b px-4 py-4 md:px-6">
          {isScopedBrowse ? (
            <Typography className="text-foreground text-xl font-bold" type="body-sm">
              {data?.actor
                ? data.actor.name
                : data?.language
                  ? data.language.name
                  : "Browse"}
            </Typography>
          ) : null}
          {showFilters ? <SearchFilterChips activeFilter={filter} query={query} /> : null}
        </div>
      ) : null}

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 md:px-6">
        {!query && !actorId && !languageId ? (
          <Typography className="text-muted-foreground text-sm" type="body-sm">
            Use the search bar above to find artists, albums, songs, actors, or languages.
          </Typography>
        ) : null}

        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : null}

        {error ? (
          <Typography className="text-danger text-sm" type="body-sm">
            Could not load search results.
          </Typography>
        ) : null}

        {!loading && data ? (
          <div className="flex w-full flex-col gap-4">
            {topHit ? (
              <SearchTopHitCard
                hit={topHit}
                onOpen={topHit.kind === "song" ? playTopHit : openTopHit}
                onPlay={playTopHit}
              />
            ) : null}
            <SearchResultsList items={listItems} onPlaySong={playSongById} />
            {topHit === null && listItems.length === 0 ? (
              <Typography className="text-muted-foreground py-8 text-center text-sm" type="body-sm">
                No matches found.
              </Typography>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}