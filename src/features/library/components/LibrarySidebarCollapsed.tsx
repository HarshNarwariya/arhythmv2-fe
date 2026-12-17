import { Button } from "@heroui/react";
import { FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";

import { LibrarySidebarExpandIcon } from "@/features/library/components/LibrarySidebarToggleIcons";
import { LibraryThumbnail } from "@/features/library/components/LibraryThumbnail";
import { LIBRARY_SIDEBAR_PLAYLIST_LIMIT, playlistPath } from "@/features/library/constants";
import { useMyPlaylists } from "@/features/library/hooks/useMyPlaylists";
import { useLibrarySidebar } from "@/features/library/context/LibrarySidebarContext";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

export function LibrarySidebarCollapsed() {
  const { toggleCollapsed } = useLibrarySidebar();
  const isAuthenticated = useIsAuthenticated();
  const { playlists } = useMyPlaylists(LIBRARY_SIDEBAR_PLAYLIST_LIMIT, isAuthenticated);
  const firstPlaylist = playlists[0];

  return (
    <div className="bg-surface/40 flex h-full flex-col items-center gap-4 rounded-tr-lg px-2 py-4">
      <Button
        aria-label="Expand library"
        className="min-w-9"
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={toggleCollapsed}
      >
        <LibrarySidebarExpandIcon className="text-foreground size-6" />
      </Button>

      <Button
        aria-label="Create playlist or folder (coming soon)"
        className="bg-surface size-10 min-w-10 rounded-full"
        isDisabled
        isIconOnly
        size="sm"
        variant="secondary"
      >
        <FiPlus aria-hidden className="size-5" />
      </Button>

      {firstPlaylist ? (
        <Link
          aria-label={firstPlaylist.title}
          className="rounded-md transition-opacity hover:opacity-90"
          to={playlistPath(firstPlaylist.id)}
        >
          <LibraryThumbnail
            className="size-12"
            imageUrl={firstPlaylist.imageUrl}
            label={firstPlaylist.title}
          />
        </Link>
      ) : null}
    </div>
  );
}