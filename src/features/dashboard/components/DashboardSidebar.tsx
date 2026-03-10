"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AudioLines,
  Headphones,
  Home,
  LayoutGrid,
  Settings,
  Volume2,
  type LucideIcon,
} from "lucide-react";

import Menu from "@/components/Menu";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";
import { routes } from "@/constants/routes";
import { cn } from "@/lib/utils";
import WorkspaceSwitcher from "@/components/WorkspaceSwitcher";

type MenuItem = {
  title: string;
  url?: string;
  icon: LucideIcon;
  onClick?: () => void;
};

type NavSectionProps = {
  label?: string;
  items: MenuItem[];
  pathname: string;
};

export type DashboardSidebarProps = {
  isLoading?: boolean;
  logoSrc?: string;
  logoAlt?: string;
};

const mainItems: MenuItem[] = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Explore Voices", url: "/projects", icon: LayoutGrid },
  { title: "Text to speech", url: "/text-to-speech", icon: AudioLines },
  { title: "Voice Cloning", url: "/library", icon: Volume2 },
];

function NavSection({ label, items, pathname }: NavSectionProps) {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:px-1.5 group-data-[collapsible=icon]:py-0">
      {label ? (
        <SidebarGroupLabel className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">
          {label}
        </SidebarGroupLabel>
      ) : null}
      <SidebarGroupContent>
        <SidebarMenu className="gap-1 px-2 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:gap-2 group-data-[collapsible=icon]:px-0">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = item.url
              ? item.url === "/"
                ? pathname === "/"
                : pathname.startsWith(item.url)
              : false;

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild={Boolean(item.url)}
                  isActive={isActive}
                  onClick={item.onClick}
                  tooltip={item.title}
                  className={cn(
                    "h-10 rounded-xl border border-transparent px-3 text-[13px] font-medium tracking-tight text-sidebar-foreground/85",
                    "hover:border-sidebar-border/70 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground",
                    "data-[active=true]:border-sidebar-border data-[active=true]:bg-white data-[active=true]:text-foreground",
                    "data-[active=true]:shadow-[0px_1px_1px_0px_rgba(44,54,53,0.03),inset_0px_0px_0px_1px_rgba(255,255,255,0.85)]",
                    "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:rounded-xl group-data-[collapsible=icon]:border-transparent group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:text-sidebar-foreground/70 group-data-[collapsible=icon]:shadow-none group-data-[collapsible=icon]:hover:bg-transparent group-data-[collapsible=icon]:hover:text-foreground",
                    "group-data-[collapsible=icon]:data-[active=true]:border-transparent group-data-[collapsible=icon]:data-[active=true]:bg-transparent group-data-[collapsible=icon]:data-[active=true]:text-foreground group-data-[collapsible=icon]:data-[active=true]:shadow-none",
                  )}
                >
                  {item.url ? (
                    <Link href={item.url}>
                      <Icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  ) : (
                    <>
                      <Icon className="size-4" />
                      <span>{item.title}</span>
                    </>
                  )}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export default function DashboardSidebar({
  isLoading = false,
  logoSrc = "/logo-icon.svg",
  logoAlt = "Voicify",
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const { data: organizations, isPending: isOrgsPending } =
    authClient.useListOrganizations();
  const { data: activeOrganization } = authClient.useActiveOrganization();

  const otherItems: MenuItem[] = [
    {
      title: "Organization settings",
      url: routes.orgSelection,
      icon: Settings,
    },
    {
      title: "Help and support",
      url: "mailto:support@voicify.app",
      icon: Headphones,
    },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border/70">
      <SidebarHeader className="gap-4 px-3 pt-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:gap-3 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:pt-4">
        <div className="flex items-center gap-2 pl-1 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-3 group-data-[collapsible=icon]:pl-0">
          <Link
            href="/"
            className="flex items-center gap-2 group-data-[collapsible=icon]:hidden"
          >
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={24}
              height={24}
              className="h-6 w-auto rounded-sm"
            />
            <span className="font-semibold tracking-tight text-foreground group-data-[collapsible=icon]:hidden">
              {logoAlt}
            </span>
          </Link>
          <Link
            href="/"
            className="hidden size-9 items-center justify-center text-sidebar-foreground/70 group-data-[collapsible=icon]:flex"
          >
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={20}
              height={20}
              className="h-5 w-auto rounded-sm"
            />
          </Link>
          <SidebarTrigger className="ml-auto size-9 rounded-xl group-data-[collapsible=icon]:ml-0 group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:text-sidebar-foreground/70 group-data-[collapsible=icon]:shadow-none group-data-[collapsible=icon]:hover:bg-transparent group-data-[collapsible=icon]:hover:text-foreground" />
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <WorkspaceSwitcher
              organizations={organizations}
              activeOrganization={activeOrganization}
              isPending={isOrgsPending}
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <div className="mx-3 border-b border-dashed border-sidebar-border/80" />

      <SidebarContent className="py-3 group-data-[collapsible=icon]:gap-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:py-3">
        {isLoading ? (
          <SidebarGroup className="group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:px-0">
            <SidebarGroupContent>
              <SidebarMenu className="gap-1 px-2 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:gap-2 group-data-[collapsible=icon]:px-0">
                {Array.from({ length: 6 }).map((_, index) => (
                  <SidebarMenuItem key={`loading-${index}`}>
                    <div className="flex items-center gap-3 rounded-xl px-3 py-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                      <Skeleton className="h-4 w-4 rounded-sm" />
                      <Skeleton className="h-4 w-24 group-data-[collapsible=icon]:hidden" />
                    </div>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : (
          <>
            <NavSection items={mainItems} pathname={pathname} />
            <NavSection label="Others" items={otherItems} pathname={pathname} />
          </>
        )}
      </SidebarContent>

      <div className="mx-3 border-b border-dashed border-sidebar-border/80" />

      <SidebarFooter className="mt-auto gap-3 px-3 py-3 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:pb-4">
        {session?.user ? (
          <Menu
            user={session.user}
            activeOrganization={activeOrganization}
            organizations={organizations}
            isOrgsPending={isOrgsPending}
            embedded
          />
        ) : null}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
