import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Skeleton } from "@components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Building2, Check, ChevronsUpDown, Plus, Settings } from "lucide-react";
import Link from "next/link";
import { routes } from "@/constants";
import { cn } from "@/lib/utils";

type WorkspaceSwitcherProps = {
  organizations:
    | Array<{
        id: string;
        name: string;
      }>
    | null
    | undefined;
  activeOrganization: { id: string; name: string } | null;
  isPending: boolean;
};

function WorkspaceSwitcher({
  organizations,
  activeOrganization,
  isPending,
}: WorkspaceSwitcherProps) {
  const router = useRouter();
  const [switchingOrgId, setSwitchingOrgId] = useState<string | null>(null);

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

  if (isPending) {
    return (
      <Skeleton className="h-10 w-full rounded-xl border border-sidebar-border bg-white group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:border-transparent group-data-[collapsible=icon]:bg-transparent" />
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex h-10 w-full items-center gap-3 rounded-xl border border-sidebar-border bg-white px-2.5 text-left shadow-[0px_1px_1.5px_0px_rgba(44,54,53,0.03)]",
            "transition hover:bg-sidebar-accent/50 focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
            "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-xl group-data-[collapsible=icon]:border-transparent group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:text-sidebar-foreground/70 group-data-[collapsible=icon]:shadow-none group-data-[collapsible=icon]:hover:bg-transparent group-data-[collapsible=icon]:hover:text-foreground",
          )}
        >
          <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-sidebar-accent text-sidebar-accent-foreground group-data-[collapsible=icon]:bg-transparent">
            <Building2 className="size-3.5" />
          </div>
          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-[13px] font-medium text-foreground">
              {activeOrganization?.name ?? "Select workspace"}
            </p>
            <p className="truncate text-[11px] tracking-tight text-muted-foreground">
              {organizations?.length
                ? `${organizations.length} workspace${organizations.length === 1 ? "" : "s"}`
                : "No workspaces"}
            </p>
          </div>
          <ChevronsUpDown className="size-4 text-muted-foreground group-data-[collapsible=icon]:hidden" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-72 rounded-xl border p-1.5 shadow-lg"
      >
        <DropdownMenuLabel className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Workspaces
        </DropdownMenuLabel>
        <DropdownMenuGroup>
          {organizations?.length ? (
            organizations.map((organization) => (
              <DropdownMenuItem
                key={organization.id}
                disabled={switchingOrgId !== null}
                onClick={() => switchOrganization(organization.id)}
                className="rounded-lg px-2 py-2 text-sm"
              >
                <span className="truncate">{organization.name}</span>
                {switchingOrgId === organization.id ? (
                  <span className="ml-auto text-xs text-muted-foreground">
                    Switching...
                  </span>
                ) : organization.id === activeOrganization?.id ? (
                  <Check className="ml-auto size-4" />
                ) : null}
              </DropdownMenuItem>
            ))
          ) : (
            <DropdownMenuItem disabled className="rounded-lg px-2 py-2 text-sm">
              No organizations found
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild className="rounded-lg px-2 py-2 text-sm">
            <Link href={routes.orgSelection}>
              <Settings className="size-4" />
              Manage organizations
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="rounded-lg px-2 py-2 text-sm">
            <Link href={routes.createOrg}>
              <Plus className="size-4" />
              Create organization
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default WorkspaceSwitcher;
