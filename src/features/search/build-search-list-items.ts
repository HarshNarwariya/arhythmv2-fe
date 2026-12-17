import type { CatalogAlbumSummary, CatalogArtistSummary } from "@/features/catalog/types";
import type { SearchFilterId } from "@/features/search/search-filters";
import type { CatalogSearchLanguageHit, CatalogSearchResponse, CatalogSearchSongHit } from "@/features/search/types";

export type SearchTopHit =
  | {
      kind: "artist";
      id: number;
      title: string;
      subtitle: string;
      imageUrl?: string;
    }
  | {
      kind: "album";
      id: number;
      title: string;
      subtitle: string;
      imageUrl?: string;
    }
  | {
      kind: "song";
      id: number;
      title: string;
      subtitle: string;
      imageUrl?: string;
    };

export type SearchListItem =
  | { kind: "artist"; id: number; title: string; subtitle: string; imageUrl?: string; roundImage: true }
  | { kind: "album"; id: number; title: string; subtitle: string; imageUrl?: string; roundImage: false }
  | { kind: "song"; id: number; title: string; subtitle: string; imageUrl?: string; roundImage: false }
  | { kind: "actor"; id: number; title: string; subtitle: string; imageUrl?: string; roundImage: true }
  | { kind: "language"; id: number; title: string; subtitle: string; roundImage: false };

export function pickSearchTopHit(
  data: CatalogSearchResponse,
  filter: SearchFilterId,
): SearchTopHit | null {
  const allowArtist = filter === "all" || filter === "artists";
  const allowAlbum = filter === "all" || filter === "albums";
  const allowSong = filter === "all" || filter === "songs";

  if (allowArtist && data.artists[0]) {
    const artist = data.artists[0];
    return {
      kind: "artist",
      id: artist.id,
      title: artist.name,
      subtitle: "Artist",
      imageUrl: artist.thumbnail_300,
    };
  }
  if (allowAlbum && data.albums[0]) {
    const album = data.albums[0];
    return {
      kind: "album",
      id: album.id,
      title: album.title,
      subtitle: `Album • ${album.artists.slice(0, 2).join(", ") || "Various artists"}`,
      imageUrl: album.thumbnail_300,
    };
  }
  if (allowSong && data.songs[0]) {
    const song = data.songs[0];
    return {
      kind: "song",
      id: song.id,
      title: song.original_name,
      subtitle: `Song • ${song.artists.join(", ")}`,
      imageUrl: song.thumbnail_300,
    };
  }
  return null;
}

function topHitKey(hit: SearchTopHit | null): string | null {
  if (!hit) {
    return null;
  }
  return `${hit.kind}-${hit.id}`;
}

function mapArtist(artist: CatalogArtistSummary): SearchListItem {
  return {
    kind: "artist",
    id: artist.id,
    title: artist.name,
    subtitle: "Artist",
    imageUrl: artist.thumbnail_300,
    roundImage: true,
  };
}

function mapAlbum(album: CatalogAlbumSummary): SearchListItem {
  return {
    kind: "album",
    id: album.id,
    title: album.title,
    subtitle: `Album • ${album.artists.slice(0, 3).join(", ") || "Various artists"}`,
    imageUrl: album.thumbnail_300,
    roundImage: false,
  };
}

function mapSong(song: CatalogSearchSongHit): SearchListItem {
  return {
    kind: "song",
    id: song.id,
    title: song.original_name,
    subtitle: `Song • ${song.artists.join(", ")}`,
    imageUrl: song.thumbnail_300,
    roundImage: false,
  };
}

function mapActor(actor: CatalogArtistSummary): SearchListItem {
  return {
    kind: "actor",
    id: actor.id,
    title: actor.name,
    subtitle: "Actor",
    imageUrl: actor.thumbnail_300,
    roundImage: true,
  };
}

function mapLanguage(language: CatalogSearchLanguageHit): SearchListItem {
  return {
    kind: "language",
    id: language.id,
    title: language.name,
    subtitle: "Language",
    roundImage: false,
  };
}

export function buildSearchListItems(
  data: CatalogSearchResponse,
  filter: SearchFilterId,
  topHit: SearchTopHit | null,
): SearchListItem[] {
  const skip = topHitKey(topHit);
  const include = (kind: SearchListItem["kind"], id: number) =>
    skip !== `${kind}-${id}`;

  const items: SearchListItem[] = [];

  const pushByFilter = () => {
    if (filter === "all" || filter === "artists") {
      for (const artist of data.artists) {
        if (include("artist", artist.id)) {
          items.push(mapArtist(artist));
        }
      }
    }
    if (filter === "all" || filter === "albums") {
      for (const album of data.albums) {
        if (include("album", album.id)) {
          items.push(mapAlbum(album));
        }
      }
    }
    if (filter === "all" || filter === "songs") {
      for (const song of data.songs) {
        if (include("song", song.id)) {
          items.push(mapSong(song));
        }
      }
    }
    if (filter === "all" || filter === "actors") {
      for (const actor of data.actors) {
        if (include("actor", actor.id)) {
          items.push(mapActor(actor));
        }
      }
    }
    if (filter === "all" || filter === "languages") {
      for (const language of data.languages) {
        if (include("language", language.id)) {
          items.push(mapLanguage(language));
        }
      }
    }
  };

  if (filter === "all") {
    const buckets: SearchListItem[] = [];
    for (const artist of data.artists) {
      if (include("artist", artist.id)) {
        buckets.push(mapArtist(artist));
      }
    }
    for (const album of data.albums) {
      if (include("album", album.id)) {
        buckets.push(mapAlbum(album));
      }
    }
    for (const song of data.songs) {
      if (include("song", song.id)) {
        buckets.push(mapSong(song));
      }
    }
    for (const actor of data.actors) {
      if (include("actor", actor.id)) {
        buckets.push(mapActor(actor));
      }
    }
    for (const language of data.languages) {
      if (include("language", language.id)) {
        buckets.push(mapLanguage(language));
      }
    }
    return buckets;
  }

  pushByFilter();
  return items;
}