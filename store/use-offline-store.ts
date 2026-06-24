import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface OfflineBook {
  bookId: string;
  title: string;
  coverEmoji: string | null;
  status: "pending" | "downloading" | "downloaded" | "syncing";
  fileSize?: number;
  addedAt: string;
}

interface OfflineState {
  queue: OfflineBook[];
  addToQueue: (book: Omit<OfflineBook, "status" | "addedAt">) => void;
  updateStatus: (bookId: string, status: OfflineBook["status"]) => void;
  removeFromQueue: (bookId: string) => void;
  getStorageUsed: () => number;
}

export const useOfflineStore = create<OfflineState>()(
  persist(
    (set, get) => ({
      queue: [],
      addToQueue: (book) =>
        set((state) => ({
          queue: [
            ...state.queue.filter((b) => b.bookId !== book.bookId),
            {
              ...book,
              status: "pending",
              addedAt: new Date().toISOString(),
            },
          ],
        })),
      updateStatus: (bookId, status) =>
        set((state) => ({
          queue: state.queue.map((b) =>
            b.bookId === bookId ? { ...b, status } : b
          ),
        })),
      removeFromQueue: (bookId) =>
        set((state) => ({
          queue: state.queue.filter((b) => b.bookId !== bookId),
        })),
      getStorageUsed: () =>
        get().queue
          .filter((b) => b.status === "downloaded")
          .reduce((sum, b) => sum + (b.fileSize ?? 0), 0),
    }),
    { name: "readquest-offline" }
  )
);
