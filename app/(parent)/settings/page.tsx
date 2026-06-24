export const metadata = { title: "Settings — ReadQuest Parent" };

export default function ParentSettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold text-kid-text">Settings</h1>
      <div className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card">
        <h2 className="font-heading text-lg font-bold">Account</h2>
        <p className="mt-2 text-sm text-kid-text/60">Manage your parent account preferences and notifications.</p>
      </div>
    </div>
  );
}
