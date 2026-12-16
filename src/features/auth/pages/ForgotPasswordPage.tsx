import { useState } from "react";
import { Button, Input, Label, Link, TextField } from "@heroui/react";
import { useNavigate } from "react-router-dom";

import { authApi } from "@/features/auth/api/auth-api";
import { AuthAlert } from "@/features/auth/components/AuthAlert";
import { AuthFooterPrompt } from "@/features/auth/components/AuthFooterPrompt";
import { AuthPageHeader } from "@/features/auth/components/AuthPageHeader";
import { AuthScreenLayout } from "@/features/auth/components/AuthScreenLayout";
import { getApiErrorMessage } from "@/lib/api-error";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await authApi.forgotPassword({ email });
      navigate("/auth/reset-password", {
        replace: true,
        state: { email },
      });
    } catch (err) {
      setError(getApiErrorMessage(err, "Request failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreenLayout>
      <div className="flex flex-col gap-8">
        <AuthPageHeader
          subtitle="We will send a reset code to your email"
          title="Forgot your password?"
        />

        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {error ? <AuthAlert message={error} /> : null}

          <TextField fullWidth isRequired name="email" type="email" value={email} onChange={setEmail}>
            <Label>Email</Label>
            <Input autoComplete="email" placeholder="name@example.com" type="email" />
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
        </form>

        <AuthFooterPrompt>
          <Link onPress={() => navigate("/auth/login")}>Back to sign in</Link>
        </AuthFooterPrompt>
      </div>
    </AuthScreenLayout>
  );
}