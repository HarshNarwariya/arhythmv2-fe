export type AuthUser = {
  id: number;
  username: string;
  email: string;
};

export type LoginPayload = {
  login: string;
  password: string;
};

export type RegisterGender =
  | "man"
  | "woman"
  | "non_binary"
  | "something_else"
  | "prefer_not_to_say";

export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
  display_name: string;
  date_of_birth: string;
  gender: RegisterGender;
};

export type UsernameAvailableResponse = {
  available: boolean;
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