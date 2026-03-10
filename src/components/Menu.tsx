"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { routes } from "@/constants/routes";
import { cn } from "@/lib/utils";

type MenuProps = {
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
  embedded?: boolean;
};

export default function Menu({
  user,
  activeOrganization,
  organizations,
  isOrgsPending,
  embedded = false,
}: MenuProps) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const signOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      router.replace(routes.signIn);
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className={embedded ? "w-full" : "fixed bottom-4 left-4 z-50"}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            disabled={
              isOrgsPending ||
              signingOut ||
              !organizations ||
              organizations.length === 0
            }
            className={cn(
              "group flex items-center gap-3 rounded-xl border bg-background px-3 py-2.5 text-left text-sm shadow-sm transition-all hover:shadow-md data-[state=open]:bg-accent/60 data-[state=open]:text-accent-foreground disabled:opacity-50",
              embedded ? "w-full" : "w-72",
              embedded &&
                "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-xl group-data-[collapsible=icon]:border-transparent group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:text-sidebar-foreground/70 group-data-[collapsible=icon]:shadow-none group-data-[collapsible=icon]:hover:bg-transparent group-data-[collapsible=icon]:hover:text-foreground"
            )}
          >
            <Avatar className="h-9 w-9 rounded-lg group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8">
              <AvatarImage
                src={user.image ?? ""}
                alt={user.name ?? user.email}
              />
              <AvatarFallback className="rounded-lg">
                {(user.name?.[0] ?? user.email[0] ?? "U").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div
              className={cn(
                "grid min-w-0 flex-1 text-left leading-tight",
                embedded && "group-data-[collapsible=icon]:hidden"
              )}
            >
              <span className="truncate text-sm font-medium">
                {activeOrganization?.name ?? user.name ?? "User"}
              </span>
              <span className="truncate text-xs text-muted-foreground/90">
                {user.email}
              </span>
            </div>
            <ChevronsUpDown
              className={cn(
                "ml-auto size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground",
                embedded && "group-data-[collapsible=icon]:hidden"
              )}
            />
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
            Session
          </DropdownMenuLabel>
          <DropdownMenuItem
            disabled={signingOut}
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
