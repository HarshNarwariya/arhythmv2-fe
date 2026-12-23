import { Spinner, Typography } from "@heroui/react";
import { useEffect, useRef, useState } from "react";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { setupHyakutakePdfWorker } from "@/features/hyakutake/lib/setup-hyakutake-pdf-worker";

setupHyakutakePdfWorker();

type HyakutakePlayPdfViewerProps = {
  fileUrl: string;
  title: string;
};

export function HyakutakePlayPdfViewer({ fileUrl, title }: HyakutakePlayPdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageWidth, setPageWidth] = useState(640);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width && width > 0) {
        setPageWidth(Math.floor(width));
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-default/90 flex max-h-[min(78vh,48rem)] min-h-64 w-full flex-col overflow-auto rounded-2xl p-3 md:p-4"
    >
      {error ? (
        <Typography className="text-danger px-2 py-4" type="body-sm">
          {error}
        </Typography>
      ) : (
        <Document
          file={fileUrl}
          loading={
            <div className="flex justify-center py-16">
              <Spinner size="lg" />
            </div>
          }
          onLoadError={() => setError("Could not load this PDF.")}
          onLoadSuccess={({ numPages: total }) => setNumPages(total)}
        >
          {Array.from({ length: numPages }, (_, index) => (
            <Page
              key={`page-${index + 1}`}
              className="mb-4 !bg-white shadow-md ring-1 ring-black/5 last:mb-0"
              pageNumber={index + 1}
              renderTextLayer
              renderAnnotationLayer
              width={pageWidth}
            />
          ))}
        </Document>
      )}
      {numPages > 0 ? (
        <p className="text-muted sr-only">
          {title} — {numPages} pages
        </p>
      ) : null}
    </div>
  );
}