import { auth } from "@/lib/auth";
import { getCurrentChildProfile } from "@/actions/children";
import { getBooksWithProgress } from "@/actions/books";
import { ChildHome } from "@/components/dashboard/child-home";

export const metadata = { title: "Home — ReadQuest" };

export default async function ChildHomePage() {
  const session = await auth();
  const profile = await getCurrentChildProfile();
  const books = session?.user?.id
    ? await getBooksWithProgress(session.user.id)
    : [];

  const continueReading = books
    .filter((b) => b.percentage > 0 && b.percentage < 100)
    .sort((a, b) => b.percentage - a.percentage)[0];

  const recentBooks = books.slice(0, 4);
  const recommended = books.slice(0, 6);

  return (
    <ChildHome
      childName={profile?.name ?? "Reader"}
      streak={profile?.streak?.currentStreak ?? 0}
      level={profile?.level ?? 1}
      stars={profile?.stars ?? 0}
      continueReading={continueReading ?? null}
      recentBooks={recentBooks}
      recommended={recommended}
    />
  );
}
