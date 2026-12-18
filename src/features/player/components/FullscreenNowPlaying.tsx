import { Button, Skeleton, Typography } from "@heroui/react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { LuEllipsis, LuMicVocal, LuMinimize2 } from "react-icons/lu";

import { MusicPlayerBarContent } from "@/components/layout/music-player/MusicPlayerBarContent";
import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { playerIconMdClass } from "@/components/layout/music-player/player-icon-styles";
import { useArtworkPalette } from "@/features/player/hooks/useArtworkPalette";
import { useFullscreenParallax } from "@/features/player/hooks/useFullscreenParallax";
import { useNowPlayingDetails } from "@/features/player/hooks/useNowPlayingDetails";
import { getQueueSourceLabel } from "@/features/player/queue-source-label";
import type { PlayContext, PlayerTrack } from "@/features/player/types";
import { usePlayer } from "@/features/player/use-player";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

export function FullscreenNowPlaying() {
  const {
    currentTrack,
    queue,
    queueIndex,
    playContext,
    fullscreenOpen,
    setFullscreenOpen,
    setQueuePanelOpen,
    playQueueIndex,
  } = usePlayer();

  useEffect(() => {
    if (!currentTrack) {
      setFullscreenOpen(false);
    }
  }, [currentTrack, setFullscreenOpen]);

  if (!fullscreenOpen || !currentTrack) {
    return null;
  }

  return (
    <FullscreenNowPlayingLayer
      currentTrack={currentTrack}
      playContext={playContext}
      playQueueIndex={playQueueIndex}
      queue={queue}
      queueIndex={queueIndex}
      setFullscreenOpen={setFullscreenOpen}
      setQueuePanelOpen={setQueuePanelOpen}
    />
  );
}

type FullscreenNowPlayingLayerProps = {
  currentTrack: PlayerTrack;
  queue: PlayerTrack[];
  queueIndex: number;
  playContext: PlayContext | null;
  setFullscreenOpen: (open: boolean) => void;
  setQueuePanelOpen: (open: boolean) => void;
  playQueueIndex: (index: number) => void;
};

function FullscreenNowPlayingLayer({
  currentTrack,
  queue,
  queueIndex,
  playContext,
  setFullscreenOpen,
  setQueuePanelOpen,
  playQueueIndex,
}: FullscreenNowPlayingLayerProps) {
  const scrollRef = useRef<HTMLElement>(null);

  const { song, primaryArtist } = useNowPlayingDetails(currentTrack.id);
  const loadedSong = song?.id === currentTrack.id ? song : null;

  const heroArt = loadedSong
    ? resolveCatalogMediaUrl(loadedSong.thumbnail_1200) ||
      resolveCatalogMediaUrl(loadedSong.thumbnail_300) ||
      currentTrack.artworkUrl
    : undefined;

  const paletteBackground = useArtworkPalette(heroArt);
  const artistHeroImage = resolveCatalogMediaUrl(primaryArtist?.thumbnail_1200);
  const upcoming = queue.slice(queueIndex + 1);
  const nextTrack = upcoming[0];
  const queueSource = getQueueSourceLabel(playContext);

  const { heroY, heroScale, heroOpacity, cardsY, heroCollapseDistance } =
    useFullscreenParallax(scrollRef);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFullscreenOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [setFullscreenOpen, currentTrack.id]);

  return (
    <div
      aria-modal
      className="text-foreground fixed inset-0 z-[100] flex flex-col overflow-hidden"
      role="dialog"
    >
      <div
        aria-hidden
        className="absolute inset-0 transition-[background] duration-700 ease-out"
        style={{
          background:
            paletteBackground ??
            "linear-gradient(180deg, rgb(55, 24, 24) 0%, rgb(22, 10, 10) 55%, rgb(8, 4, 4) 100%)",
        }}
      />
      {heroArt ? (
        <img
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full scale-125 object-cover opacity-25 blur-3xl transition-opacity duration-700"
          src={heroArt}
        />
      ) : null}
      <div aria-hidden className="absolute inset-0 bg-black/15" />

      <header className="relative z-20 flex shrink-0 items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="min-w-0">
          <Typography className="truncate text-sm font-semibold text-white" type="body-sm">
            {currentTrack.title}
          </Typography>
          <Typography className="truncate text-xs text-white/70" type="body-sm">
            {currentTrack.artistLine}
          </Typography>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            aria-label="Lyrics (coming soon)"
            isDisabled
            isIconOnly
            size="sm"
            variant="ghost"
          >
            <LuMicVocal aria-hidden className={playerIconMdClass} />
          </Button>
          <Button
            aria-label="More options (coming soon)"
            isDisabled
            isIconOnly
            size="sm"
            variant="ghost"
          >
            <LuEllipsis aria-hidden className={playerIconMdClass} />
          </Button>
          <Button
            aria-label="Exit full screen"
            isIconOnly
            size="sm"
            variant="ghost"
            onPress={() => setFullscreenOpen(false)}
          >
            <LuMinimize2 aria-hidden className={playerIconMdClass} />
          </Button>
        </div>
      </header>

      <main
        ref={scrollRef}
        className="relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden"
      >
        <div className="relative z-0">
          <div
            className="pointer-events-none sticky top-0 z-0 flex items-center justify-center"
            style={{ height: "min(68vh, 680px)" }}
          >
            <motion.div
              className="size-[min(92vw,52vh,520px)] overflow-hidden rounded-xl shadow-2xl will-change-transform"
              style={{
                opacity: heroOpacity,
                y: heroY,
                scale: heroScale,
                transformOrigin: "center top",
              }}
            >
              {heroArt ? (
                <SkeletonMediaImage
                  alt=""
                  className="size-full"
                  imageClassName="rounded-xl"
                  loading="eager"
                  skeletonClassName="rounded-xl"
                  src={heroArt}
                />
              ) : (
                <Skeleton aria-hidden className="block size-full rounded-xl" />
              )}
            </motion.div>
          </div>
          <div
            aria-hidden
            className="pointer-events-none"
            style={{ height: heroCollapseDistance }}
          />
        </div>

        <motion.section
          className="relative z-10 mx-auto grid w-full max-w-6xl gap-4 px-4 pb-12 md:grid-cols-2 md:px-8"
          style={{
            y: cardsY,
            marginTop: `-${heroCollapseDistance}px`,
          }}
        >
          <AboutArtistCard
            albumTitle={song?.album_title}
            artistImageUrl={artistHeroImage}
            artistName={primaryArtist?.name ?? currentTrack.artistLine.split(",")[0]?.trim()}
          />
          <div className="flex flex-col gap-4">
            <CreditsCard
              albumTitle={song?.album_title}
              artists={
                song?.artists ??
                currentTrack.artistLine.split(",").map((name) => name.trim())
              }
            />
            <NextInQueueCard
              nextTrack={nextTrack}
              queueSource={queueSource}
              onOpenQueue={() => {
                setFullscreenOpen(false);
                setQueuePanelOpen(true);
              }}
              onPlayNext={() => {
                if (upcoming.length > 0) {
                  playQueueIndex(queueIndex + 1);
                }
              }}
            />
          </div>
        </motion.section>
      </main>

      <footer className="border-separator bg-background relative z-20 shrink-0 border-t">
        <MusicPlayerBarContent />
      </footer>
    </div>
  );
}

function AboutArtistCard({
  artistName,
  artistImageUrl,
  albumTitle,
  className,
}: {
  artistName?: string;
  artistImageUrl?: string;
  albumTitle?: string;
  className?: string;
}) {
  if (!artistName) {
    return null;
  }

  return (
    <article
      className={clsx(
        "relative aspect-square w-full max-w-md self-start overflow-hidden rounded-xl bg-black/25 backdrop-blur-sm md:max-w-none",
        className,
      )}
    >
      {artistImageUrl ? (
        <SkeletonMediaImage
          alt=""
          className="absolute inset-0 size-full"
          imageClassName="rounded-none"
          skeletonClassName="rounded-none"
          src={artistImageUrl}
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <Typography className="mb-2 text-lg font-bold text-white" type="body-sm">
          About the artist
        </Typography>
        <Typography className="text-2xl font-bold text-white" type="body-sm">
          {artistName}
        </Typography>
        <Typography className="mt-2 line-clamp-4 text-sm text-white/75" type="body-sm">
          {albumTitle
            ? `Featured on ${albumTitle}. Stream artists and albums from your ARHYTHM catalog.`
            : "Stream artists and albums from your ARHYTHM catalog."}
        </Typography>
      </div>
    </article>
  );
}

function CreditsCard({
  artists,
  albumTitle,
}: {
  artists: string[];
  albumTitle?: string;
}) {
  return (
    <article className="rounded-xl bg-black/30 p-5 backdrop-blur-sm">
      <Typography className="mb-4 text-lg font-bold text-white" type="body-sm">
        Credits
      </Typography>
      <ul className="flex flex-col gap-4">
        {artists.map((name) => (
          <li key={name}>
            <Typography className="font-semibold text-white" type="body-sm">
              {name}
            </Typography>
            <Typography className="text-sm text-white/65" type="body-sm">
              Performer
            </Typography>
          </li>
        ))}
        {albumTitle ? (
          <li>
            <Typography className="font-semibold text-white" type="body-sm">
              {albumTitle}
            </Typography>
            <Typography className="text-sm text-white/65" type="body-sm">
              Album
            </Typography>
          </li>
        ) : null}
      </ul>
    </article>
  );
}

function NextInQueueCard({
  nextTrack,
  queueSource,
  onOpenQueue,
  onPlayNext,
}: {
  nextTrack: { title: string; artistLine: string; artworkUrl?: string } | undefined;
  queueSource: string | null;
  onOpenQueue: () => void;
  onPlayNext: () => void;
}) {
  return (
    <article className="rounded-xl bg-black/30 p-5 backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <Typography className="text-lg font-bold text-white" type="body-sm">
          Next in queue
        </Typography>
        <button
          className="text-sm font-semibold text-white/70 transition-colors hover:text-white"
          type="button"
          onClick={onOpenQueue}
        >
          Open queue
        </button>
      </div>
      {queueSource ? (
        <Typography className="mb-3 text-xs font-semibold uppercase tracking-wide text-white/55">
          {queueSource}
        </Typography>
      ) : null}
      {nextTrack ? (
        <button
          className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-white/10"
          type="button"
          onClick={onPlayNext}
        >
          {nextTrack.artworkUrl ? (
            <SkeletonMediaImage
              alt=""
              className="size-12 shrink-0"
              imageClassName="rounded"
              skeletonClassName="rounded"
              src={nextTrack.artworkUrl}
            />
          ) : (
            <div aria-hidden className="size-12 shrink-0 rounded bg-white/10" />
          )}
          <div className="min-w-0">
            <Typography className="truncate font-medium text-white" type="body-sm">
              {nextTrack.title}
            </Typography>
            <Typography className="truncate text-sm text-white/65" type="body-sm">
              {nextTrack.artistLine}
            </Typography>
          </div>
        </button>
      ) : (
        <Typography className="text-sm text-white/65" type="body-sm">
          Nothing else in the queue.
        </Typography>
      )}
    </article>
  );
}