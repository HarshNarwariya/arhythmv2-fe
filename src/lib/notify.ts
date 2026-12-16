import { toast } from "@heroui/react";

import { getApiErrorMessage } from "@/lib/api-error";

export function notifyError(message: string) {
  toast.danger(message);
}

export function notifySuccess(message: string) {
  toast.success(message);
}

export function notifyApiError(error: unknown, fallback: string) {
  toast.danger(getApiErrorMessage(error, fallback));
}