import type { HyakutakeMediaType } from "@/features/hyakutake/types";

const MEDIA_TYPE_LABELS: Record<HyakutakeMediaType, string> = {
  video: "Video",
  audio: "Audio",
  text: "Text",
  image: "Image",
  pdf: "PDF",
};

const MEDIA_TYPE_SHORT_LABELS: Record<HyakutakeMediaType, string> = {
  video: "VID",
  audio: "AUD",
  text: "TXT",
  image: "IMG",
  pdf: "PDF",
};

export function hyakutakeMediaTypeLabel(mediaType: HyakutakeMediaType) {
  return MEDIA_TYPE_LABELS[mediaType];
}

export function hyakutakeMediaTypeShortLabel(mediaType: HyakutakeMediaType) {
  return MEDIA_TYPE_SHORT_LABELS[mediaType];
}