import { PageHeader } from "@/components/PageHeader";
import { HeroPattern } from "@/features/dashboard/components/HeroPattern";
import { DashboardHeader } from "@/features/dashboard/components/DashboardHeader";
import { TextInputPanel } from "@/features/dashboard/components/TextInputPanel";
import { QuickActionsPanel } from "@/features/dashboard/components/QuickActionsPanel";

export function DashboardView() {
  return (
    <div className="relative">
      <PageHeader title="Dashboard" className="lg:hidden" />
      <HeroPattern />
      <div className="relative space-y-8 p-4 lg:p-16">
        <DashboardHeader />
        <TextInputPanel />
        <QuickActionsPanel />
      </div>
    </div>
  );
}
