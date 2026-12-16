import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FiSmartphone } from "react-icons/fi";
import { Button, Input, Label, Link, TextField } from "@heroui/react";
import { useNavigate } from "react-router-dom";

import { authApi } from "@/features/auth/api/auth-api";
import { AuthAlert } from "@/features/auth/components/AuthAlert";
import { AuthDivider } from "@/features/auth/components/AuthDivider";
import { AuthFooterPrompt } from "@/features/auth/components/AuthFooterPrompt";
import { AuthPageHeader } from "@/features/auth/components/AuthPageHeader";
import { AuthScreenLayout } from "@/features/auth/components/AuthScreenLayout";
import { SocialAuthButton } from "@/features/auth/components/SocialAuthButton";
import { getApiErrorMessage } from "@/lib/api-error";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await authApi.register({
        username,
        email,
        password,
        password_confirm: passwordConfirm,
      });
      navigate("/auth/verify-registration", {
        replace: true,
        state: { email },
      });
    } catch (err) {
      setError(getApiErrorMessage(err, "Registration failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreenLayout>
      <div className="flex flex-col gap-8">
        <AuthPageHeader
          subtitle="We will email you a verification code"
          title="Sign up to start listening"
        />

        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {error ? <AuthAlert message={error} /> : null}

          <TextField fullWidth isRequired name="username" value={username} onChange={setUsername}>
            <Label>Username</Label>
            <Input autoComplete="username" placeholder="Username" />
          </TextField>

          <TextField
            fullWidth
            isRequired
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
          >
            <Label>Email</Label>
            <Input autoComplete="email" placeholder="name@example.com" type="email" />
          </TextField>

          <TextField
            fullWidth
            isRequired
            name="password"
            type="password"
            value={password}
            onChange={setPassword}
          >
            <Label>Password</Label>
            <Input autoComplete="new-password" placeholder="Password" type="password" />
          </TextField>

          <TextField
            fullWidth
            isRequired
            name="password_confirm"
            type="password"
            value={passwordConfirm}
            onChange={setPasswordConfirm}
          >
            <Label>Confirm password</Label>
            <Input autoComplete="new-password" placeholder="Confirm password" type="password" />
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

        <AuthDivider />

        <div className="flex flex-col gap-3">
          <SocialAuthButton icon={FiSmartphone} onPress={() => undefined}>
            Continue with Phone Number
          </SocialAuthButton>
          <SocialAuthButton icon={FcGoogle} onPress={() => undefined}>
            Continue with Google
          </SocialAuthButton>
        </div>

        <AuthFooterPrompt>
          Already have an account? <Link onPress={() => navigate("/auth/login")}>Sign in</Link>
        </AuthFooterPrompt>
      </div>
    </AuthScreenLayout>
  );
}