import { getBooks } from "@/actions/books";

export const metadata = { title: "Books — ReadQuest Parent" };

export default async function ParentBooksPage() {
  const books = await getBooks();
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Books</h1>
      <p className="text-kid-text/70">Assign and manage books for your children.</p>
    </div>
  );
}
