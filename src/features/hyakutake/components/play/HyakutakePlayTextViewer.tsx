import { Typography } from "@heroui/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type HyakutakePlayTextViewerProps = {
  text: string;
};

export function HyakutakePlayTextViewer({ text }: HyakutakePlayTextViewerProps) {
  const trimmed = text.trim();

  if (!trimmed) {
    return (
      <div className="bg-surface-secondary border-separator/60 flex min-h-64 w-full items-center justify-center rounded-2xl border p-6">
        <Typography className="text-muted" type="body-sm">
          No text content for this item.
        </Typography>
      </div>
    );
  }

  return (
    <article className="bg-surface-secondary border-separator/60 hyakutake-markdown flex max-h-[min(70vh,42rem)] min-h-64 w-full flex-col overflow-auto rounded-2xl border p-6 md:p-8">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{trimmed}</ReactMarkdown>
    </article>
  );
}