export const metadata = { title: "Reports — ReadQuest Parent" };

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Reading Reports</h1>
      <p className="text-kid-text/70">Track reading time, progress, and goals for each child.</p>
      <div className="rounded-3xl bg-white p-8 text-center shadow-kid dark:bg-card">
        <div className="text-5xl">📊</div>
        <p className="mt-4 text-kid-text/60">Detailed analytics will appear as your children read more books.</p>
      </div>
    </div>
  );
}
