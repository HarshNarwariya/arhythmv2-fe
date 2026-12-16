import { apiClient } from "@/api/client";
import type {
  AuthTokensResponse,
  ForgotPasswordPayload,
  LoginPayload,
  MessageResponse,
  RegisterPayload,
  ResendOtpPayload,
  ResetPasswordPayload,
  UsernameAvailableResponse,
  VerifyRegistrationPayload,
} from "@/features/auth/types";

const AUTH_PREFIX = "/auth";

export const authApi = {
  checkUsernameAvailable(username: string) {
    return apiClient.get<UsernameAvailableResponse>(
      `${AUTH_PREFIX}/username-available/`,
      { params: { username } },
    );
  },
  register(payload: RegisterPayload) {
    return apiClient.post<MessageResponse>(`${AUTH_PREFIX}/register/`, payload);
  },
  verifyRegistration(payload: VerifyRegistrationPayload) {
    return apiClient.post<AuthTokensResponse>(
      `${AUTH_PREFIX}/verify-registration/`,
      payload,
    );
  },
  login(payload: LoginPayload) {
    return apiClient.post<AuthTokensResponse>(`${AUTH_PREFIX}/login/`, payload);
  },
  forgotPassword(payload: ForgotPasswordPayload) {
    return apiClient.post<MessageResponse>(
      `${AUTH_PREFIX}/forgot-password/`,
      payload,
    );
  },
  resetPassword(payload: ResetPasswordPayload) {
    return apiClient.post<MessageResponse>(
      `${AUTH_PREFIX}/reset-password/`,
      payload,
    );
  },
  resendOtp(payload: ResendOtpPayload) {
    return apiClient.post<MessageResponse>(`${AUTH_PREFIX}/resend-otp/`, payload);
  },
};