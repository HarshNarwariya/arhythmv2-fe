import clsx from "clsx";
import { InputGroup, Spinner, TextField } from "@heroui/react";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { FiArrowDown, FiArrowUp, FiCornerDownLeft, FiFolder, FiSearch, FiX } from "react-icons/fi";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { parseSearchFilter } from "@/features/search/search-filters";

import { siteConfig } from "@/config/site";
import { catalogApi } from "@/features/catalog/api/catalog-api";
import {
  actorPath,
  albumPath,
  artistPath,
  languagePath,
} from "@/features/catalog/catalog-paths";
import { usePlayer } from "@/features/player/use-player";
import { buildSearchSuggestions } from "@/features/search/build-search-suggestions";
import { SearchMatchText } from "@/features/search/components/SearchMatchText";
import { useDebouncedValue } from "@/features/search/hooks/useDebouncedValue";
import { useSearchDraftStore } from "@/features/search/search-draft-store";
import { EMPTY_SEARCH_PATH, hasSearchQuery, searchResultsPath } from "@/features/search/search-paths";
import {
  searchDropdownHintClass,
  searchDropdownKbdClass,
  searchDropdownPanelClass,
  searchFieldGroupClass,
  searchFieldInputClass,
  searchFieldSuffixClass,
  searchResultRowClass,
  searchResultSubtitleClass,
  searchResultTitleClass,
  searchSuffixIconButtonClass,
  searchSuggestionRowClass,
} from "@/features/search/search-ui-styles";
import type { CatalogSearchResponse } from "@/features/search/types";
import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { ListRowSkeleton } from "@/components/ui/skeletons/ListRowSkeleton";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { CatalogTextAvatar } from "@/features/catalog/components/CatalogTextAvatar";
import { placeholderDisabledClass } from "@/lib/placeholder-ui";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

const SUFFIX_ICON_CLASS = "size-4 shrink-0 stroke-[2]";
const headerSearchLoadingKeys = createSkeletonKeys("header-search-loading", 4);

type HeaderSearchProps = {
  className?: string;
};

type SearchMenuItem =
  | { id: string; kind: "suggestion"; label: string }
  | { id: string; kind: "artist"; artistId: number; name: string; imageUrl?: string }
  | { id: string; kind: "album"; albumId: number; title: string; artists: string[]; imageUrl?: string }
  | { id: string; kind: "song"; songId: number; title: string; subtitle: string; imageUrl?: string }
  | { id: string; kind: "actor"; actorId: number; name: string; imageUrl?: string }
  | { id: string; kind: "language"; languageId: number; name: string };

const DROPDOWN_LIMIT = 8;

function buildMenuItems(data: CatalogSearchResponse, suggestions: string[]): SearchMenuItem[] {
  const items: SearchMenuItem[] = suggestions.map((label) => ({
    id: `suggestion-${label}`,
    kind: "suggestion",
    label,
  }));

  for (const artist of data.artists) {
    items.push({
      id: `artist-${artist.id}`,
      kind: "artist",
      artistId: artist.id,
      name: artist.name,
      imageUrl: resolveCatalogMediaUrl(artist.thumbnail_300),
    });
  }
  for (const album of data.albums) {
    items.push({
      id: `album-${album.id}`,
      kind: "album",
      albumId: album.id,
      title: album.title,
      artists: album.artists,
      imageUrl: resolveCatalogMediaUrl(album.thumbnail_300),
    });
  }
  for (const song of data.songs) {
    items.push({
      id: `song-${song.id}`,
      kind: "song",
      songId: song.id,
      title: song.original_name,
      subtitle: song.artists.join(", "),
      imageUrl: resolveCatalogMediaUrl(song.thumbnail_300),
    });
  }
  for (const actor of data.actors) {
    items.push({
      id: `actor-${actor.id}`,
      kind: "actor",
      actorId: actor.id,
      name: actor.name,
      imageUrl: resolveCatalogMediaUrl(actor.thumbnail_300),
    });
  }
  for (const language of data.languages) {
    items.push({
      id: `language-${language.id}`,
      kind: "language",
      languageId: language.id,
      name: language.name,
    });
  }

  return items;
}

export function HeaderSearch({ className }: HeaderSearchProps) {
  const listboxId = useId();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const onSearchRoute = location.pathname === "/search";
  const headerDropdownEnabled = !onSearchRoute;

  const { playSongById } = usePlayer();
  const setSearchDraft = useSearchDraftStore((state) => state.setDraft);

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CatalogSearchResponse | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const debouncedQuery = useDebouncedValue(query, 280);
  const suggestions = useMemo(
    () => buildSearchSuggestions(debouncedQuery),
    [debouncedQuery],
  );

  const urlQParam = searchParams.get("q") ?? "";

  const handleQueryChange = useCallback(
    (value: string) => {
      setQuery(value);
      if (onSearchRoute) {
        setSearchDraft(value);
      }
    },
    [onSearchRoute, setSearchDraft],
  );

  const wasOnSearchRouteRef = useRef(onSearchRoute);
  useEffect(() => {
    const enteredSearch = onSearchRoute && !wasOnSearchRouteRef.current;
    wasOnSearchRouteRef.current = onSearchRoute;
    if (enteredSearch) {
      const initial = searchParams.get("q") ?? "";
      setQuery(initial);
      setSearchDraft(initial);
    }
  }, [onSearchRoute, searchParams, setSearchDraft]);

  useEffect(() => {
    if (!onSearchRoute) {
      return;
    }
    if (inputRef.current === document.activeElement) {
      return;
    }
    const fromUrl = urlQParam;
    if (fromUrl !== query) {
      setQuery(fromUrl);
      setSearchDraft(fromUrl);
    }
  }, [onSearchRoute, query, setSearchDraft, urlQParam]);

  useEffect(() => {
    if (!onSearchRoute) {
      return;
    }
    const trimmed = debouncedQuery.trim();
    setSearchParams(
      (current) => {
        const currentQ = (current.get("q") ?? "").trim();
        if (trimmed === currentQ) {
          return current;
        }
        const next = new URLSearchParams(current);
        if (trimmed) {
          next.set("q", trimmed);
        } else {
          next.delete("q");
        }
        return next;
      },
      { replace: true },
    );
  }, [debouncedQuery, onSearchRoute, setSearchParams]);

  const menuItems = useMemo(() => {
    if (!results) {
      return suggestions.map((label) => ({
        id: `suggestion-${label}`,
        kind: "suggestion" as const,
        label,
      }));
    }
    return buildMenuItems(results, suggestions);
  }, [results, suggestions]);

  useEffect(() => {
    if (!headerDropdownEnabled) {
      setOpen(false);
      setActiveIndex(-1);
      setResults(null);
      setLoading(false);
    }
  }, [headerDropdownEnabled]);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (!headerDropdownEnabled || trimmed.length < 1) {
      setResults(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    void catalogApi
      .search({ q: trimmed, limit: DROPDOWN_LIMIT })
      .then((response) => {
        if (!cancelled) {
          setResults(response.data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResults({
            query: trimmed,
            artists: [],
            albums: [],
            songs: [],
            actors: [],
            languages: [],
          });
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
  }, [debouncedQuery, headerDropdownEnabled]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current?.contains(event.target as Node)) {
        return;
      }
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(-1);
  }, []);

  const activateItem = useCallback(
    (item: SearchMenuItem) => {
      switch (item.kind) {
        case "suggestion":
          close();
          navigate(searchResultsPath(item.label));
          break;
        case "artist":
          close();
          navigate(artistPath(item.artistId));
          break;
        case "album":
          close();
          navigate(albumPath(item.albumId));
          break;
        case "song":
          void playSongById(item.songId);
          inputRef.current?.focus();
          break;
        case "actor":
          close();
          navigate(actorPath(item.actorId));
          break;
        case "language":
          close();
          navigate(languagePath(item.languageId));
          break;
        default:
          break;
      }
    },
    [close, navigate, playSongById],
  );

  const submitSearch = useCallback(() => {
    const trimmed = query.trim();
    close();
    if (!hasSearchQuery(trimmed)) {
      navigate(EMPTY_SEARCH_PATH);
      return;
    }
    const filter = onSearchRoute ? parseSearchFilter(searchParams.get("filter")) : undefined;
    navigate(searchResultsPath(trimmed, filter));
  }, [close, navigate, onSearchRoute, query, searchParams]);

  const syncSearchRouteQuery = useCallback(() => {
    const trimmed = query.trim();
    if (!hasSearchQuery(trimmed)) {
      navigate(EMPTY_SEARCH_PATH, { replace: true });
      return;
    }
    const filter = parseSearchFilter(searchParams.get("filter"));
    navigate(searchResultsPath(trimmed, filter), { replace: true });
  }, [navigate, query, searchParams]);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      close();
      return;
    }
    if (onSearchRoute) {
      if (event.key === "Enter") {
        event.preventDefault();
        syncSearchRouteQuery();
      }
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, menuItems.length - 1));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      if (activeIndex >= 0 && menuItems[activeIndex]) {
        activateItem(menuItems[activeIndex]);
      } else {
        submitSearch();
      }
    }
  };

  const showDropdown = headerDropdownEnabled && open && query.trim().length > 0;
  const trimmedQuery = query.trim();

  return (
    <div ref={rootRef} className={clsx("relative w-full min-w-0 flex-1", className)}>
      <TextField
        aria-label="Search"
        className="w-full min-w-0"
        name="search"
        value={query}
        onChange={handleQueryChange}
      >
        <InputGroup className={searchFieldGroupClass} variant="secondary">
          <InputGroup.Prefix className="text-muted flex items-center ps-3 pe-1">
            <FiSearch aria-hidden className={SUFFIX_ICON_CLASS} />
          </InputGroup.Prefix>
          <InputGroup.Input
            ref={inputRef}
            aria-activedescendant={
              headerDropdownEnabled && activeIndex >= 0 && menuItems[activeIndex]
                ? `${listboxId}-${menuItems[activeIndex].id}`
                : undefined
            }
            aria-autocomplete={headerDropdownEnabled ? "list" : undefined}
            aria-controls={showDropdown ? listboxId : undefined}
            aria-expanded={headerDropdownEnabled ? showDropdown : undefined}
            autoComplete="off"
            autoCorrect="off"
            className={searchFieldInputClass}
            enterKeyHint="search"
            placeholder={siteConfig.headerSearch.placeholder}
            role={headerDropdownEnabled ? "combobox" : "searchbox"}
            spellCheck={false}
            type="text"
            onFocus={() => {
              if (headerDropdownEnabled) {
                setOpen(true);
              }
            }}
            onKeyDown={onKeyDown}
          />
          <InputGroup.Suffix className={searchFieldSuffixClass}>
            <div className="relative size-8 shrink-0">
              {headerDropdownEnabled && loading ? (
                <span className="absolute inset-0 flex items-center justify-center">
                  <Spinner className="size-4" />
                </span>
              ) : null}
              <button
                aria-hidden={!trimmedQuery}
                aria-label="Clear search"
                className={clsx(
                  searchSuffixIconButtonClass,
                  "size-8",
                  (!trimmedQuery || (headerDropdownEnabled && loading)) &&
                    "pointer-events-none invisible",
                )}
                tabIndex={
                  trimmedQuery && !(headerDropdownEnabled && loading) ? 0 : -1
                }
                type="button"
                onClick={() => {
                  handleQueryChange("");
                  setResults(null);
                  setActiveIndex(-1);
                  inputRef.current?.focus();
                }}
              >
                <FiX aria-hidden className={SUFFIX_ICON_CLASS} />
              </button>
            </div>
            <span aria-hidden className="bg-separator mx-0.5 hidden h-4 w-px shrink-0 sm:block" />
            <button
              aria-disabled="true"
              aria-label="Browse categories (coming soon)"
              className={clsx(
                searchSuffixIconButtonClass,
                "hidden size-8 shrink-0 sm:inline-flex",
                placeholderDisabledClass,
              )}
              tabIndex={-1}
              type="button"
            >
              <FiFolder aria-hidden className={SUFFIX_ICON_CLASS} />
            </button>
          </InputGroup.Suffix>
        </InputGroup>
      </TextField>

      {showDropdown ? (
        <div className={searchDropdownPanelClass}>
          <div className={searchDropdownHintClass}>
            <span className="inline-flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5" aria-hidden>
                <kbd className={searchDropdownKbdClass}>
                  <FiArrowUp className="size-4" />
                </kbd>
                <kbd className={searchDropdownKbdClass}>
                  <FiArrowDown className="size-4" />
                </kbd>
              </span>
              Navigate
            </span>
            <span className="inline-flex items-center gap-3">
              <kbd aria-hidden className={searchDropdownKbdClass}>
                <FiCornerDownLeft className="size-4" />
              </kbd>
              Search
            </span>
          </div>
          <ul
            id={listboxId}
            aria-label="Search suggestions and results"
            className="max-h-[min(28rem,55vh)] overflow-y-auto p-2"
            role="listbox"
          >
            {menuItems.length === 0 && !loading ? (
              <li className="text-muted px-3 py-4 text-center text-sm">No results found.</li>
            ) : null}
            {headerDropdownEnabled && loading && trimmedQuery
              ? headerSearchLoadingKeys.map((key) => (
                  <li key={key}>
                    <ListRowSkeleton thumbnailClassName="size-11" />
                  </li>
                ))
              : null}
            {menuItems.map((item, index) => {
              const isActive = index === activeIndex;
              const optionId = `${listboxId}-${item.id}`;

              if (item.kind === "suggestion") {
                return (
                  <li key={item.id} id={optionId} role="option">
                    <button
                      aria-selected={isActive}
                      className={searchSuggestionRowClass(isActive)}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => activateItem(item)}
                    >
                      <FiSearch aria-hidden className={clsx(SUFFIX_ICON_CLASS, "text-muted")} />
                      <span className={searchResultTitleClass}>
                        <SearchMatchText query={trimmedQuery} text={item.label} />
                      </span>
                    </button>
                  </li>
                );
              }

              const subtitle =
                item.kind === "artist"
                  ? "Artist"
                  : item.kind === "album"
                    ? `Album • ${item.artists.slice(0, 2).join(", ") || "Various artists"}`
                    : item.kind === "song"
                      ? `Song • ${item.subtitle}`
                      : item.kind === "actor"
                        ? "Actor"
                        : "Language";

              const title =
                item.kind === "album"
                  ? item.title
                  : item.kind === "song"
                    ? item.title
                    : item.name;

              const imageUrl = item.kind === "language" ? undefined : item.imageUrl;
              const isLanguage = item.kind === "language";

              return (
                <li key={item.id} id={optionId} role="option">
                  <button
                    aria-selected={isActive}
                    className={searchResultRowClass(isActive)}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => activateItem(item)}
                  >
                    {imageUrl ? (
                      <SkeletonMediaImage
                        alt=""
                        className="size-11 shrink-0 rounded shadow-sm"
                        imageClassName="rounded"
                        skeletonClassName="rounded"
                        src={imageUrl}
                      />
                    ) : isLanguage ? (
                      <CatalogTextAvatar className="size-11 text-sm" label={title} shape="rounded" />
                    ) : (
                      <div
                        aria-hidden
                        className="bg-default/60 text-muted-foreground flex size-11 shrink-0 items-center justify-center rounded text-sm font-semibold uppercase"
                      >
                        {title.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className={searchResultTitleClass}>
                        <SearchMatchText query={trimmedQuery} text={title} />
                      </p>
                      <p className={searchResultSubtitleClass}>{subtitle}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}