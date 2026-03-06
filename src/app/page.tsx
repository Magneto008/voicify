"use client";

import { authClient } from "@/lib/auth-client";
import BottomLeftOrgMenu from "@/components/BottomLeftOrgMenu";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { data: organizations, isPending: isOrgsPending } =
    authClient.useListOrganizations();
  const { data: activeOrganization, isPending: isActiveOrgPending } =
    authClient.useActiveOrganization();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/sign-in");
      return;
    }

    if (!isPending && !isActiveOrgPending && session?.user && activeOrganization === null) {
      router.replace("/org-selection");
    }
  }, [isPending, isActiveOrgPending, router, session?.user, activeOrganization]);

  if (isPending || isActiveOrgPending || !session?.user) {
    return null;
  }

  if (activeOrganization === undefined) {
    return null;
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-3 rounded-xl border p-5">
        <h1 className="text-2xl font-semibold">Hello</h1>
        <p className="text-sm text-muted-foreground">{session.user.email}</p>
        <p className="text-sm text-muted-foreground">
          Active org: {activeOrganization?.name ?? "None"}
        </p>
      </div>

      <BottomLeftOrgMenu
        user={session.user}
        activeOrganization={activeOrganization}
        organizations={organizations}
        isOrgsPending={isOrgsPending}
      />
    </div>
  );
}
