import { getBooks, getCategories } from "@/actions/books";

export const metadata = { title: "Library — ReadQuest Parent" };

export default async function ParentLibraryPage() {
  const [books, categories] = await Promise.all([getBooks(), getCategories()]);

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Library Management</h1>
      <p className="text-kid-text/70">{books.length} books available · {categories.length} categories</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <div key={book.id} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-kid dark:bg-card">
            <span className="text-3xl">{book.coverEmoji}</span>
            <div>
              <p className="font-semibold">{book.title}</p>
              <p className="text-sm text-kid-text/60">{book.author.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
