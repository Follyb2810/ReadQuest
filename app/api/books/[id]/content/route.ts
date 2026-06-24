import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;

  const book = await prisma.book.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      content: true,
      coverEmoji: true,
      pages: true,
      readingTime: true,
    },
  });

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...book,
    content:
      book.content ??
      `Once upon a time, ${book.title} began an amazing adventure. Page by page, wonderful discoveries awaited every young reader who opened this magical book.`,
  });
}
