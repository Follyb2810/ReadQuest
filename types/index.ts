export type { UserRole } from "./next-auth";

export interface DashboardStats {
  totalChildren: number;
  booksRead: number;
  readingTimeMinutes: number;
  achievements: number;
  downloadedBooks: number;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  readingLevel: string;
  level: number;
  xp: number;
  coins: number;
  stars: number;
}

export interface BookWithProgress {
  id: string;
  title: string;
  authorName: string;
  coverEmoji: string | null;
  coverGradient: string | null;
  readingTime: number;
  difficulty: string;
  ageMin: number;
  ageMax: number;
  percentage?: number;
  currentPage?: number;
  isFavorite?: boolean;
  isDownloaded?: boolean;
}

export interface ReaderSettings {
  fontSize: number;
  theme: "light" | "dark" | "sepia";
  lineHeight: number;
}
