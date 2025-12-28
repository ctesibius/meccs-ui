import * as React from "react";
import { Eye, EyeOff, Mail, Lock, User, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface SignupFormProps extends React.HTMLAttributes<HTMLFormElement> {
  onSubmit?: (data: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
  }) => void;
  isLoading?: boolean;
  error?: string;
  nameLabel?: string;
  emailLabel?: string;
  passwordLabel?: string;
  confirmPasswordLabel?: string;
  termsLabel?: string;
  submitLabel?: string;
  showPasswordStrength?: boolean;
  className?: string;
}

const getPasswordStrength = (password: string): {
  strength: number;
  label: string;
  color: string;
} => {
  if (!password) {
    return { strength: 0, label: "", color: "" };
  }

  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
  const colors = ["bg-destructive", "bg-destructive", "bg-warning", "bg-primary", "bg-success"];

  return {
    strength: (strength / 5) * 100,
    label: labels[Math.min(strength, 4)],
    color: colors[Math.min(strength, 4)],
  };
};

export const SignupForm = React.forwardRef<HTMLFormElement, SignupFormProps>(
  (
    {
      onSubmit,
      isLoading = false,
      error,
      nameLabel = "Full Name",
      emailLabel = "Email",
      passwordLabel = "Password",
      confirmPasswordLabel = "Confirm Password",
      termsLabel = "I agree to the Terms and Conditions",
      submitLabel = "Create Account",
      showPasswordStrength = true,
      className,
      ...props
    },
    ref
  ) => {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");
    const [acceptTerms, setAcceptTerms] = React.useState(false);
    const [showPassword, setShowPassword] = React.useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
    const [validationErrors, setValidationErrors] = React.useState<{
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
      terms?: string;
    }>({});

    const passwordStrength = React.useMemo(
      () => getPasswordStrength(password),
      [password]
    );

    const validate = () => {
      const errors: {
        name?: string;
        email?: string;
        password?: string;
        confirmPassword?: string;
        terms?: string;
      } = {};

      if (!name.trim()) {
        errors.name = "Name is required";
      }

      if (!email) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Please enter a valid email";
      }

      if (!password) {
        errors.password = "Password is required";
      } else if (password.length < 8) {
        errors.password = "Password must be at least 8 characters";
      }

      if (!confirmPassword) {
        errors.confirmPassword = "Please confirm your password";
      } else if (password !== confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }

      if (!acceptTerms) {
        errors.terms = "You must accept the terms and conditions";
      }

      setValidationErrors(errors);
      return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!validate()) {
        return;
      }

      onSubmit?.({ name, email, password, confirmPassword, acceptTerms });
    };

    return (
      <form
        ref={ref}
        onSubmit={handleSubmit}
        className={cn("space-y-4", className)}
        {...props}
      >
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="name">{nameLabel}</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (validationErrors.name) {
                  setValidationErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              className={cn("pl-10", validationErrors.name && "border-destructive")}
              disabled={isLoading}
              required
            />
          </div>
          {validationErrors.name && (
            <p className="text-sm text-destructive">{validationErrors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">{emailLabel}</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (validationErrors.email) {
                  setValidationErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              className={cn("pl-10", validationErrors.email && "border-destructive")}
              disabled={isLoading}
              required
            />
          </div>
          {validationErrors.email && (
            <p className="text-sm text-destructive">{validationErrors.email}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">{passwordLabel}</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (validationErrors.password) {
                  setValidationErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              className={cn("pl-10 pr-10", validationErrors.password && "border-destructive")}
              disabled={isLoading}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {showPasswordStrength && password && (
            <div className="space-y-1">
              <Progress value={passwordStrength.strength} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Password strength: <span className={cn("font-medium", passwordStrength.color.replace("bg-", "text-"))}>{passwordStrength.label}</span>
              </p>
            </div>
          )}
          {validationErrors.password && (
            <p className="text-sm text-destructive">{validationErrors.password}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">{confirmPasswordLabel}</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (validationErrors.confirmPassword) {
                  setValidationErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                }
              }}
              className={cn(
                "pl-10 pr-10",
                validationErrors.confirmPassword && "border-destructive",
                confirmPassword && password === confirmPassword && "border-success"
              )}
              disabled={isLoading}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              tabIndex={-1}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
            {confirmPassword && password === confirmPassword && (
              <Check className="absolute right-10 top-1/2 transform -translate-y-1/2 h-4 w-4 text-success" />
            )}
            {confirmPassword && password !== confirmPassword && (
              <X className="absolute right-10 top-1/2 transform -translate-y-1/2 h-4 w-4 text-destructive" />
            )}
          </div>
          {validationErrors.confirmPassword && (
            <p className="text-sm text-destructive">{validationErrors.confirmPassword}</p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-start space-x-2">
            <Checkbox
              id="terms"
              checked={acceptTerms}
              onCheckedChange={(checked) => {
                setAcceptTerms(checked === true);
                if (validationErrors.terms) {
                  setValidationErrors((prev) => ({ ...prev, terms: undefined }));
                }
              }}
              disabled={isLoading}
              className="mt-1"
            />
            <Label
              htmlFor="terms"
              className="text-sm font-normal cursor-pointer leading-relaxed"
            >
              {termsLabel}
            </Label>
          </div>
          {validationErrors.terms && (
            <p className="text-sm text-destructive">{validationErrors.terms}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Creating account..." : submitLabel}
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </p>
      </form>
    );
  }
);

SignupForm.displayName = "SignupForm";

