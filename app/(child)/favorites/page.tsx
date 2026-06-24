import { auth } from "@/lib/auth";
import { getBooksWithProgress } from "@/actions/books";
import { LibraryGrid } from "@/components/library/library-grid";

export const metadata = { title: "Favorites — ReadQuest" };

export default async function FavoritesPage() {
  const session = await auth();
  const books = session?.user?.id ? await getBooksWithProgress(session.user.id) : [];
  const favorites = books.filter((b) => b.isFavorite);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Favorites ❤️</h1>
      {favorites.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center shadow-kid dark:bg-card">
          <div className="text-5xl">💝</div>
          <p className="mt-4 text-kid-text/60">Tap the heart on any book to save it here!</p>
        </div>
      ) : (
        <LibraryGrid books={favorites} categories={[]} />
      )}
    </div>
  );
}
