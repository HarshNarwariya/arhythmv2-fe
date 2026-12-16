export type AuthUser = {
  id: number;
  username: string;
  email: string;
};

export type LoginPayload = {
  login: string;
  password: string;
};

export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
};

export type VerifyRegistrationPayload = {
  email: string;
  otp: string;
};

export type ForgotPasswordPayload = {
  email: string;
};

export type ResetPasswordPayload = {
  email: string;
  otp: string;
  password: string;
  password_confirm: string;
};

export type ResendOtpPayload = {
  email: string;
  purpose: "register" | "password_reset";
};

export type AuthTokensResponse = {
  access: string;
  refresh: string;
  user: AuthUser;
};

export type MessageResponse = {
  message: string;
};