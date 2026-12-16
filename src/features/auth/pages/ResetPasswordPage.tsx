import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type LocationState = {
  email?: string;
};

/** Legacy route — password reset lives on the forgot-password wizard. */
export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as LocationState | null)?.email?.trim();

  useEffect(() => {
    navigate("/auth/forgot-password", {
      replace: true,
      state: email ? { email, resumeWizard: true } : undefined,
    });
  }, [email, navigate]);

  return null;
}