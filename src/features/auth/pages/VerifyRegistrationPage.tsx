import { useState } from "react";
import { Button, Input, Label, Link, TextField } from "@heroui/react";
import { useLocation, useNavigate } from "react-router-dom";

import { authApi } from "@/features/auth/api/auth-api";
import { AuthAlert } from "@/features/auth/components/AuthAlert";
import { AuthFooterPrompt } from "@/features/auth/components/AuthFooterPrompt";
import { AuthPageHeader } from "@/features/auth/components/AuthPageHeader";
import { AuthScreenLayout } from "@/features/auth/components/AuthScreenLayout";
import { getApiErrorMessage } from "@/lib/api-error";
import { tokenStorage } from "@/lib/storage";

type LocationState = {
  email?: string;
};

export default function VerifyRegistrationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialEmail = (location.state as LocationState | null)?.email ?? "";

  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const { data } = await authApi.verifyRegistration({ email, otp });
      tokenStorage.setTokens(data.access, data.refresh);
      tokenStorage.setUser(data.user);
      navigate("/", { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, "Verification failed"));
    } finally {
      setLoading(false);
    }
  };

  const onResend = async () => {
    setError(null);
    setInfo(null);
    setResendLoading(true);
    try {
      const { data } = await authApi.resendOtp({ email, purpose: "register" });
      setInfo(data.message);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not resend code"));
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AuthScreenLayout>
      <div className="flex flex-col gap-8">
        <AuthPageHeader
          subtitle="Enter the 6-digit code we sent to your email"
          title="Verify your email"
        />

        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {error ? <AuthAlert message={error} /> : null}
          {info ? <AuthAlert message={info} variant="success" /> : null}

          <TextField fullWidth isRequired name="email" type="email" value={email} onChange={setEmail}>
            <Label>Email</Label>
            <Input autoComplete="email" placeholder="name@example.com" type="email" />
          </TextField>

          <TextField
            fullWidth
            isRequired
            name="otp"
            value={otp}
            onChange={(value) => setOtp(String(value).replace(/\D/g, "").slice(0, 6))}
          >
            <Label>Verification code</Label>
            <Input inputMode="numeric" maxLength={6} placeholder="000000" />
          </TextField>

          <Button
            fullWidth
            isDisabled={loading}
            isPending={loading}
            size="lg"
            type="submit"
            variant="primary"
          >
            Continue
          </Button>

          <Button
            fullWidth
            isDisabled={resendLoading || !email}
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