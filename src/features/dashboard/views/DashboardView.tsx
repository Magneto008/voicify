import { PageHeader } from "@/components/PageHeader";
import { HeroPattern } from "@/features/dashboard/components/HeroPattern";
import { DashboardHeader } from "../components/DashboardHeader";

export function DashboardView() {
  return (
    <div className="relative">
      <PageHeader title="Dashboard" className="lg:hidden" />
      <HeroPattern />
      <div className="relative space-y-8 p-4 lg:p-16">
        <DashboardHeader />
        {/* <TextInputPanel />
        <QuickActionsPanel /> */}
      </div>
    </div>
  );
}
