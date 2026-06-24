"use client";

import { OnlineStatusBadge } from "@/components/shared/online-status";
import { useOfflineStore } from "@/store/use-offline-store";

export function DownloadsHeader() {
  const storageUsed = useOfflineStore((s) => s.getStorageUsed());
  const downloadedCount = useOfflineStore((s) =>
    s.queue.filter((b) => b.status === "downloaded").length
  );

  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-heading text-3xl font-bold text-kid-text">
          Offline Books 📥
        </h1>
        <p className="mt-1 text-sm text-kid-text/60">
          {downloadedCount} book{downloadedCount !== 1 ? "s" : ""} saved on this device
        </p>
      </div>
      <OnlineStatusBadge />
    </div>
  );
}
