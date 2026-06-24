"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { CHILD_AVATARS } from "@/lib/constants/avatars";
import { loginChild } from "@/actions/auth";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { BookOpen, Delete } from "lucide-react";
import { DemoCredentials } from "@/components/auth/demo-credentials";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Step = "avatar" | "name" | "pin";

export function ChildLoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("avatar");
  const [avatar, setAvatar] = useState("");
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedAvatar = CHILD_AVATARS.find((a) => a.id === avatar);

  function handlePinDigit(digit: string) {
    if (pin.length < 4) setPin((p) => p + digit);
  }

  function handlePinDelete() {
    setPin((p) => p.slice(0, -1));
  }

  async function handleLogin() {
    if (pin.length !== 4 || !name || !avatar) return;
    setLoading(true);
    const result = await loginChild({ name: name.trim(), avatar, pin });
    setLoading(false);

    if (!result.success) {
      toast.error(result.error);
      setPin("");
      return;
    }

    toast.success(`Welcome back, ${name}!`);
    router.push("/home");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-violet-100 via-kid-bg to-amber-50 px-4 py-12 dark:from-violet-950/30">
      <Link href="/" className="mb-8 flex items-center gap-2">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-kid-primary text-white shadow-md">
          <BookOpen className="size-6" />
        </div>
        <span className="font-heading text-2xl font-bold text-kid-primary">ReadQuest</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg rounded-[2rem] bg-white p-6 shadow-kid dark:bg-card md:p-10"
      >
        <AnimatePresence mode="wait">
          {step === "avatar" && (
            <motion.div
              key="avatar"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h1 className="text-center font-heading text-2xl font-bold text-kid-text md:text-3xl">
                Who are you? 🌟
              </h1>
              <p className="mt-2 text-center text-kid-text/70">Tap your avatar!</p>

              <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {CHILD_AVATARS.map((a) => (
                  <motion.button
                    key={a.id}
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setAvatar(a.id); setStep("name"); }}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-3xl bg-gradient-to-br p-4 shadow-md transition-shadow hover:shadow-kid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-primary",
                      a.color
                    )}
                    aria-label={`Select ${a.label} avatar`}
                  >
                    <span className="text-4xl">{a.emoji}</span>
                    <span className="font-heading text-xs font-bold text-kid-text">{a.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === "name" && (
            <motion.div
              key="name"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center">
                <span className="text-6xl">{selectedAvatar?.emoji}</span>
                <h1 className="mt-4 font-heading text-2xl font-bold text-kid-text">
                  What&apos;s your name?
                </h1>
              </div>

              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name"
                className="mt-6 h-14 rounded-2xl border-2 text-center text-xl font-bold"
                autoFocus
                aria-label="Your name"
              />

              <div className="mt-6 flex gap-3">
                <Button variant="outline" className="h-12 flex-1 rounded-2xl" onClick={() => setStep("avatar")}>
                  Back
                </Button>
                <Button
                  className="font-button h-12 flex-1 rounded-2xl bg-kid-primary font-bold"
                  disabled={name.length < 1}
                  onClick={() => setStep("pin")}
                >
                  Next
                </Button>
              </div>
            </motion.div>
          )}

          {step === "pin" && (
            <motion.div
              key="pin"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center">
                <span className="text-5xl">{selectedAvatar?.emoji}</span>
                <h1 className="mt-3 font-heading text-2xl font-bold text-kid-text">
                  Hi {name}! Enter your PIN
                </h1>
              </div>

              <div className="mt-6 flex justify-center gap-3" aria-label="PIN entry">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex size-14 items-center justify-center rounded-2xl border-2 text-2xl font-bold transition-colors",
                      pin.length > i
                        ? "border-kid-primary bg-kid-primary/10 text-kid-primary"
                        : "border-border bg-muted"
                    )}
                  >
                    {pin.length > i ? "●" : ""}
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {["1","2","3","4","5","6","7","8","9","","0","del"].map((key) => {
                  if (key === "") return <div key="empty" />;
                  if (key === "del") {
                    return (
                      <Button
                        key="del"
                        variant="outline"
                        className="h-14 rounded-2xl text-lg"
                        onClick={handlePinDelete}
                        aria-label="Delete"
                      >
                        <Delete className="size-5" />
                      </Button>
                    );
                  }
                  return (
                    <Button
                      key={key}
                      variant="outline"
                      className="h-14 rounded-2xl text-xl font-bold"
                      onClick={() => handlePinDigit(key)}
                    >
                      {key}
                    </Button>
                  );
                })}
              </div>

              <div className="mt-6 flex gap-3">
                <Button variant="outline" className="h-12 flex-1 rounded-2xl" onClick={() => { setStep("name"); setPin(""); }}>
                  Back
                </Button>
                <Button
                  className="font-button h-12 flex-1 rounded-2xl bg-kid-primary font-bold"
                  disabled={pin.length !== 4 || loading}
                  onClick={handleLogin}
                >
                  {loading ? "..." : "Let's Read!"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <p className="mt-6 text-sm text-kid-text/60">
        Parent? <Link href="/login" className="font-semibold text-kid-primary hover:underline">Sign in here</Link>
      </p>

      <DemoCredentials
        title="Demo child login"
        items={[
          { label: "Name", value: "Emma" },
          { label: "Avatar", value: "🦄 Unicorn" },
          { label: "PIN", value: "1234" },
        ]}
      />
    </div>
  );
}
