"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { childProfileSchema, type ChildProfileInput } from "@/schemas/auth";
import { createChild } from "@/actions/children";
import { CHILD_AVATARS, READING_LEVELS } from "@/lib/constants/avatars";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface OnboardingWizardProps {
  categories: { slug: string; name: string; emoji: string | null }[];
}

export function OnboardingWizard({ categories }: OnboardingWizardProps) {
  const router = useRouter();
  const [children, setChildren] = useState<{ name: string; avatar: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<ChildProfileInput>({
    resolver: zodResolver(childProfileSchema) as Resolver<ChildProfileInput>,
    defaultValues: { readingLevel: "beginner" },
  });

  const selectedAvatar = watch("avatar");

  async function onAddChild(data: ChildProfileInput) {
    setLoading(true);
    const result = await createChild(data);
    setLoading(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    setChildren((prev) => [...prev, { name: data.name, avatar: data.avatar }]);
    toast.success(`${data.name}'s profile created!`);
    reset({ readingLevel: "beginner" });
  }

  function finishOnboarding() {
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-6xl">🎉</motion.div>
        <h1 className="mt-4 font-heading text-3xl font-bold text-kid-text">Create Child Profiles</h1>
        <p className="mt-2 text-kid-text/70">Set up profiles so your kids can start reading!</p>
      </div>

      {children.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3">
          {children.map((child) => {
            const avatar = CHILD_AVATARS.find((a) => a.id === child.avatar);
            return (
              <div key={child.name} className="flex items-center gap-2 rounded-2xl bg-kid-primary/10 px-4 py-2">
                <span className="text-2xl">{avatar?.emoji}</span>
                <span className="font-semibold">{child.name}</span>
              </div>
            );
          })}
        </div>
      )}

      <form onSubmit={handleSubmit(onAddChild)} className="space-y-6 rounded-3xl bg-white p-6 shadow-kid dark:bg-card md:p-8">
        <div className="space-y-2">
          <Label className="font-semibold">Child&apos;s Name</Label>
          <Input {...register("name")} placeholder="Emma" className="h-12 rounded-2xl border-2" />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label className="font-semibold">Age</Label>
            <Input type="number" min={3} max={12} {...register("age")} className="h-12 rounded-2xl border-2" />
            {errors.age && <p className="text-sm text-destructive">{errors.age.message}</p>}
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Gender (optional)</Label>
            <Select onValueChange={(v) => setValue("gender", v)}>
              <SelectTrigger className="h-12 rounded-2xl border-2">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="girl">Girl</SelectItem>
                <SelectItem value="boy">Boy</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="font-semibold">Pick an Avatar</Label>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {CHILD_AVATARS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setValue("avatar", a.id)}
                className={cn(
                  "rounded-2xl bg-gradient-to-br p-3 text-2xl transition-all",
                  a.color,
                  selectedAvatar === a.id && "ring-2 ring-kid-primary ring-offset-2"
                )}
                aria-label={a.label}
              >
                {a.emoji}
              </button>
            ))}
          </div>
          {errors.avatar && <p className="text-sm text-destructive">{errors.avatar.message}</p>}
        </div>

        <div className="space-y-2">
          <Label className="font-semibold">4-Digit PIN</Label>
          <Input
            type="password"
            maxLength={4}
            inputMode="numeric"
            placeholder="••••"
            {...register("pin")}
            className="h-12 rounded-2xl border-2 text-center text-xl tracking-widest"
          />
          {errors.pin && <p className="text-sm text-destructive">{errors.pin.message}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label className="font-semibold">Reading Level</Label>
            <Select defaultValue="beginner" onValueChange={(v) => setValue("readingLevel", v)}>
              <SelectTrigger className="h-12 rounded-2xl border-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {READING_LEVELS.map((l) => (
                  <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Favorite Category</Label>
            <Select onValueChange={(v) => setValue("favoriteCategory", v)}>
              <SelectTrigger className="h-12 rounded-2xl border-2">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.slug} value={c.slug}>
                    {c.emoji} {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button type="submit" disabled={loading} className="font-button h-12 w-full rounded-2xl bg-kid-primary font-bold">
          <Plus className="size-5" />
          {loading ? "Creating..." : "Add Child"}
        </Button>
      </form>

      {children.length > 0 && (
        <Button onClick={finishOnboarding} className="font-button h-14 w-full rounded-2xl bg-kid-accent text-lg font-bold">
          Continue to Dashboard →
        </Button>
      )}
    </div>
  );
}
