import { OnboardingWizard } from "@/components/auth/onboarding-wizard";
import { getCategories } from "@/actions/books";

export const metadata = { title: "Onboarding — ReadQuest" };

export default async function OnboardingPage() {
  const categories = await getCategories();
  return <OnboardingWizard categories={categories} />;
}
