import { getParentChildren } from "@/actions/children";
import { getAvatar } from "@/lib/constants/avatars";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, Pause, Trash2 } from "lucide-react";

export const metadata = { title: "Children — ReadQuest Parent" };

export default async function ChildrenPage() {
  const children = await getParentChildren();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-kid-text">Children</h1>
          <p className="mt-1 text-kid-text/70">Manage your children&apos;s profiles</p>
        </div>
        <Button asChild className="font-button rounded-2xl bg-kid-primary font-bold">
          <Link href="/onboarding"><Plus className="size-4" /> Add Child</Link>
        </Button>
      </div>

      {children.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center shadow-kid dark:bg-card">
          <div className="text-6xl">👶</div>
          <p className="mt-4 text-kid-text/70">No children added yet.</p>
          <Button asChild className="mt-4 font-button rounded-2xl bg-kid-primary font-bold">
            <Link href="/onboarding">Create First Profile</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {children.map((child) => {
            const avatar = getAvatar(child.avatar);
            return (
              <div key={child.id} className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card">
                <div className="flex items-center gap-4">
                  <div className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-kid-primary/20 to-kid-pink/20 text-3xl">
                    {avatar?.emoji}
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-bold">{child.name}</h2>
                    <p className="text-sm text-kid-text/60">Age {child.age} · Level {child.level}</p>
                    {child.isPaused && (
                      <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">Paused</span>
                    )}
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                  <div className="rounded-xl bg-kid-bg p-2">
                    <p className="font-bold text-kid-primary">{child._count.readingProgress}</p>
                    <p className="text-kid-text/60">Books</p>
                  </div>
                  <div className="rounded-xl bg-kid-bg p-2">
                    <p className="font-bold text-kid-accent">{child.streak?.currentStreak ?? 0}</p>
                    <p className="text-kid-text/60">Streak</p>
                  </div>
                  <div className="rounded-xl bg-kid-bg p-2">
                    <p className="font-bold text-kid-secondary">{child._count.achievements}</p>
                    <p className="text-kid-text/60">Badges</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
