import { useEffect, useState } from "react";
import { Button, Link, Typography } from "@heroui/react";
import { useLocation, useNavigate } from "react-router-dom";

import { authApi } from "@/features/auth/api/auth-api";
import { AuthFooterPrompt } from "@/features/auth/components/AuthFooterPrompt";
import { AuthPageHeader } from "@/features/auth/components/AuthPageHeader";
import { AuthScreenLayout } from "@/features/auth/components/AuthScreenLayout";
import {
  VERIFICATION_CODE_LENGTH,
  VerificationCodeInput,
} from "@/features/auth/components/VerificationCodeInput";
import { notifyAuthChange } from "@/hooks/useStoredUser";
import { notifyApiError, notifySuccess } from "@/lib/notify";
import { tokenStorage } from "@/lib/storage";

type LocationState = {
  email?: string;
};

export default function VerifyRegistrationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as LocationState | null)?.email?.trim() ?? "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate("/auth/register", { replace: true });
    }
  }, [email, navigate]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await authApi.verifyRegistration({ email, otp });
      tokenStorage.setTokens(data.access, data.refresh);
      tokenStorage.setUser(data.user);
      notifyAuthChange();
      navigate("/", { replace: true });
    } catch (err) {
      notifyApiError(err, "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const onResend = async () => {
    setResendLoading(true);
    try {
      const { data } = await authApi.resendOtp({ email, purpose: "register" });
      setOtp("");
      notifySuccess(data.message);
    } catch (err) {
      notifyApiError(err, "Could not resend code");
    } finally {
      setResendLoading(false);
    }
  };

  if (!email) {
    return null;
  }

  return (
    <AuthScreenLayout>
      <div className="flex flex-col gap-8">
        <AuthPageHeader
          subtitle="Enter the 6-digit code we sent to your email"
          title="Verify your email"
        />

        <Typography className="text-muted text-center break-all" type="body-sm">
          {email}
        </Typography>

        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          <VerificationCodeInput value={otp} onChange={setOtp} />

          <Button
            fullWidth
            isDisabled={loading || otp.length !== VERIFICATION_CODE_LENGTH}
            isPending={loading}
            size="lg"
            type="submit"
            variant="primary"
          >
            Continue
          </Button>

          <Button
            fullWidth
            isDisabled={resendLoading}
            isPending={resendLoading}
            size="lg"
            type="button"
            variant="outline"
            onPress={onResend}
          >
            Resend code
          </Button>
        </form>

        <AuthFooterPrompt>
          <Link onPress={() => navigate("/auth/register")}>Back to sign up</Link>
        </AuthFooterPrompt>
      </div>
    </AuthScreenLayout>
  );
}