"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { resetPasswordSchema, type ResetPasswordInput } from "@/schemas/auth";
import { resetPassword } from "@/actions/auth";
import { AuthLayout, AuthLink } from "@/components/auth/auth-layout";
import { PasswordInput, SubmitButton } from "@/components/forms/password-input";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [loading, setLoading] = useState(false);

  const { setValue, watch, handleSubmit, formState: { errors } } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
  });

  if (!token) {
    return (
      <AuthLayout title="Invalid Link" subtitle="This reset link is invalid or has expired.">
        <AuthLink href="/forgot-password">Request a new link</AuthLink>
      </AuthLayout>
    );
  }

  async function onSubmit(data: ResetPasswordInput) {
    setLoading(true);
    const result = await resetPassword(token, data.password, data.confirmPassword);
    setLoading(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    toast.success("Password updated! You can now sign in.");
    router.push("/login");
  }

  return (
    <AuthLayout title="Reset Password" subtitle="Choose a new password for your account">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <PasswordInput
          id="password"
          label="New Password"
          value={watch("password") ?? ""}
          onChange={(v) => setValue("password", v)}
          error={errors.password?.message}
        />
        <PasswordInput
          id="confirmPassword"
          label="Confirm Password"
          value={watch("confirmPassword") ?? ""}
          onChange={(v) => setValue("confirmPassword", v)}
          error={errors.confirmPassword?.message}
        />
        <SubmitButton loading={loading}>Reset Password</SubmitButton>
      </form>
    </AuthLayout>
  );
}
