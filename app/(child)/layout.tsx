import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ChildSidebar } from "@/components/dashboard/child-sidebar";
import { getCurrentChildProfile } from "@/actions/children";

export default async function ChildLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user || session.user.role !== "child") {
    redirect("/child-login");
  }

  const profile = await getCurrentChildProfile();

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-violet-50 via-kid-bg to-amber-50 dark:from-violet-950/20 dark:via-kid-bg dark:to-amber-950/10">
      <ChildSidebar
        childName={profile?.name ?? session.user.name ?? "Reader"}
        avatarId={profile?.avatar ?? session.user.avatar ?? "lion"}
      />
      <main className="flex-1 overflow-auto p-4 pt-20 lg:p-8 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
