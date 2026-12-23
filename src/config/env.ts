const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1";

const hyakutakeContentBaseUrl =
  import.meta.env.VITE_HYAKUTAKE_CONTENT_BASE_URL ??
  "https://veliho8037lanvoscom.pythonanywhere.com/file";

export const env = {
  apiBaseUrl: apiBaseUrl.replace(/\/$/, ""),
  hyakutakeContentBaseUrl: hyakutakeContentBaseUrl.replace(/\/$/, ""),
};