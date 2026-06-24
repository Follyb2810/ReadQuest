import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ReaderSettings } from "@/types";

interface AppState {
  currentChildId: string | null;
  setCurrentChildId: (id: string | null) => void;
  readerSettings: ReaderSettings;
  setReaderSettings: (settings: Partial<ReaderSettings>) => void;
  dailyGoalMinutes: number;
  setDailyGoalMinutes: (minutes: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentChildId: null,
      setCurrentChildId: (id) => set({ currentChildId: id }),
      readerSettings: {
        fontSize: 18,
        theme: "light",
        lineHeight: 1.6,
      },
      setReaderSettings: (settings) =>
        set((state) => ({
          readerSettings: { ...state.readerSettings, ...settings },
        })),
      dailyGoalMinutes: 15,
      setDailyGoalMinutes: (minutes) => set({ dailyGoalMinutes: minutes }),
    }),
    { name: "readquest-app" }
  )
);
