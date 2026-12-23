import type { HyakutakeMedia } from "@/features/hyakutake/types";

/** Drive file id used for shelf artwork (thumbnail, or image file). */
export function hyakutakeMediaThumbnailFileId(
  media: Pick<HyakutakeMedia, "media_type" | "thumbnail_id" | "file_id">,
): string | undefined {
  const thumbnailId = media.thumbnail_id?.trim();
  if (thumbnailId) {
    return thumbnailId;
  }
  if (media.media_type === "image") {
    const fileId = media.file_id?.trim();
    return fileId || undefined;
  }
  return undefined;
}