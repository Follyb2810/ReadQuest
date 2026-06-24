import { getCategories } from "@/actions/books";

export const metadata = { title: "Categories — ReadQuest Parent" };

export default async function ParentCategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Categories</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <div key={cat.id} className="rounded-2xl bg-white p-4 text-center shadow-kid dark:bg-card">
            <span className="text-3xl">{cat.emoji}</span>
            <p className="mt-2 font-semibold">{cat.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
