type Rgb = [number, number, number];

function clampByte(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function darken([r, g, b]: Rgb, amount: number): Rgb {
  const factor = 1 - amount;
  return [clampByte(r * factor), clampByte(g * factor), clampByte(b * factor)];
}

function saturation(r: number, g: number, b: number) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === 0) {
    return 0;
  }
  return (max - min) / max;
}

function luminance(r: number, g: number, b: number) {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function paletteToFullscreenBackground(rgb: Rgb): string {
  const mid = darken(rgb, 0.28);
  const deep = darken(rgb, 0.55);
  const floor = darken(rgb, 0.72);
  return [
    `linear-gradient(180deg,`,
    `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]}) 0%,`,
    `rgb(${mid[0]}, ${mid[1]}, ${mid[2]}) 38%,`,
    `rgb(${deep[0]}, ${deep[1]}, ${deep[2]}) 68%,`,
    `rgb(${floor[0]}, ${floor[1]}, ${floor[2]}) 100%)`,
  ].join(" ");
}

export function extractArtworkPalette(imageUrl: string): Promise<Rgb | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";

    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const sampleSize = 64;
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) {
          resolve(null);
          return;
        }
        context.drawImage(image, 0, 0, sampleSize, sampleSize);
        const { data } = context.getImageData(0, 0, sampleSize, sampleSize);

        const buckets = new Map<string, { count: number; r: number; g: number; b: number; score: number }>();

        for (let index = 0; index < data.length; index += 4) {
          const r = data[index];
          const g = data[index + 1];
          const b = data[index + 2];
          const alpha = data[index + 3];
          if (alpha < 200) {
            continue;
          }
          const lum = luminance(r, g, b);
          if (lum < 0.08 || lum > 0.92) {
            continue;
          }
          const sat = saturation(r, g, b);
          const bucketKey = `${Math.floor(r / 24)}-${Math.floor(g / 24)}-${Math.floor(b / 24)}`;
          const existing = buckets.get(bucketKey);
          const score = sat * 1.4 + (1 - Math.abs(lum - 0.42)) * 0.6;
          if (existing) {
            existing.count += 1;
            existing.r += r;
            existing.g += g;
            existing.b += b;
            existing.score += score;
          } else {
            buckets.set(bucketKey, { count: 1, r, g, b, score });
          }
        }

        let best: { r: number; g: number; b: number; weight: number } | null = null;
        for (const bucket of buckets.values()) {
          const weight = bucket.score;
          if (!best || weight > best.weight) {
            best = {
              r: bucket.r / bucket.count,
              g: bucket.g / bucket.count,
              b: bucket.b / bucket.count,
              weight,
            };
          }
        }

        if (!best) {
          resolve(null);
          return;
        }

        resolve([clampByte(best.r), clampByte(best.g), clampByte(best.b)]);
      } catch {
        resolve(null);
      }
    };

    image.onerror = () => resolve(null);
    image.src = imageUrl;
  });
}