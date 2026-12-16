import { LibraryPlaylistItem } from "@/features/library/components/LibraryPlaylistItem";
import { MOCK_LIBRARY_PLAYLISTS } from "@/features/library/data/mock-library";

export function LibraryPlaylistList() {
  return (
    <ul className="flex flex-col gap-0.5">
      {MOCK_LIBRARY_PLAYLISTS.map((playlist) => (
        <li key={playlist.id}>
          <LibraryPlaylistItem playlist={playlist} />
        </li>
      ))}
    </ul>
  );
}