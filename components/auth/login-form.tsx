"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { toast } from "sonner";
import { loginSchema, type LoginInput } from "@/schemas/auth";
import { loginParent } from "@/actions/auth";
import { AuthLayout, AuthLink } from "@/components/auth/auth-layout";
import { PasswordInput, SubmitButton } from "@/components/forms/password-input";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { DemoCredentials } from "@/components/auth/demo-credentials";

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  });

  const rememberMe = watch("rememberMe");

  async function onSubmit(data: LoginInput) {
    setLoading(true);
    const result = await loginParent(data);
    setLoading(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    toast.success("Welcome back!");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <AuthLayout
      title="Parent Login"
      subtitle="Sign in to manage your children's reading journey"
      footer={
        <p className="text-kid-text/70">
          Don&apos;t have an account? <AuthLink href="/register">Create one</AuthLink>
        </p>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="email" className="font-semibold">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="parent@email.com"
            className="h-12 rounded-2xl border-2 text-base"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-destructive" role="alert">{errors.email.message}</p>
          )}
        </div>

        <PasswordInput
          id="password"
          value={watch("password") ?? ""}
          onChange={(v) => setValue("password", v)}
          error={errors.password?.message}
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={rememberMe}
              onCheckedChange={(c) => setValue("rememberMe", !!c)}
            />
            <span className="text-sm text-kid-text/70">Remember me</span>
          </label>
          <Link href="/forgot-password" className="text-sm font-semibold text-kid-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        <SubmitButton loading={loading}>Sign In</SubmitButton>

        <p className="text-center text-sm text-kid-text/60">
          Child reader?{" "}
          <AuthLink href="/child-login">Login as child</AuthLink>
        </p>
      </form>

      <DemoCredentials
        items={[
          { label: "Email", value: "parent@readquest.com" },
          { label: "Password", value: "Password1" },
        ]}
      />
    </AuthLayout>
  );
}
