export function CatalogEntityTrackListHeader() {
  return (
    <div className="text-muted border-separator mb-2 hidden grid-cols-[auto_minmax(0,1fr)_minmax(5rem,auto)_auto] gap-4 border-b px-3 pb-2 text-xs font-medium uppercase sm:grid">
      <span className="w-6 text-center">#</span>
      <span>Title</span>
      <span className="text-right">Plays</span>
      <span className="w-12 text-right">
        <span className="sr-only">Duration</span>⏱
      </span>
    </div>
  );
}