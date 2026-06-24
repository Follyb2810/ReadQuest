import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Achievements — ReadQuest" };

export default async function AchievementsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [allAchievements, unlocked] = await Promise.all([
    prisma.achievement.findMany({ orderBy: { xpReward: "asc" } }),
    prisma.childAchievement.findMany({
      where: { childId: session.user.id },
      include: { achievement: true },
    }),
  ]);

  const unlockedIds = new Set(unlocked.map((u) => u.achievementId));

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Achievements 🏆</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {allAchievements.map((a) => {
          const isUnlocked = unlockedIds.has(a.id);
          return (
            <div
              key={a.id}
              className={`rounded-3xl p-6 shadow-kid transition-all ${
                isUnlocked
                  ? "bg-gradient-to-br from-kid-secondary/20 to-kid-pink/20"
                  : "bg-white opacity-60 grayscale dark:bg-card"
              }`}
            >
              <div className="text-4xl">{a.icon}</div>
              <h3 className="mt-2 font-heading text-lg font-bold">{a.name}</h3>
              <p className="text-sm text-kid-text/70">{a.description}</p>
              {isUnlocked && (
                <p className="mt-2 text-xs font-bold text-kid-success">✓ Unlocked!</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
