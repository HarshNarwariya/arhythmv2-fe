import { LibraryFilterChips } from "@/features/library/components/LibraryFilterChips";
import { LibraryListToolbar } from "@/features/library/components/LibraryListToolbar";
import { LibraryPlaylistList } from "@/features/library/components/LibraryPlaylistList";
import { LibrarySidebarHeader } from "@/features/library/components/LibrarySidebarHeader";

export function LibrarySidebarExpanded() {
  return (
    <div className="bg-surface/40 flex h-full min-h-0 flex-col gap-4 rounded-tr-lg p-4">
      <LibrarySidebarHeader />
      <LibraryFilterChips activeFilter="playlists" />
      <LibraryListToolbar />
      <LibraryPlaylistList />
    </div>
  );
}