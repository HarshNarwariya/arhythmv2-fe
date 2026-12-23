export function formatHyakutakeEntryLabel(order: number) {
  const safe = Number.isFinite(order) && order > 0 ? order : 1;
  return `Entry ${String(safe).padStart(3, "0")}`;
}