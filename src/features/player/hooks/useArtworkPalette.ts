import { useEffect, useState } from "react";

import {
  extractArtworkPalette,
  paletteToFullscreenBackground,
} from "@/features/player/lib/artwork-palette";

export function useArtworkPalette(imageUrl: string | undefined) {
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);

  useEffect(() => {
    if (!imageUrl) {
      setBackgroundImage(null);
      return;
    }

    let cancelled = false;
    setBackgroundImage(null);

    void extractArtworkPalette(imageUrl).then((rgb) => {
      if (cancelled) {
        return;
      }
      setBackgroundImage(rgb ? paletteToFullscreenBackground(rgb) : null);
    });

    return () => {
      cancelled = true;
    };
  }, [imageUrl]);

  return backgroundImage;
}