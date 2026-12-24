"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { toast } from "@/components/ui/toast";
import { useForgotPassword, useResetPassword } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import { forgotPasswordSchema, resetPasswordSchema } from "@/validation";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeClosed,
  KeyRound,
  Loader2,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [step, setStep] = useState<"request" | "reset">("request");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { mutate: requestOtp, isPending: requesting } = useForgotPassword();
  const { mutate: submitReset, isPending: resetting } = useResetPassword();

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || "Enter a valid email");
      return;
    }

    requestOtp(
      { email: parsed.data.email },
      {
        onSuccess: (res) => {
          setEmail(parsed.data.email);
          setStep("reset");
          toast.add({
            title: "OTP Sent",
            description:
              res?.message ||
              "Please check your email inbox or spam folder for the 6-digit OTP.",
            type: "success",
          });
        },
        onError: (err) => {
          toast.add({
            title: "Request Failed",
            description: getApiErrorMessage(err, "Could not send reset OTP."),
            type: "error",
          });
        },
      },
    );
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const parsed = resetPasswordSchema.safeParse({
      email,
      otp,
      newPassword,
      confirmPassword,
    });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || "Check your input fields");
      return;
    }

    submitReset(
      {
        email: parsed.data.email,
        otp: parsed.data.otp,
        newPassword: parsed.data.newPassword,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Password Reset Successful",
            description: "You can now sign in with your new password.",
            type: "success",
          });
          router.push("/login");
        },
        onError: (err) => {
          toast.add({
            title: "Reset Failed",
            description: getApiErrorMessage(
              err,
              "Invalid OTP or failed to reset password.",
            ),
            type: "error",
          });
        },
      },
    );
  };

  return (
    <Card className="w-full border-border/80 shadow-md">
      <CardHeader className="text-center pb-4 space-y-2">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {step === "request" ? (
            <Mail className="size-6" />
          ) : (
            <KeyRound className="size-6" />
          )}
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">
          {step === "request" ? "Forgot Password?" : "Reset Your Password"}
        </CardTitle>
        <CardDescription>
          {step === "request"
            ? "Enter your verified account email to receive a 6-digit password reset OTP."
            : `Enter the 6-digit OTP sent to ${email} and choose a new password.`}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {step === "request" ? (
          <form onSubmit={handleRequestSubmit} className="space-y-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="reset-email">Email Address</FieldLabel>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10"
                />
                {errorMsg && <FieldError errors={[{ message: errorMsg }]} />}
              </Field>
              <Button
                type="submit"
                disabled={requesting}
                className="w-full h-10"
              >
                {requesting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    Send Reset OTP
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </FieldGroup>
          </form>
        ) : (
          <form onSubmit={handleResetSubmit} className="space-y-4">
            <FieldGroup className="gap-4">
              <div className="flex flex-col items-center gap-2">
                <FieldLabel>6-Digit OTP</FieldLabel>
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                  pattern={REGEXP_ONLY_DIGITS}
                  autoFocus
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Field>
                <FieldLabel htmlFor="new-password">New Password</FieldLabel>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 8 chars, A-z, 0-9, symbol"
                    className="h-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeClosed className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </Field>

              <Field>
                <FieldLabel htmlFor="confirm-new-password">
                  Confirm New Password
                </FieldLabel>
                <Input
                  id="confirm-new-password"
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your new password"
                  className="h-10"
                />
                {errorMsg && <FieldError errors={[{ message: errorMsg }]} />}
              </Field>

              <Button type="submit" disabled={resetting} className="w-full h-10">
                {resetting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Resetting Password...
                  </>
                ) : (
                  <>
                    Reset Password
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setStep("request");
                  setErrorMsg(null);
                  setOtp("");
                }}
                className="w-full"
              >
                Use a Different Email / Request New OTP
              </Button>
            </FieldGroup>
          </form>
        )}
      </CardContent>

      <CardFooter className="justify-center pt-2 pb-6">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back to Sign In
        </Link>
      </CardFooter>
    </Card>
  );
}
