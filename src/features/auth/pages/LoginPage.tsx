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
import { tokenStorage } from "@/lib/storage";

export default function LoginPage() {
  const navigate = useNavigate();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { data } = await authApi.login({ login, password });
      tokenStorage.setTokens(data.access, data.refresh);
      tokenStorage.setUser(data.user);
      navigate("/", { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreenLayout>
      <div className="flex flex-col gap-8">
        <AuthPageHeader title="Welcome back" />

        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {error ? <AuthAlert message={error} /> : null}

          <TextField fullWidth isRequired name="login" value={login} onChange={setLogin}>
            <Label>Email or username</Label>
            <Input autoComplete="username" placeholder="Email or username" />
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
            <Input autoComplete="current-password" placeholder="Password" type="password" />
          </TextField>

          <Link className="text-sm self-end" onPress={() => navigate("/auth/forgot-password")}>
            Forgot your password?
          </Link>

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
          Don&apos;t have an account? <Link onPress={() => navigate("/auth/register")}>Sign up</Link>
        </AuthFooterPrompt>
      </div>
    </AuthScreenLayout>
  );
}