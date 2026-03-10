"use client";

import { authClient } from "@/lib/auth-client";
import { routes } from "@/constants/routes";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DashboardView } from "@/features/dashboard/views/DashboardView";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { data: activeOrganization, isPending: isActiveOrgPending } =
    authClient.useActiveOrganization();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(routes.signIn);
      return;
    }

    if (
      !isPending &&
      !isActiveOrgPending &&
      session?.user &&
      activeOrganization === null
    ) {
      router.replace(routes.orgSelection);
    }
  }, [
    isPending,
    isActiveOrgPending,
    router,
    session?.user,
    activeOrganization,
  ]);

  if (isPending || isActiveOrgPending || !session?.user) {
    return null;
  }

  if (activeOrganization === undefined) {
    return null;
  }

  return <DashboardView />;
}
