import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { BookReader } from "@/components/reader/book-reader";

interface ReadPageProps {
  params: Promise<{ id: string }>;
}

export default async function ReadPage({ params }: ReadPageProps) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user?.id) return null;

  const book = await prisma.book.findUnique({
    where: { id },
    include: {
      readingProgress: { where: { childId: session.user.id } },
    },
  });

  if (!book) notFound();

  const progress = book.readingProgress[0];

  return (
    <BookReader
      book={{
        id: book.id,
        title: book.title,
        pages: book.pages,
        content: book.content,
        currentPage: progress?.currentPage ?? 1,
        percentage: progress?.percentage ?? 0,
      }}
    />
  );
}
