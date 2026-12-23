export const HYAKUTAKE_HOME_PATH = "/hyakutake";

export function hyakutakeAlbumPath(albumId: number) {
  return `/hyakutake/album/${albumId}`;
}

export function hyakutakePlayPath(mediaId: number) {
  return `/hyakutake/play/${mediaId}`;
}