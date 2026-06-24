import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Download, BookOpen, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookDetailPage({ params }: BookPageProps) {
  const { id } = await params;
  const session = await auth();

  const book = await prisma.book.findUnique({
    where: { id },
    include: {
      author: true,
      bookCategories: { include: { category: true } },
      audioBook: true,
      readingProgress: session?.user?.id
        ? { where: { childId: session.user.id } }
        : false,
      favorites: session?.user?.id
        ? { where: { childId: session.user.id } }
        : false,
    },
  });

  if (!book) notFound();

  const progress = Array.isArray(book.readingProgress) ? book.readingProgress[0] : null;
  const isFavorite = Array.isArray(book.favorites) && book.favorites.length > 0;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid gap-8 md:grid-cols-[280px_1fr]">
        <div className={cn("flex aspect-[3/4] items-center justify-center rounded-3xl bg-gradient-to-br text-8xl shadow-kid", book.coverGradient ?? "from-violet-400 to-purple-600")}>
          {book.coverEmoji ?? "📖"}
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="font-heading text-3xl font-bold text-kid-text md:text-4xl">{book.title}</h1>
            <p className="mt-2 text-lg text-kid-text/70">by {book.author.name}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge className="rounded-full">Ages {book.ageMin}-{book.ageMax}</Badge>
            <Badge variant="secondary" className="rounded-full capitalize">{book.difficulty}</Badge>
            <Badge variant="outline" className="rounded-full">{book.pages} pages</Badge>
            <Badge variant="outline" className="rounded-full">{book.readingTime} min read</Badge>
          </div>

          <p className="leading-relaxed text-kid-text/80">{book.description}</p>

          <div className="flex flex-wrap gap-2">
            {book.bookCategories.map((bc) => (
              <span key={bc.categoryId} className="rounded-full bg-kid-primary/10 px-3 py-1 text-sm font-semibold text-kid-primary">
                {bc.category.emoji} {bc.category.name}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="font-button rounded-2xl bg-kid-primary font-bold">
              <Link href={`/read/${book.id}`}>
                <BookOpen className="size-5" />
                {progress ? "Continue Reading" : "Read Now"}
              </Link>
            </Button>
            {book.audioBook && (
              <Button variant="outline" size="lg" className="rounded-2xl">
                <Headphones className="size-5" /> Audio Version
              </Button>
            )}
            <Button variant="outline" size="icon" className={cn("size-12 rounded-2xl", isFavorite && "text-kid-pink")}>
              <Heart className={cn("size-5", isFavorite && "fill-current")} />
            </Button>
            <Button variant="outline" size="icon" className="size-12 rounded-2xl">
              <Download className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
