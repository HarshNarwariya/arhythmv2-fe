import { env } from "@/config/env";

/** Build a Hyakutake content URL from a stored file id. */
export function hyakutakeContentFileUrl(
  fileId: string | null | undefined,
): string | undefined {
  const id = fileId?.trim();
  if (!id) {
    return undefined;
  }
  const base = env.hyakutakeContentBaseUrl.replace(/\/$/, "");
  return `${base}/${encodeURIComponent(id)}`;
}