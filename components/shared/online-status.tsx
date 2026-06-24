"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Wifi, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { useOnlineStatus } from "@/hooks/use-online-status";

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const [dismissed, setDismissed] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setWasOffline(true);
      setDismissed(false);
    } else if (wasOffline) {
      toast.success("You're back online! Syncing your progress...");
      setWasOffline(false);
    }
  }, [isOnline, wasOffline]);

  if (isOnline || dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed left-4 right-4 top-4 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 shadow-md dark:border-amber-800 dark:bg-amber-950/80 md:left-auto md:right-4"
      )}
    >
      <WifiOff className="size-5 shrink-0 text-amber-600" aria-hidden />
      <p className="flex-1 text-sm font-medium text-amber-900 dark:text-amber-100">
        You&apos;re offline — downloaded books still work!
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="text-xs font-semibold text-amber-700 hover:underline dark:text-amber-300"
      >
        Dismiss
      </button>
    </div>
  );
}

export function OnlineStatusBadge() {
  const isOnline = useOnlineStatus();

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        isOnline
          ? "bg-kid-success/10 text-kid-success"
          : "bg-amber-100 text-amber-700"
      )}
      aria-label={isOnline ? "Online" : "Offline"}
    >
      {isOnline ? <Wifi className="size-3.5" /> : <WifiOff className="size-3.5" />}
      {isOnline ? "Online" : "Offline"}
    </span>
  );
}
