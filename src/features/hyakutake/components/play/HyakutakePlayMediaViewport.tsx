import { Typography } from "@heroui/react";

import { HyakutakePlayAudioPlayer } from "@/features/hyakutake/components/play/HyakutakePlayAudioPlayer";
import { HyakutakePlayImageViewer } from "@/features/hyakutake/components/play/HyakutakePlayImageViewer";
import { HyakutakePlayPdfViewer } from "@/features/hyakutake/components/play/HyakutakePlayPdfViewer";
import { HyakutakePlayTextViewer } from "@/features/hyakutake/components/play/HyakutakePlayTextViewer";
import { HyakutakePlayVideoPlayer } from "@/features/hyakutake/components/play/HyakutakePlayVideoPlayer";
import { hyakutakeContentFileUrl } from "@/features/hyakutake/lib/hyakutake-content-url";
import { hyakutakeMediaThumbnailFileId } from "@/features/hyakutake/lib/hyakutake-media-thumbnail";
import type { HyakutakeMedia } from "@/features/hyakutake/types";

type HyakutakePlayMediaViewportProps = {
  media: HyakutakeMedia;
  onPlaybackEnded?: () => void;
  savedResumeSeconds?: number;
  autoResumeSeconds?: number;
  onProgress?: (currentTimeSeconds: number, durationSeconds: number) => void;
  onProgressFlush?: (currentTimeSeconds: number, durationSeconds: number) => void;
  onStartOver?: () => void;
};

export function HyakutakePlayMediaViewport({
  media,
  onPlaybackEnded,
  savedResumeSeconds,
  autoResumeSeconds,
  onProgress,
  onProgressFlush,
  onStartOver,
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
        <HyakutakePlayVideoPlayer
          autoResumeSeconds={autoResumeSeconds}
          poster={posterUrl}
          savedResumeSeconds={savedResumeSeconds}
          src={fileUrl}
          onEnded={onPlaybackEnded}
          onProgress={onProgress}
          onProgressFlush={onProgressFlush}
          onStartOver={onStartOver}
        />
      ) : null;
    case "audio":
      return fileUrl ? (
        <HyakutakePlayAudioPlayer
          autoResumeSeconds={autoResumeSeconds}
          posterUrl={posterUrl}
          savedResumeSeconds={savedResumeSeconds}
          src={fileUrl}
          onEnded={onPlaybackEnded}
          onProgress={onProgress}
          onProgressFlush={onProgressFlush}
          onStartOver={onStartOver}
        />
      ) : null;
    case "image":
      return fileUrl ? <HyakutakePlayImageViewer alt={media.title} src={fileUrl} /> : null;
    case "pdf":
      return fileUrl ? <HyakutakePlayPdfViewer fileUrl={fileUrl} title={media.title} /> : null;
    case "text":
    default:
      return <HyakutakePlayTextViewer text={media.text_content} />;
  }
}