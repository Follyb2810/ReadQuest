"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/schemas/auth";
import { forgotPassword } from "@/actions/auth";
import { AuthLayout, AuthLink } from "@/components/auth/auth-layout";
import { SubmitButton } from "@/components/forms/password-input";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(data: ForgotPasswordInput) {
    setLoading(true);
    const result = await forgotPassword(data);
    setLoading(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    setSent(true);
    toast.success(result.data?.message);
  }

  if (sent) {
    return (
      <AuthLayout
        title="Check Your Email"
        subtitle="We've sent password reset instructions if an account exists."
        footer={<AuthLink href="/login">Back to login</AuthLink>}
      >
        <div className="rounded-3xl bg-kid-primary/10 p-8 text-center">
          <div className="text-5xl">📧</div>
          <p className="mt-4 text-kid-text/70">
            Didn&apos;t receive it? Check your spam folder or try again.
          </p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your email and we'll send reset instructions"
      footer={<AuthLink href="/login">Back to login</AuthLink>}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="email" className="font-semibold">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="parent@email.com"
            className="h-12 rounded-2xl border-2 text-base"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-destructive" role="alert">{errors.email.message}</p>
          )}
        </div>
        <SubmitButton loading={loading}>Send Reset Link</SubmitButton>
      </form>
    </AuthLayout>
  );
}
