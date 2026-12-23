import { Typography } from "@heroui/react";

import { HyakutakePlayVideoPlayer } from "@/features/hyakutake/components/play/HyakutakePlayVideoPlayer";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import { hyakutakeMediaThumbnailFileId } from "@/features/hyakutake/lib/hyakutake-media-thumbnail";
import type { HyakutakeMedia } from "@/features/hyakutake/types";

type HyakutakePlayMediaViewportProps = {
  media: HyakutakeMedia;
  onPlaybackEnded?: () => void;
};

export function HyakutakePlayMediaViewport({
  media,
  onPlaybackEnded,
}: HyakutakePlayMediaViewportProps) {
  const fileUrl = hyakutakeContentFileUrl(media.file_id);
  const posterUrl = hyakutakeContentFileUrl(hyakutakeMediaThumbnailFileId(media));

  if (!fileUrl && media.media_type !== "text") {
    return (
      <div className="bg-default/80 flex aspect-video w-full items-center justify-center rounded-2xl px-6">
        <Typography className="text-muted text-center" type="body-sm">
          No file is attached to this item.
        </Typography>
      </div>
    );
  }

  switch (media.media_type) {
    case "video":
      return fileUrl ? (
        <HyakutakePlayVideoPlayer poster={posterUrl} src={fileUrl} onEnded={onPlaybackEnded} />
      ) : null;
    case "audio":
      return fileUrl ? (
        <div className="bg-default/90 relative flex aspect-video w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-2xl px-6">
          {posterUrl ? (
            <img
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-md"
              src={posterUrl}
            />
          ) : null}
          <audio
            controls
            autoPlay
            className="relative z-10 w-full max-w-xl"
            src={fileUrl}
            onEnded={onPlaybackEnded}
          />
        </div>
      ) : null;
    case "image":
      return fileUrl ? (
        <div className="bg-default/90 relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl">
          <img
            alt={media.title}
            className="max-h-full max-w-full object-contain"
            src={fileUrl}
          />
        </div>
      ) : null;
    case "pdf":
      return fileUrl ? (
        <iframe
          className="bg-default/90 aspect-[4/3] w-full rounded-2xl border-0 md:aspect-video"
          src={fileUrl}
          title={media.title}
        />
      ) : null;
    case "text":
    default:
      return (
        <div className="bg-surface-secondary border-separator/60 flex max-h-[min(70vh,42rem)] min-h-64 w-full flex-col overflow-auto rounded-2xl border p-6 md:p-8">
          <Typography className="text-foreground leading-relaxed whitespace-pre-wrap" type="body-sm">
            {media.text_content.trim() || "No text content for this item."}
          </Typography>
        </div>
      );
  }
}