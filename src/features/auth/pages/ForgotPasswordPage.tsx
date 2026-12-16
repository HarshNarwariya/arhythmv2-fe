import { useEffect, useState } from "react";
import {
  Button,
  Input,
  InputGroup,
  Label,
  Link,
  TextField,
  Typography,
} from "@heroui/react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";

import { authApi } from "@/features/auth/api/auth-api";
import { AuthFooterPrompt } from "@/features/auth/components/AuthFooterPrompt";
import { AuthPageHeader } from "@/features/auth/components/AuthPageHeader";
import { AuthScreenLayout } from "@/features/auth/components/AuthScreenLayout";
import { PasswordRequirements } from "@/features/auth/components/PasswordRequirements";
import { RegisterWizardLayout } from "@/features/auth/components/RegisterWizardLayout";
import {
  VERIFICATION_CODE_LENGTH,
  VerificationCodeInput,
} from "@/features/auth/components/VerificationCodeInput";
import { FORGOT_PASSWORD_STEP_COUNT } from "@/features/auth/forgot-password/constants";
import { isPasswordValid } from "@/features/auth/register/password-rules";
import { notifyApiError, notifyError, notifySuccess } from "@/lib/notify";

const WIZARD_STEP_TITLES = ["Enter verification code", "Create a password"] as const;

type LocationState = {
  email?: string;
  resumeWizard?: boolean;
};

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = (location.state as LocationState | null) ?? {};

  const [phase, setPhase] = useState<"landing" | "wizard">("landing");
  const [wizardStep, setWizardStep] = useState(1);
  const [email, setEmail] = useState(routeState.email?.trim() ?? "");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  useEffect(() => {
    if (routeState.resumeWizard && routeState.email?.trim()) {
      setEmail(routeState.email.trim());
      setPhase("wizard");
      setWizardStep(1);
    }
  }, [routeState.email, routeState.resumeWizard]);

  const onBack = () => {
    if (wizardStep === 1) {
      setPhase("landing");
      return;
    }
    setWizardStep((value) => value - 1);
  };

  const onContinueEmail = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      notifyError("Enter your email.");
      return;
    }
    setEmail(trimmed);
    setLoading(true);
    try {
      await authApi.forgotPassword({ email: trimmed });
      setPhase("wizard");
      setWizardStep(1);
    } catch (err) {
      notifyApiError(err, "Request failed");
    } finally {
      setLoading(false);
    }
  };

  const onContinueOtp = (event: React.FormEvent) => {
    event.preventDefault();
    if (otp.length !== VERIFICATION_CODE_LENGTH) {
      notifyError("Enter the 6-digit verification code.");
      return;
    }
    setWizardStep(2);
  };

  const onResend = async () => {
    setResendLoading(true);
    try {
      const { data } = await authApi.resendOtp({ email, purpose: "password_reset" });
      setOtp("");
      notifySuccess(data.message);
    } catch (err) {
      notifyApiError(err, "Could not resend code");
    } finally {
      setResendLoading(false);
    }
  };

  const onResetPassword = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isPasswordValid(password)) {
      notifyError("Your password does not meet the requirements.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await authApi.resetPassword({ email, otp, password });
      notifySuccess(data.message);
      setTimeout(() => navigate("/auth/login", { replace: true }), 1200);
    } catch (err) {
      notifyApiError(err, "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  if (phase === "landing") {
    return (
      <AuthScreenLayout>
        <div className="flex flex-col gap-8">
          <AuthPageHeader title="Forgot your password?" />

          <form className="flex flex-col gap-4" onSubmit={onContinueEmail}>
            <TextField
              fullWidth
              isRequired
              name="email"
              type="email"
              value={email}
              onChange={setEmail}
            >
              <Label>Email address</Label>
              <Input autoComplete="email" placeholder="name@domain.com" type="email" />
            </TextField>

            <Button
              fullWidth
              isDisabled={loading}
              isPending={loading}
              size="lg"
              type="submit"
              variant="primary"
            >
              Next
            </Button>
          </form>

          <AuthFooterPrompt>
            Remember your password?{" "}
            <Link onPress={() => navigate("/auth/login")}>Log in</Link>
          </AuthFooterPrompt>
        </div>
      </AuthScreenLayout>
    );
  }

  const displayStep = wizardStep + 1;

  return (
    <RegisterWizardLayout
      step={displayStep}
      title={WIZARD_STEP_TITLES[wizardStep - 1]}
      totalSteps={FORGOT_PASSWORD_STEP_COUNT}
      onBack={onBack}
    >
      {wizardStep === 1 ? (
        <form className="flex flex-col gap-6" onSubmit={onContinueOtp}>
          <Typography className="text-muted break-all" type="body-sm">
            {email}
          </Typography>

          <VerificationCodeInput value={otp} onChange={setOtp} />

          <Button
            fullWidth
            isDisabled={otp.length !== VERIFICATION_CODE_LENGTH}
            size="lg"
            type="submit"
            variant="primary"
          >
            Next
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
      ) : null}

      {wizardStep === 2 ? (
        <form className="flex flex-col gap-6" onSubmit={onResetPassword}>
          <Typography className="text-muted break-all" type="body-sm">
            {email}
          </Typography>

          <TextField
            fullWidth
            isRequired
            name="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={setPassword}
          >
            <Label>Password</Label>
            <InputGroup>
              <InputGroup.Input
                autoComplete="new-password"
                placeholder="New password"
                type={showPassword ? "text" : "password"}
              />
              <InputGroup.Suffix>
                <Button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  size="sm"
                  type="button"
                  variant="ghost"
                  onPress={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? (
                    <FiEyeOff aria-hidden className="size-4" />
                  ) : (
                    <FiEye aria-hidden className="size-4" />
                  )}
                </Button>
              </InputGroup.Suffix>
            </InputGroup>
          </TextField>

          <PasswordRequirements password={password} />

          <Button
            fullWidth
            isDisabled={loading || !isPasswordValid(password)}
            isPending={loading}
            size="lg"
            type="submit"
            variant="primary"
          >
            Reset password
          </Button>
        </form>
      ) : null}
    </RegisterWizardLayout>
  );
}