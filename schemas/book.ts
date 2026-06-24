import { z } from "zod";

export const progressSchema = z.object({
  bookId: z.string(),
  currentPage: z.number().int().min(1),
  percentage: z.number().min(0).max(100),
  readingTime: z.number().int().min(0).optional(),
});

export const bookmarkSchema = z.object({
  bookId: z.string(),
  page: z.number().int().min(1),
  note: z.string().optional(),
});

export const favoriteSchema = z.object({
  bookId: z.string(),
});

export const downloadSchema = z.object({
  bookId: z.string(),
});

export type ProgressInput = z.infer<typeof progressSchema>;
export type BookmarkInput = z.infer<typeof bookmarkSchema>;
