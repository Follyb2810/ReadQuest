import { ParentDashboard } from "@/components/dashboard/parent-dashboard";
import { getParentDashboardStats } from "@/actions/books";

export const metadata = { title: "Dashboard — ReadQuest Parent" };

export default async function DashboardPage() {
  const stats = await getParentDashboardStats();

  return (
    <ParentDashboard
      stats={stats ?? {
        totalChildren: 0,
        booksRead: 0,
        readingTimeMinutes: 0,
        achievements: 0,
        downloadedBooks: 0,
      }}
    />
  );
}
