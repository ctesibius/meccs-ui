import * as React from "react";
import { Mail, User, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

export interface ContactFormProps extends React.HTMLAttributes<HTMLFormElement> {
  onSubmit?: (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => void;
  isLoading?: boolean;
  error?: string;
  success?: string;
  nameLabel?: string;
  emailLabel?: string;
  subjectLabel?: string;
  messageLabel?: string;
  submitLabel?: string;
  className?: string;
}

export const ContactForm = React.forwardRef<HTMLFormElement, ContactFormProps>(
  (
    {
      onSubmit,
      isLoading = false,
      error,
      success,
      nameLabel = "Name",
      emailLabel = "Email",
      subjectLabel = "Subject",
      messageLabel = "Message",
      submitLabel = "Send Message",
      className,
      ...props
    },
    ref
  ) => {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [subject, setSubject] = React.useState("");
    const [message, setMessage] = React.useState("");
    const [validationErrors, setValidationErrors] = React.useState<{
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    }>({});

    const validate = () => {
      const errors: {
        name?: string;
        email?: string;
        subject?: string;
        message?: string;
      } = {};

      if (!name.trim()) {
        errors.name = "Name is required";
      }

      if (!email) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Please enter a valid email";
      }

      if (!subject.trim()) {
        errors.subject = "Subject is required";
      }

      if (!message.trim()) {
        errors.message = "Message is required";
      } else if (message.trim().length < 10) {
        errors.message = "Message must be at least 10 characters";
      }

      setValidationErrors(errors);
      return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!validate()) {
        return;
      }

      onSubmit?.({ name, email, subject, message });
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

        {success && (
          <Alert>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">{nameLabel}</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="name"
                type="text"
                placeholder="Your name"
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
                placeholder="your.email@example.com"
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
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">{subjectLabel}</Label>
          <Input
            id="subject"
            type="text"
            placeholder="What is this regarding?"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (validationErrors.subject) {
                setValidationErrors((prev) => ({ ...prev, subject: undefined }));
              }
            }}
            className={cn(validationErrors.subject && "border-destructive")}
            disabled={isLoading}
            required
          />
          {validationErrors.subject && (
            <p className="text-sm text-destructive">{validationErrors.subject}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">{messageLabel}</Label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Textarea
              id="message"
              placeholder="Your message..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (validationErrors.message) {
                  setValidationErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              className={cn("pl-10 min-h-32", validationErrors.message && "border-destructive")}
              disabled={isLoading}
              required
            />
          </div>
          {validationErrors.message && (
            <p className="text-sm text-destructive">{validationErrors.message}</p>
          )}
          <p className="text-xs text-muted-foreground">
            {message.length} / 500 characters
          </p>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <span className="mr-2">Sending...</span>
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              {submitLabel}
            </>
          )}
        </Button>
      </form>
    );
  }
);

ContactForm.displayName = "ContactForm";

