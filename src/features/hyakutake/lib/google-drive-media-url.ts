const GOOGLE_USERCONTENT_DRIVE_BASE = "https://lh3.googleusercontent.com/d";

/** Build a Google Drive thumbnail/preview URL from a Drive file id. */
export function hyakutakeGoogleDriveImageUrl(
  fileId: string | null | undefined,
): string | undefined {
  const id = fileId?.trim();
  if (!id) {
    return undefined;
  }
  return `${GOOGLE_USERCONTENT_DRIVE_BASE}/${encodeURIComponent(id)}`;
}