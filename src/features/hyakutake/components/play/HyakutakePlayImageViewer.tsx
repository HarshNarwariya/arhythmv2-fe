import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

type HyakutakePlayImageViewerProps = {
  alt: string;
  src: string;
};

export function HyakutakePlayImageViewer({ alt, src }: HyakutakePlayImageViewerProps) {
  return (
    <PhotoProvider maskOpacity={0.85}>
      <div className="bg-default/90 relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl">
        <PhotoView src={src}>
          <img
            alt={alt}
            className="max-h-full max-w-full cursor-zoom-in object-contain transition-opacity hover:opacity-95"
            src={src}
          />
        </PhotoView>
      </div>
    </PhotoProvider>
  );
}