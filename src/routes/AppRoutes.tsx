import { Route, Routes } from "react-router-dom";

import ForgotPasswordPage from "@/features/auth/pages/ForgotPasswordPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import ResetPasswordPage from "@/features/auth/pages/ResetPasswordPage";
import VerifyRegistrationPage from "@/features/auth/pages/VerifyRegistrationPage";
import CatalogBrowsePage from "@/pages/CatalogBrowsePage";
import IndexPage from "@/pages/index";
import NotFoundPage from "@/pages/NotFoundPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<CatalogBrowsePage />} path="/browse/:section" />
      <Route element={<LoginPage />} path="/auth/login" />
      <Route element={<RegisterPage />} path="/auth/register" />
      <Route element={<VerifyRegistrationPage />} path="/auth/verify-registration" />
      <Route element={<ForgotPasswordPage />} path="/auth/forgot-password" />
      <Route element={<ResetPasswordPage />} path="/auth/reset-password" />
      <Route element={<NotFoundPage />} path="*" />
    </Routes>
  );
}