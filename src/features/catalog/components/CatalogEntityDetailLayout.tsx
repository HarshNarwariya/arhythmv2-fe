import { Button, Typography } from "@heroui/react";
import clsx from "clsx";
import type { ReactNode } from "react";
import { BsFillPauseFill, BsFillPlayFill } from "react-icons/bs";

import { playerPlayGlyphClass } from "@/components/layout/music-player/player-icon-styles";
import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { CatalogTextAvatar } from "@/features/catalog/components/CatalogTextAvatar";
import { useArtworkPalette } from "@/features/player/hooks/useArtworkPalette";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

type CatalogEntityDetailLayoutProps = {
  eyebrow: string;
  title: string;
  meta?: string;
  imageUrl?: string;
  imageShape: "circle" | "square";
  isHeroPlaying: boolean;
  onHeroPlayPause: () => void;
  listHeading: string;
  listHeader?: ReactNode;
  /** Colored initial when `imageUrl` is missing (e.g. languages). */
  textAvatar?: boolean;
  children: ReactNode;
};

export function CatalogEntityDetailLayout({
  eyebrow,
  title,
  meta,
  imageUrl,
  imageShape,
  isHeroPlaying,
  onHeroPlayPause,
  listHeading,
  listHeader,
  textAvatar = false,
  children,
}: CatalogEntityDetailLayoutProps) {
  const heroSrc = resolveCatalogMediaUrl(imageUrl);
  const paletteBackground = useArtworkPalette(heroSrc);

  return (
    <div className="flex min-h-full flex-col">
      <section
        className={clsx(
          "relative px-4 pt-8 pb-6 md:px-8 md:pt-12 md:pb-8",
          !paletteBackground && "from-accent/30 via-background to-background bg-gradient-to-b",
        )}
        style={paletteBackground ? { backgroundImage: paletteBackground } : undefined}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          {heroSrc ? (
            <SkeletonMediaImage
              alt=""
              className={clsx(
                "shrink-0 shadow-2xl",
                imageShape === "circle"
                  ? "size-44 rounded-full md:size-56"
                  : "size-44 rounded-lg md:size-56",
              )}
              imageClassName={imageShape === "circle" ? "rounded-full" : "rounded-lg"}
              skeletonClassName={imageShape === "circle" ? "rounded-full" : "rounded-lg"}
              src={heroSrc}
            />
          ) : textAvatar ? (
            <CatalogTextAvatar
              className={clsx(
                "text-5xl shadow-2xl md:text-6xl",
                imageShape === "circle"
                  ? "size-44 rounded-full md:size-56"
                  : "size-44 rounded-lg md:size-56",
              )}
              label={title}
              shape={imageShape === "circle" ? "circle" : "square"}
            />
          ) : (
            <div
              aria-hidden
              className={clsx(
                "bg-muted/30 shrink-0 shadow-2xl",
                imageShape === "circle"
                  ? "size-44 rounded-full md:size-56"
                  : "size-44 rounded-lg md:size-56",
              )}
            />
          )}
          <div className="min-w-0 flex-1">
            <Typography className="text-foreground/80 text-xs font-semibold uppercase" type="body-sm">
              {eyebrow}
            </Typography>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              {title}
            </h1>
            {meta ? (
              <Typography className="text-foreground/75 mt-3 text-sm" type="body-sm">
                {meta}
              </Typography>
            ) : null}
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-4 px-4 py-4 md:px-8">
        <Button
          isIconOnly
          aria-label={isHeroPlaying ? "Pause" : "Play"}
          className="bg-success text-background size-14 rounded-full shadow-lg"
          size="lg"
          variant="primary"
          onPress={onHeroPlayPause}
        >
          {isHeroPlaying ? (
            <BsFillPauseFill aria-hidden className={playerPlayGlyphClass} />
          ) : (
            <BsFillPlayFill aria-hidden className={clsx(playerPlayGlyphClass, "ms-0.5")} />
          )}
        </Button>
        <Button isDisabled className="pointer-events-none rounded-full px-6" size="sm" variant="secondary">
          Follow
        </Button>
      </section>

      <section className="px-2 pb-8 md:px-6">
        <Typography className="text-foreground mb-4 px-3 text-xl font-bold" type="body-sm">
          {listHeading}
        </Typography>
        {listHeader}
        {children}
      </section>
    </div>
  );
}