type AuthAlertProps = {
  message: string;
  variant?: "error" | "success";
};

export function AuthAlert({ message, variant = "error" }: AuthAlertProps) {
  const styles =
    variant === "success"
      ? "border-success/30 bg-success/10 text-success"
      : "border-danger/30 bg-danger/10 text-danger";

  return (
    <p className={`rounded-lg border px-3 py-2 text-sm ${styles}`} role="alert">
      {message}
    </p>
  );
}