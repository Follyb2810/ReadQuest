"use client";

import { useEffect } from "react";
import { useOfflineStore } from "@/store/use-offline-store";
import { cacheBookOffline } from "@/services/offline";
import { markDownloaded } from "@/actions/books";

export function OfflineSyncProvider({ children }: { children: React.ReactNode }) {
  const queue = useOfflineStore((s) => s.queue);
  const updateStatus = useOfflineStore((s) => s.updateStatus);

  useEffect(() => {
    async function syncPendingDownloads() {
      if (!navigator.onLine) return;

      const pending = queue.filter(
        (b) => b.status === "pending" || b.status === "syncing"
      );

      for (const book of pending) {
        updateStatus(book.bookId, "syncing");

        try {
          const res = await fetch(`/api/books/${book.bookId}/content`);
          if (res.ok) {
            const data = await res.json();
            await cacheBookOffline({
              bookId: book.bookId,
              title: book.title,
              content: data.content ?? "",
              coverEmoji: book.coverEmoji,
            });
            await markDownloaded(book.bookId);
            updateStatus(book.bookId, "downloaded");
          } else {
            updateStatus(book.bookId, "pending");
          }
        } catch {
          updateStatus(book.bookId, "pending");
        }
      }
    }

    window.addEventListener("online", syncPendingDownloads);
    syncPendingDownloads();

    return () => window.removeEventListener("online", syncPendingDownloads);
  }, [queue, updateStatus]);

  return <>{children}</>;
}
