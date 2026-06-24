import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ParentSidebar } from "@/components/dashboard/parent-sidebar";

export default async function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-kid-bg">
      <ParentSidebar />
      <main className="flex-1 overflow-auto p-6 pt-20 lg:p-8 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
