"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Building2, Check, ChevronsUpDown, LogOut, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type BottomLeftOrgMenuProps = {
  user: {
    name?: string | null;
    email: string;
    image?: string | null;
  };
  activeOrganization: { id: string; name: string } | null;
  organizations:
    | Array<{
        id: string;
        name: string;
      }>
    | null
    | undefined;
  isOrgsPending: boolean;
};

export default function BottomLeftOrgMenu({
  user,
  activeOrganization,
  organizations,
  isOrgsPending,
}: BottomLeftOrgMenuProps) {
  const router = useRouter();
  const [switchingOrgId, setSwitchingOrgId] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  const switchOrganization = async (organizationId: string) => {
    if (organizationId === activeOrganization?.id) {
      return;
    }

    setSwitchingOrgId(organizationId);
    try {
      const { error } = await authClient.organization.setActive({
        organizationId,
      });

      if (error) {
        toast.error(error.message || "Failed to change organization");
        return;
      }

      toast.success("Organization changed");
      router.refresh();
    } finally {
      setSwitchingOrgId(null);
    }
  };

  const signOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      router.replace("/sign-in");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            disabled={
              isOrgsPending ||
              switchingOrgId !== null ||
              signingOut ||
              !organizations ||
              organizations.length === 0
            }
            className="group flex w-72 items-center gap-3 rounded-xl border bg-background px-3 py-2.5 text-left text-sm shadow-sm transition-all hover:shadow-md data-[state=open]:bg-accent/60 data-[state=open]:text-accent-foreground disabled:opacity-50"
          >
            <Avatar className="h-9 w-9 rounded-lg">
              <AvatarImage
                src={user.image ?? ""}
                alt={user.name ?? user.email}
              />
              <AvatarFallback className="rounded-lg">
                {(user.name?.[0] ?? user.email[0] ?? "U").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="grid min-w-0 flex-1 text-left leading-tight">
              <span className="truncate text-sm font-medium">
                {activeOrganization?.name ?? user.name ?? "User"}
              </span>
              <span className="truncate text-xs text-muted-foreground/90">
                {user.email}
              </span>
            </div>
            <ChevronsUpDown className="ml-auto size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          side="top"
          sideOffset={6}
          className="w-(--radix-dropdown-menu-trigger-width) min-w-[18rem] rounded-xl border p-1.5 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95"
        >
          <DropdownMenuLabel className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Account
          </DropdownMenuLabel>
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <Avatar className="h-9 w-9 rounded-lg">
              <AvatarImage
                src={user.image ?? ""}
                alt={user.name ?? user.email}
              />
              <AvatarFallback className="rounded-lg">
                {(user.name?.[0] ?? user.email[0] ?? "U").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="grid min-w-0 flex-1 text-left leading-tight">
              <span className="truncate text-sm font-medium">
                {user.name ?? "User"}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
          </div>
          <DropdownMenuSeparator />

          <DropdownMenuLabel className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Workspaces
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            {isOrgsPending ? (
              <DropdownMenuItem
                disabled
                className="rounded-md px-2 py-2 text-sm"
              >
                Loading organizations...
              </DropdownMenuItem>
            ) : organizations?.length ? (
              organizations.map((org) => {
                const isActive = org.id === activeOrganization?.id;

                return (
                  <DropdownMenuItem
                    key={org.id}
                    disabled={switchingOrgId !== null || signingOut}
                    onClick={() => switchOrganization(org.id)}
                    className="rounded-md px-2 py-2 text-sm"
                  >
                    <span className="truncate">{org.name}</span>
                    {switchingOrgId === org.id ? (
                      <span className="ml-auto text-xs text-muted-foreground">
                        Switching...
                      </span>
                    ) : isActive ? (
                      <Check className="ml-auto size-4 text-foreground" />
                    ) : null}
                  </DropdownMenuItem>
                );
              })
            ) : (
              <DropdownMenuItem
                disabled
                className="rounded-md px-2 py-2 text-sm"
              >
                No organizations found
              </DropdownMenuItem>
            )}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />

          <DropdownMenuLabel className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Management
          </DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem asChild className="rounded-md px-2 py-2 text-sm">
              <Link href="/org-selection">
                <Building2 className="size-4" />
                Manage organizations
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="rounded-md px-2 py-2 text-sm">
              <Link href="/create-org">
                <Plus className="size-4" />
                Create organization
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />

          <DropdownMenuLabel className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Session
          </DropdownMenuLabel>
          <DropdownMenuItem
            disabled={signingOut || switchingOrgId !== null}
            onClick={signOut}
            className="rounded-md px-2 py-2 text-sm"
          >
            <LogOut className="size-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
