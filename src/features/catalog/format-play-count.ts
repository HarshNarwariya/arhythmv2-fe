export function formatPlayCount(count: number) {
  if (!Number.isFinite(count) || count < 0) {
    return "0";
  }
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count);
}