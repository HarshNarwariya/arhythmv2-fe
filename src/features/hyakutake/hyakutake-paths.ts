export const HYAKUTAKE_HOME_PATH = "/hyakutake";

export const HYAKUTAKE_ALL_ALBUMS_PATH = "/hyakutake/album/all";

export const HYAKUTAKE_HISTORY_PATH = "/hyakutake/history";

export function hyakutakeAlbumPath(albumId: number) {
  return `/hyakutake/album/${albumId}`;
}

export function hyakutakePlayPath(mediaId: number) {
  return `/hyakutake/play/${mediaId}`;
}