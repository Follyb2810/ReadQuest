import { getCurrentChildProfile } from "@/actions/children";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Rewards — ReadQuest" };

export default async function RewardsPage() {
  const profile = await getCurrentChildProfile();
  if (!profile) return null;

  const rewards = await prisma.reward.findMany({
    where: { childId: profile.id },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Rewards ⭐</h1>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Coins", value: profile.coins, emoji: "🪙", color: "from-amber-100 to-yellow-200" },
          { label: "Stars", value: profile.stars, emoji: "⭐", color: "from-violet-100 to-purple-200" },
          { label: "XP", value: profile.xp, emoji: "✨", color: "from-cyan-100 to-teal-200" },
        ].map((r) => (
          <div key={r.label} className={`rounded-3xl bg-gradient-to-br p-6 text-center shadow-kid ${r.color}`}>
            <div className="text-3xl">{r.emoji}</div>
            <p className="mt-2 font-heading text-3xl font-bold">{r.value}</p>
            <p className="text-sm font-semibold text-kid-text/70">{r.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card">
        <h2 className="font-heading text-lg font-bold">Recent Rewards</h2>
        {rewards.length === 0 ? (
          <p className="mt-4 text-kid-text/60">Keep reading to earn rewards!</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {rewards.map((r) => (
              <li key={r.id} className="flex items-center justify-between rounded-2xl bg-kid-bg px-4 py-3">
                <span className="text-sm">{r.reason}</span>
                <span className="font-bold text-kid-primary">+{r.amount}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
