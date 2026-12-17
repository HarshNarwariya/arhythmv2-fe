import { Skeleton } from "@heroui/react";
import clsx from "clsx";
import { useLayoutEffect, useRef, useState } from "react";

/** URLs that finished loading in this tab — avoids skeleton flash on remount/navigation. */
const loadedMediaUrls = new Set<string>();

function isMediaCached(src: string) {
  return loadedMediaUrls.has(src);
}

function markMediaLoaded(src: string) {
  loadedMediaUrls.add(src);
}

type SkeletonMediaImageProps = {
  src?: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  skeletonClassName?: string;
  draggable?: boolean;
  loading?: "eager" | "lazy";
};

export function SkeletonMediaImage({
  src,
  alt,
  className,
  imageClassName,
  skeletonClassName,
  draggable = false,
  loading = "lazy",
}: SkeletonMediaImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(() => (src ? isMediaCached(src) : false));

  useLayoutEffect(() => {
    if (!src) {
      setLoaded(false);
      return;
    }

    if (isMediaCached(src)) {
      setLoaded(true);
      return;
    }

    const node = imgRef.current;
    if (node?.complete && node.naturalWidth > 0) {
      markMediaLoaded(src);
      setLoaded(true);
      return;
    }

    setLoaded(false);
  }, [src]);

  if (!src) {
    return (
      <Skeleton
        aria-hidden
        className={clsx("block h-full w-full", skeletonClassName, className)}
      />
    );
  }

  const showSkeleton = !loaded;

  return (
    <div className={clsx("relative overflow-hidden", className)}>
      {showSkeleton ? (
        <Skeleton
          aria-hidden
          className={clsx("absolute inset-0 z-[1] h-full w-full", skeletonClassName)}
        />
      ) : null}
      <img
        ref={imgRef}
        alt={alt}
        className={clsx(
          "h-full w-full object-cover transition-opacity duration-200",
          showSkeleton ? "opacity-0" : "opacity-100",
          imageClassName,
        )}
        draggable={draggable}
        loading={loading}
        src={src}
        onError={() => setLoaded(true)}
        onLoad={() => {
          markMediaLoaded(src);
          setLoaded(true);
        }}
      />
    </div>
  );
}