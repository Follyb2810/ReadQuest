import { auth } from "@/lib/auth";
import { getBooksWithProgress, getCategories } from "@/actions/books";
import { LibraryGrid } from "@/components/library/library-grid";

export const metadata = { title: "My Library — ReadQuest" };

export default async function LibraryPage() {
  const session = await auth();
  const [books, categories] = await Promise.all([
    session?.user?.id ? getBooksWithProgress(session.user.id) : [],
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-kid-text">My Library 📚</h1>
        <p className="mt-1 text-kid-text/70">{books.length} books waiting for you!</p>
      </div>
      <LibraryGrid books={books} categories={categories} />
    </div>
  );
}
