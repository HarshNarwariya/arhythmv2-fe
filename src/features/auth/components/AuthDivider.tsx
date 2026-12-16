export function AuthDivider() {
  return (
    <div className="flex items-center gap-3">
      <span className="bg-separator h-px flex-1" aria-hidden />
      <span className="text-muted text-sm font-medium">or</span>
      <span className="bg-separator h-px flex-1" aria-hidden />
    </div>
  );
}