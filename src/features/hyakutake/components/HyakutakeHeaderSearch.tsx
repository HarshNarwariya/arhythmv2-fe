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
import { useNavigate } from "react-router-dom";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { ListRowSkeleton } from "@/components/ui/skeletons/ListRowSkeleton";
import { createSkeletonKeys } from "@/components/ui/skeletons/skeleton-keys";
import { siteConfig } from "@/config/site";
import { hyakutakeApi } from "@/features/hyakutake/api/hyakutake-api";
import {
  HYAKUTAKE_ALL_ALBUMS_PATH,
  hyakutakeAlbumPath,
  hyakutakePlayPath,
} from "@/features/hyakutake/hyakutake-paths";
import { hyakutakeMediaTypeLabel } from "@/features/hyakutake/lib/hyakutake-media-labels";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import type { HyakutakeSearchResponse } from "@/features/hyakutake/types";
import { SearchMatchText } from "@/features/search/components/SearchMatchText";
import { useDebouncedValue } from "@/features/search/hooks/useDebouncedValue";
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
} from "@/features/search/search-ui-styles";

const SUFFIX_ICON_CLASS = "size-4 shrink-0 stroke-[2]";
const loadingKeys = createSkeletonKeys("hyakutake-header-search", 4);
const DROPDOWN_LIMIT = 8;

type HyakutakeHeaderSearchProps = {
  className?: string;
};

type HyakutakeSearchMenuItem =
  | { id: string; kind: "album"; albumId: number; title: string; imageUrl?: string }
  | { id: string; kind: "media"; mediaId: number; title: string; subtitle: string; imageUrl?: string };

function buildMenuItems(data: HyakutakeSearchResponse): HyakutakeSearchMenuItem[] {
  const items: HyakutakeSearchMenuItem[] = [];

  for (const album of data.albums) {
    items.push({
      id: `album-${album.id}`,
      kind: "album",
      albumId: album.id,
      title: album.title,
      imageUrl: hyakutakeContentFileUrl(album.thumbnail_id) ?? undefined,
    });
  }
  for (const media of data.media) {
    items.push({
      id: `media-${media.id}`,
      kind: "media",
      mediaId: media.id,
      title: media.title,
      subtitle: `${hyakutakeMediaTypeLabel(media.media_type)} • ${media.album_title}`,
      imageUrl: hyakutakeContentFileUrl(media.thumbnail_id) ?? undefined,
    });
  }

  return items;
}

export function HyakutakeHeaderSearch({ className }: HyakutakeHeaderSearchProps) {
  const listboxId = useId();
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<HyakutakeSearchResponse | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const debouncedQuery = useDebouncedValue(query, 280);

  const menuItems = useMemo(() => (results ? buildMenuItems(results) : []), [results]);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed.length < 1) {
      setResults(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    void hyakutakeApi
      .search({ q: trimmed, limit: DROPDOWN_LIMIT })
      .then((response) => {
        if (!cancelled) {
          setResults(response.data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResults({ query: trimmed, albums: [], media: [] });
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
  }, [debouncedQuery]);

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
    (item: HyakutakeSearchMenuItem) => {
      close();
      if (item.kind === "album") {
        navigate(hyakutakeAlbumPath(item.albumId));
        return;
      }
      navigate(hyakutakePlayPath(item.mediaId));
    },
    [close, navigate],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      close();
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
      } else if (menuItems[0]) {
        activateItem(menuItems[0]);
      }
    }
  };

  const showDropdown = open && query.trim().length > 0;
  const trimmedQuery = query.trim();

  return (
    <div ref={rootRef} className={clsx("relative w-full min-w-0 flex-1", className)}>
      <TextField
        aria-label="Search Hyakutake"
        className="w-full min-w-0"
        name="hyakutake-search"
        value={query}
        onChange={setQuery}
      >
        <InputGroup className={searchFieldGroupClass} variant="secondary">
          <InputGroup.Prefix className="text-muted flex items-center ps-3 pe-1">
            <FiSearch aria-hidden className={SUFFIX_ICON_CLASS} />
          </InputGroup.Prefix>
          <InputGroup.Input
            ref={inputRef}
            aria-activedescendant={
              activeIndex >= 0 && menuItems[activeIndex]
                ? `${listboxId}-${menuItems[activeIndex].id}`
                : undefined
            }
            aria-autocomplete="list"
            aria-controls={showDropdown ? listboxId : undefined}
            aria-expanded={showDropdown}
            autoComplete="off"
            autoCorrect="off"
            className={searchFieldInputClass}
            enterKeyHint="search"
            placeholder={siteConfig.headerSearch.hyakutakePlaceholder}
            role="combobox"
            spellCheck={false}
            type="search"
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
          />
          <InputGroup.Suffix className={searchFieldSuffixClass}>
            <div className="relative size-8 shrink-0">
              {loading ? (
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
                  (!trimmedQuery || loading) && "pointer-events-none invisible",
                )}
                tabIndex={trimmedQuery && !loading ? 0 : -1}
                type="button"
                onClick={() => {
                  setQuery("");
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
              aria-label="Browse all albums"
              className={clsx(
                searchSuffixIconButtonClass,
                "hidden size-8 shrink-0 sm:inline-flex",
              )}
              type="button"
              onClick={() => {
                close();
                navigate(HYAKUTAKE_ALL_ALBUMS_PATH);
              }}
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
              Open
            </span>
          </div>
          <ul
            id={listboxId}
            aria-label="Hyakutake search results"
            className="max-h-[min(28rem,55vh)] overflow-y-auto p-2"
            role="listbox"
          >
            {menuItems.length === 0 && !loading ? (
              <li className="text-muted px-3 py-4 text-center text-sm">No results found.</li>
            ) : null}
            {loading && trimmedQuery
              ? loadingKeys.map((key) => (
                  <li key={key}>
                    <ListRowSkeleton thumbnailClassName="size-11" />
                  </li>
                ))
              : null}
            {menuItems.map((item, index) => {
              const isActive = index === activeIndex;
              const optionId = `${listboxId}-${item.id}`;
              const subtitle =
                item.kind === "album"
                  ? "Album"
                  : item.subtitle;

              return (
                <li key={item.id} id={optionId} role="option">
                  <button
                    aria-selected={isActive}
                    className={searchResultRowClass(isActive)}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => activateItem(item)}
                  >
                    {item.imageUrl ? (
                      <SkeletonMediaImage
                        alt=""
                        className="size-11 shrink-0 rounded shadow-sm"
                        imageClassName="rounded object-cover"
                        skeletonClassName="rounded"
                        src={item.imageUrl}
                      />
                    ) : (
                      <div
                        aria-hidden
                        className="bg-default/60 text-muted-foreground flex size-11 shrink-0 items-center justify-center rounded text-sm font-semibold uppercase"
                      >
                        {item.title.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className={searchResultTitleClass}>
                        <SearchMatchText query={trimmedQuery} text={item.title} />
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