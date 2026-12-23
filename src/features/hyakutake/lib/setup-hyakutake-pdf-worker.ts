import { pdfjs } from "react-pdf";

let configured = false;

/** Configure PDF.js worker once for Hyakutake PDF viewing (react-pdf). */
export function setupHyakutakePdfWorker() {
  if (configured) {
    return;
  }
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();
  configured = true;
}