import axios from "axios";

export function getApiErrorMessage(error: unknown, fallback = "Something went wrong") {
  if (!axios.isAxiosError(error)) {
    return fallback;
  }

  const data = error.response?.data;

  if (typeof data === "string" && data.trim()) {
    return data;
  }

  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    if (typeof record.detail === "string") {
      return record.detail;
    }
    if (typeof record.message === "string") {
      return record.message;
    }
    const firstKey = Object.keys(record)[0];
    const firstVal = firstKey ? record[firstKey] : null;
    if (Array.isArray(firstVal) && typeof firstVal[0] === "string") {
      return firstVal[0];
    }
  }

  return fallback;
}