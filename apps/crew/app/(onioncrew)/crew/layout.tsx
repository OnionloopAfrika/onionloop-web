"use client";

import DashboardNav from "@/components/layouts/nav-bar";
import MegaSidebar from "@/components/layouts/mega-sidebar";
import { usePathname } from "next/navigation";
import { CREW_NAV_ITEMS, CREW_NAV_SECTIONS } from "@/utils/constant/navigation";
import {
  ProfileIcon,
  SettingsIcon,
  StaffIconSolid,
  SupportIcon,
  LogoutIcon,
  PermissionIcon,
} from "@/components/icons/svgs";
interface ProductNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  isDestructive: boolean;
}
export const productNav: ProductNavItem[] = [
  {
    id: "profile/my-profile",
    label: "My Profile",
    icon: <ProfileIcon />,
    isDestructive: false,
  },
  {
    id: "profile/account-settings",
    label: "Account Settings",
    icon: <SettingsIcon />,
    isDestructive: false,
  },
  {
    id: "profile/staff-app-settings",
    label: "Staff App Settings",
    icon: <StaffIconSolid />,
    isDestructive: false,
  },

  {
    id: "profile/permission-and-access-control",
    label: "Permission & Access Control",
    icon: <PermissionIcon />,
    isDestructive: false,
  },
  {
    id: "profile/help-and-support",
    label: "Help & Support",
    icon: <SupportIcon />,
    isDestructive: false,
  },
  {
    id: "profile/logout",
    label: "Log Out",
    icon: <LogoutIcon />,
    isDestructive: true,
  },
];
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAuthPage =
    pathname?.includes("/auth/login") || pathname?.includes("/auth/logout");
  const isOnboardingPage = pathname?.endsWith("/onboarding") ?? false;
  const isProfilePage = pathname?.includes("/profile/") ?? false;

  if (isAuthPage || isOnboardingPage) {
    return <>{children}</>;
  }

  return (
    <div
      className={`${isProfilePage ? "h-dvh min-h-0" : "min-h-screen"} flex bg-[#F7F7F7]`}
    >
      <MegaSidebar navSections={CREW_NAV_SECTIONS} />

      <div
        className={`flex min-w-0 flex-1 flex-col ${isProfilePage ? "min-h-0" : ""}`}
      >
        <DashboardNav
          businessName="Yetty Mama Lounge"
          userName="Margaret Ade"
          avatarUrl="https://i.pravatar.cc/150?u=12"
          messageCount={1}
          notificationCount={4}
          navItems={CREW_NAV_ITEMS}
          navSections={CREW_NAV_SECTIONS}
          showLogo={true}
          productNav={productNav}
        />

        <main
          className={`${isProfilePage ? "flex min-h-0 flex-1 flex-col overflow-hidden" : "flex-1 overflow-y-auto"} overflow-x-hidden p-4 md:p-6`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
