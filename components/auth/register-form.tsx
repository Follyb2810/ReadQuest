"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { registerSchema, type RegisterInput } from "@/schemas/auth";
import { registerParent } from "@/actions/auth";
import { AuthLayout, AuthLink } from "@/components/auth/auth-layout";
import { PasswordInput, SubmitButton } from "@/components/forms/password-input";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { acceptTerms: false },
  });

  async function onSubmit(data: RegisterInput) {
    setLoading(true);
    const result = await registerParent(data);
    setLoading(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    toast.success("Account created! Let's set up your children.");
    router.push("/onboarding");
    router.refresh();
  }

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join ReadQuest and start your family's reading adventure"
      illustration={
        <div className="relative text-center text-white">
          <div className="text-8xl">👨‍👩‍👧‍👦</div>
          <h2 className="mt-6 font-heading text-3xl font-bold">Start the Adventure</h2>
          <p className="mt-2 max-w-sm text-lg text-white/80">
            Create profiles for each child and track their reading progress
          </p>
        </div>
      }
      footer={
        <p className="text-kid-text/70">
          Already have an account? <AuthLink href="/login">Login</AuthLink>
        </p>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="name" className="font-semibold">Parent Name</Label>
          <Input
            id="name"
            placeholder="Your name"
            className="h-12 rounded-2xl border-2 text-base"
            {...register("name")}
          />
          {errors.name && <p className="text-sm text-destructive" role="alert">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="font-semibold">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="parent@email.com"
            className="h-12 rounded-2xl border-2 text-base"
            {...register("email")}
          />
          {errors.email && <p className="text-sm text-destructive" role="alert">{errors.email.message}</p>}
        </div>

        <PasswordInput
          id="password"
          label="Password"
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
          placeholder="Confirm your password"
        />

        <label className="flex items-start gap-3 cursor-pointer">
          <Checkbox
            className="mt-0.5"
            onCheckedChange={(c) => setValue("acceptTerms", !!c)}
          />
          <span className="text-sm text-kid-text/70">
            I accept the{" "}
            <AuthLink href="#" className="text-sm">Terms of Service</AuthLink>{" "}
            and{" "}
            <AuthLink href="#" className="text-sm">Privacy Policy</AuthLink>
          </span>
        </label>
        {errors.acceptTerms && (
          <p className="text-sm text-destructive" role="alert">{errors.acceptTerms.message}</p>
        )}

        <SubmitButton loading={loading}>Create Account</SubmitButton>
      </form>
    </AuthLayout>
  );
}
