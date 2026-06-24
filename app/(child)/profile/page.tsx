import { getCurrentChildProfile } from "@/actions/children";
import { getAvatar } from "@/lib/constants/avatars";

export const metadata = { title: "My Profile — ReadQuest" };

export default async function ProfilePage() {
  const profile = await getCurrentChildProfile();
  if (!profile) return null;

  const avatar = getAvatar(profile.avatar);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-kid-primary/20 to-kid-pink/20 p-8 text-center shadow-kid">
        <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-white text-5xl shadow-md">
          {avatar?.emoji}
        </div>
        <h1 className="mt-4 font-heading text-3xl font-bold">{profile.name}</h1>
        <p className="text-kid-text/70">Age {profile.age} · Level {profile.level}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Books Read", value: profile._count.readingProgress, emoji: "📚" },
          { label: "Favorites", value: profile._count.favorites, emoji: "❤️" },
          { label: "Achievements", value: profile._count.achievements, emoji: "🏆" },
          { label: "Downloads", value: profile._count.downloadedBooks, emoji: "📥" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-3xl bg-white p-4 text-center shadow-kid dark:bg-card">
            <div className="text-2xl">{stat.emoji}</div>
            <p className="mt-1 font-heading text-2xl font-bold text-kid-primary">{stat.value}</p>
            <p className="text-xs text-kid-text/60">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card">
        <h2 className="font-heading text-lg font-bold">Reading Stats</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-kid-bg p-3 text-center">
            <p className="font-bold text-kid-secondary">{profile.streak?.currentStreak ?? 0}</p>
            <p className="text-xs text-kid-text/60">Day Streak</p>
          </div>
          <div className="rounded-2xl bg-kid-bg p-3 text-center">
            <p className="font-bold text-kid-accent">{profile.xp}</p>
            <p className="text-xs text-kid-text/60">XP</p>
          </div>
          <div className="rounded-2xl bg-kid-bg p-3 text-center">
            <p className="font-bold text-kid-pink">{profile.coins}</p>
            <p className="text-xs text-kid-text/60">Coins</p>
          </div>
        </div>
      </div>
    </div>
  );
}
