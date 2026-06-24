import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { DownloadsHeader } from "@/components/shared/downloads-header";

export const metadata = { title: "Offline Books — ReadQuest" };

export default async function DownloadsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const downloads = await prisma.downloadedBook.findMany({
    where: { childId: session.user.id },
    include: { book: { include: { author: true } } },
    orderBy: { downloadedAt: "desc" },
  });

  const statusColors: Record<string, string> = {
    downloaded: "bg-kid-success/10 text-kid-success",
    pending: "bg-kid-secondary/10 text-kid-secondary",
    syncing: "bg-kid-primary/10 text-kid-primary",
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <DownloadsHeader />

      {downloads.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center shadow-kid dark:bg-card">
          <div className="text-5xl">📱</div>
          <p className="mt-4 text-kid-text/60">Download books from your library to read without internet!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {downloads.map((d) => (
            <div key={d.id} className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-kid dark:bg-card">
              <span className="text-4xl">{d.book.coverEmoji ?? "📖"}</span>
              <div className="flex-1">
                <h3 className="font-heading font-bold">{d.book.title}</h3>
                <p className="text-sm text-kid-text/60">{d.book.author.name}</p>
              </div>
              <span className={cn("rounded-full px-3 py-1 text-xs font-bold capitalize", statusColors[d.status])}>
                {d.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
