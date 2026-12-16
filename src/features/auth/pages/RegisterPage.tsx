import type { DateValue } from "@internationalized/date";
import { useState } from "react";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  Button,
  Description,
  Input,
  InputGroup,
  Label,
  Link,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@heroui/react";
import { FiCheck, FiEye, FiEyeOff, FiLoader, FiSmartphone, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { authApi } from "@/features/auth/api/auth-api";
import { AuthDivider } from "@/features/auth/components/AuthDivider";
import { AuthFooterPrompt } from "@/features/auth/components/AuthFooterPrompt";
import { AuthPageHeader } from "@/features/auth/components/AuthPageHeader";
import { AuthScreenLayout } from "@/features/auth/components/AuthScreenLayout";
import { DateOfBirthPicker } from "@/features/auth/components/DateOfBirthPicker";
import { PasswordRequirements } from "@/features/auth/components/PasswordRequirements";
import { RegisterWizardLayout } from "@/features/auth/components/RegisterWizardLayout";
import { SocialAuthButton } from "@/features/auth/components/SocialAuthButton";
import { GENDER_OPTIONS } from "@/features/auth/register/constants";
import { dateValueToIso } from "@/features/auth/register/date-of-birth";
import { isPasswordValid } from "@/features/auth/register/password-rules";
import { useUsernameAvailability } from "@/features/auth/register/useUsernameAvailability";
import type { RegisterGender } from "@/features/auth/types";
import { notifyApiError, notifyError } from "@/lib/notify";

const WIZARD_STEP_TITLES = [
  "Create a password",
  "Tell us about yourself",
  "Choose a username",
] as const;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<"landing" | "wizard">("landing");
  const [wizardStep, setWizardStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState<DateValue | null>(null);
  const [gender, setGender] = useState<RegisterGender>("prefer_not_to_say");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const usernameState = useUsernameAvailability(
    username,
    phase === "wizard" && wizardStep === 3,
  );

  const dobIso = dateValueToIso(dateOfBirth);

  const onBack = () => {
    if (wizardStep === 1) {
      setPhase("landing");
      return;
    }
    setWizardStep((value) => value - 1);
  };

  const onContinueEmail = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      notifyError("Enter your email.");
      return;
    }
    setEmail(trimmed);
    setPhase("wizard");
    setWizardStep(1);
  };

  const onContinuePassword = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isPasswordValid(password)) {
      notifyError("Your password does not meet the requirements.");
      return;
    }
    setWizardStep(2);
  };

  const onContinueAbout = (event: React.FormEvent) => {
    event.preventDefault();
    const name = displayName.trim();
    if (!name) {
      notifyError("Enter your name.");
      return;
    }
    if (!dobIso) {
      notifyError("Select your date of birth.");
      return;
    }
    setDisplayName(name);
    setWizardStep(3);
  };

  const onCreateAccount = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedUsername = username.trim();
    if (trimmedUsername.length < 3) {
      notifyError("Username must be at least 3 characters.");
      return;
    }
    if (usernameState !== "available") {
      notifyError("Choose an available username.");
      return;
    }
    if (!dobIso) {
      notifyError("Enter a valid date of birth.");
      return;
    }

    setLoading(true);
    try {
      await authApi.register({
        email: email.trim(),
        password,
        username: trimmedUsername,
        display_name: displayName.trim(),
        date_of_birth: dobIso,
        gender,
      });
      navigate("/auth/verify-registration", {
        replace: true,
        state: { email: email.trim() },
      });
    } catch (err) {
      notifyApiError(err, "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const usernameSuffix = () => {
    if (usernameState === "loading") {
      return <FiLoader aria-hidden className="text-muted size-4 animate-spin" />;
    }
    if (usernameState === "available") {
      return <FiCheck aria-hidden className="text-success size-4" />;
    }
    if (usernameState === "taken" || usernameState === "too_short") {
      return <FiX aria-hidden className="text-danger size-4" />;
    }
    return null;
  };

  if (phase === "landing") {
    return (
      <AuthScreenLayout>
        <div className="flex flex-col gap-8">
          <AuthPageHeader title="Sign up to start listening" />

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

            <Button fullWidth size="lg" type="submit" variant="primary">
              Next
            </Button>
          </form>

          <AuthDivider />

          <div className="flex flex-col gap-3">
            <SocialAuthButton icon={FiSmartphone} onPress={() => undefined}>
              Sign up with phone number
            </SocialAuthButton>
            <SocialAuthButton icon={FcGoogle} onPress={() => undefined}>
              Sign up with Google
            </SocialAuthButton>
            <SocialAuthButton icon={FaApple} onPress={() => undefined}>
              Sign up with Apple
            </SocialAuthButton>
          </div>

          <AuthFooterPrompt>
            Already have an account?{" "}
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
      onBack={onBack}
    >
      {wizardStep === 1 ? (
        <form className="flex flex-col gap-6" onSubmit={onContinuePassword}>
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
                placeholder="Password"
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
            isDisabled={!isPasswordValid(password)}
            size="lg"
            type="submit"
            variant="primary"
          >
            Next
          </Button>
        </form>
      ) : null}

      {wizardStep === 2 ? (
        <form className="flex flex-col gap-8" onSubmit={onContinueAbout}>
          <TextField
            fullWidth
            isRequired
            name="display_name"
            value={displayName}
            onChange={setDisplayName}
          >
            <Label>Name</Label>
            <Description>This name will appear on your profile</Description>
            <Input autoComplete="name" placeholder="Your name" />
          </TextField>

          <DateOfBirthPicker value={dateOfBirth} onChange={setDateOfBirth} />

          <RadioGroup
            name="gender"
            value={gender}
            onChange={(value) => setGender(value as RegisterGender)}
          >
            <Label>Gender</Label>
            <Description>
              We use your gender to help personalise recommendations for you.
            </Description>
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
              {GENDER_OPTIONS.map((option) => (
                <Radio key={option.value} value={option.value}>
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    {option.label}
                  </Radio.Content>
                </Radio>
              ))}
            </div>
          </RadioGroup>

          <Button fullWidth size="lg" type="submit" variant="primary">
            Next
          </Button>
        </form>
      ) : null}

      {wizardStep === 3 ? (
        <form className="flex flex-col gap-6" onSubmit={onCreateAccount}>
          <TextField
            fullWidth
            isRequired
            name="username"
            value={username}
            onChange={setUsername}
          >
            <Label>Username</Label>
            <Description>This is how others find you on ARHYTHM.</Description>
            <InputGroup>
              <InputGroup.Input autoComplete="username" placeholder="Username" />
              <InputGroup.Suffix>{usernameSuffix()}</InputGroup.Suffix>
            </InputGroup>
          </TextField>
          {usernameState === "taken" ? (
            <Typography className="text-danger" type="body-sm">
              That username is taken.
            </Typography>
          ) : null}
          {usernameState === "too_short" && username.trim().length > 0 ? (
            <Typography className="text-danger" type="body-sm">
              Username must be at least 3 characters.
            </Typography>
          ) : null}

          <Button
            fullWidth
            isDisabled={loading || usernameState !== "available"}
            isPending={loading}
            size="lg"
            type="submit"
            variant="primary"
          >
            Create account
          </Button>
        </form>
      ) : null}
    </RegisterWizardLayout>
  );
}