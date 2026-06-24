import { create } from "zustand";

interface ReaderState {
  bookId: string | null;
  currentPage: number;
  totalPages: number;
  isFullscreen: boolean;
  sessionStartTime: number | null;
  setBook: (bookId: string, totalPages: number) => void;
  setPage: (page: number) => void;
  setFullscreen: (value: boolean) => void;
  startSession: () => void;
  endSession: () => number;
  reset: () => void;
}

export const useReaderStore = create<ReaderState>((set, get) => ({
  bookId: null,
  currentPage: 1,
  totalPages: 1,
  isFullscreen: false,
  sessionStartTime: null,
  setBook: (bookId, totalPages) =>
    set({ bookId, totalPages, currentPage: 1 }),
  setPage: (page) => set({ currentPage: page }),
  setFullscreen: (value) => set({ isFullscreen: value }),
  startSession: () => set({ sessionStartTime: Date.now() }),
  endSession: () => {
    const start = get().sessionStartTime;
    set({ sessionStartTime: null });
    return start ? Math.floor((Date.now() - start) / 1000) : 0;
  },
  reset: () =>
    set({
      bookId: null,
      currentPage: 1,
      totalPages: 1,
      isFullscreen: false,
      sessionStartTime: null,
    }),
}));
