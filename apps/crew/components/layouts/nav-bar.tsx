"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ProfileDropdown from "./profile-dropdown";
import {
  OnionloopIcon,
  MessageIcon,
  NotificationIcon,
  ChevronDownIcon,
} from "../icons/svgs";
import { notis } from "@/lib/mockdata/notis";
import { SearchInput } from "@/components/ui/search-input";
import { useSubdomain } from "@/hooks/useSubdomain";
import { NavItem, NavSection } from "@/utils/constant/navigation";
import NotificationDropdown from "../notifications/notification-dropdown";
import LogoutConfirmationModal from "./logout-confirmation-modal";

const ACTIVE_COLOR = "#6C6C6C";

interface DashboardNavProps {
  businessName: string;
  userName: string;
  avatarUrl?: string;
  messageCount?: number;
  notificationCount?: number;
  navItems?: NavItem[];
  navSections?: NavSection[];
  showLogo?: boolean;
  productNav: {
    id: string;
    label: string;
    icon: React.ReactNode;
    isDestructive: boolean;
  }[];
}

export default function DashboardNav({
  businessName,
  userName,
  avatarUrl,
  messageCount = 1,
  notificationCount,
  navItems = [],
  navSections,
  showLogo = true,
  productNav = [],
}: DashboardNavProps) {
  const subdomain = useSubdomain();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [notificationDropdown, setNotificationDropDown] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const isMessagesActive = pathname.includes("/messages");
  const isNotificationsActive = pathname.includes("/notifications");
  const unreadNotificationCount = notis.length;

  const active = isMessagesActive
    ? "messages"
    : isNotificationsActive
      ? "notifications"
      : navItems.find((i) => pathname.startsWith(i.href))?.key;

  const openLogoutConfirmation = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    setIsLogoutModalOpen(true);
  };

  const confirmLogout = () => {
    setIsLogoutModalOpen(false);
    router.push(`/${subdomain ?? "aggregator"}/auth/login`);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isProfileOpen) setIsProfileOpen(false);
  };

  const ROLES = [
    {
      label: "Cashier",
      initials: "C.A",
      value: "cashier",
      href: "/mega/cashier/dashboard",
    },
    {
      label: "Super Admin",
      initials: "S.A",
      value: "super-admin",
      href: "/mega/super-admin/dashboard",
    },
    {
      label: "Group Manager",
      initials: "G.M",
      value: "group-manager",
      href: "/mega/group-manager/dashboard",
    },
    {
      label: "Branch Manager",
      initials: "B.M",
      value: "branch-manager",
      href: "/mega/branch-manager/dashboard",
    },
  ];

  const currentRole =
    subdomain === "mega"
      ? ROLES.find((role) => pathname.includes(role.value))?.value ||
      "super-admin"
      : null;

  return (
    <>
      <nav className="w-full bg-white border-b border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)] sticky top-0 z-[50]">
        <div className="flex items-center h-16 md:h-18 w-full px-3 md:px-7 justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-6">
            {showLogo && (
              <Link
                href={`/${subdomain}`}
                className="flex items-center gap-2 no-underline shrink-0 md:hidden"
              >
                <OnionloopIcon />
              </Link>
            )}

            {subdomain === "mega" && (
              <div className="hidden lg:flex items-center bg-gray-50 p-1 rounded-lg border border-gray-100">
                {ROLES.map((role) => (
                  <button
                    key={role.value}
                    onClick={() => router.push(role.href)}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-all ${currentRole === role.value
                      ? "bg-white text-[#024E44] shadow-sm border border-gray-100"
                      : "text-gray-500 hover:text-gray-700"
                      }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            )}

            <div className="hidden w-[400px] md:block">
              <SearchInput
                placeholder="Search business name, refrence... "
                categories={[]}
                className="!h-[41px]"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 md:gap-2 ml-auto shrink-0">
            <div
              className={`${active === "messages" || active === "notifications" ? "text-[#024E44]" : "text-[#8A8A8A]"} flex items-center gap-1 md:gap-2`}
            >
              <div>
                <IconButton
                  ariaLabel="Open messages"
                  badge={messageCount}
                  active={active === "messages"}
                  onClick={() =>
                    router.push(
                      `/${subdomain}${currentRole ? `/${currentRole}` : ""}/messages`,
                    )
                  }
                >
                  {active !== "messages" ? (
                    <MessageIcon color={ACTIVE_COLOR} />
                  ) : (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 4H17C18.4234 4 19.5335 4.35572 20.2852 5.05371C21.0301 5.74547 21.5 6.84538 21.5 8.5V15.5C21.5 17.1546 21.0301 18.2545 20.2852 18.9463C19.5335 19.6443 18.4234 20 17 20H7C5.57665 20 4.46652 19.6443 3.71484 18.9463C2.96994 18.2545 2.5 17.1546 2.5 15.5V8.5C2.5 6.84538 2.96994 5.74547 3.71484 5.05371C4.46652 4.35572 5.57665 4 7 4ZM17.9668 8.21484C17.5387 7.66607 16.7458 7.59326 16.2178 8.01953L13.0879 10.5195L13.0869 10.5205C12.8116 10.7413 12.4159 10.8672 11.9951 10.8672C11.5744 10.8672 11.1786 10.7413 10.9033 10.5205L10.9023 10.5195L7.77246 8.01953C7.22753 7.57941 6.44601 7.69235 6.02148 8.21484L6.01562 8.22266C5.59988 8.75534 5.68162 9.54528 6.21484 9.97852L6.21777 9.98047L9.34375 12.4766V12.4775C10.0957 13.0907 11.0625 13.3799 12 13.3799C12.9395 13.3799 13.8933 13.0897 14.6523 12.4805L17.7822 9.98047L17.7852 9.97852C18.3148 9.54816 18.4001 8.76297 17.9775 8.22852H17.9785C17.9768 8.22621 17.9744 8.22397 17.9727 8.22168C17.9709 8.21952 17.9695 8.217 17.9678 8.21484H17.9668Z"
                        fill="#024E44"
                        stroke="#024E44"
                      />
                    </svg>
                  )}
                </IconButton>
              </div>

              <div
                onMouseEnter={() => {
                  if (window.innerWidth >= 768) setNotificationDropDown(true);
                }}
                onMouseLeave={() => {
                  if (window.innerWidth >= 768) setNotificationDropDown(false);
                }}
              >
                <IconButton
                  ariaLabel="Open notifications"
                  badge={notificationCount ?? unreadNotificationCount}
                  active={active === "notifications"}
                  onClick={() =>
                    router.push(
                      `/${subdomain}${currentRole ? `/${currentRole}` : ""}/notifications`,
                    )
                  }
                >
                  {active !== "notifications" ? (
                    <NotificationIcon color={ACTIVE_COLOR} />
                  ) : (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.0195 2.5498C15.3628 2.54997 18.0889 5.27563 18.0889 8.62988V10.5C18.0889 10.8024 18.1562 11.1686 18.249 11.501C18.3415 11.8318 18.4738 12.1779 18.6309 12.4365V12.4375L19.7607 14.3174C20.0935 14.8788 20.1562 15.5389 19.9316 16.1426C19.7325 16.6689 19.3416 17.095 18.8271 17.335L18.5996 17.4258C17.5437 17.7777 16.4606 18.0503 15.3701 18.2256L15.3594 18.2275C15.2458 18.2482 15.1581 18.2638 15.0742 18.2715L15.0557 18.2734L15.0371 18.2764L14.5244 18.3428L14.5117 18.3447C14.3059 18.3728 14.0879 18.3919 13.8555 18.4121H13.8506C13.2472 18.4705 12.6335 18.5 12.0195 18.5C11.3951 18.5 10.7702 18.4706 10.1562 18.4121L10.1465 18.4111L9.76758 18.376C9.64278 18.3617 9.51925 18.3442 9.39551 18.3252L9.38574 18.3242L8.9502 18.2646H8.94922C8.88858 18.2541 8.83027 18.2458 8.78223 18.2393L8.63867 18.2178L8.63379 18.2168L7.82129 18.0645C7.01325 17.8979 6.21702 17.6889 5.42773 17.4258L5.42383 17.4238L5.18359 17.332C4.64309 17.0891 4.24587 16.6626 4.05859 16.1562L4.05762 16.1543L3.99219 15.9395C3.86962 15.4274 3.96048 14.844 4.2793 14.3027L5.4082 12.4277L5.41113 12.4229C5.5613 12.1663 5.68995 11.8199 5.78125 11.4883C5.87233 11.1573 5.93939 10.7922 5.93945 10.4902V8.62988C5.93945 5.27763 8.66383 2.55963 12.0195 2.5498ZM11.9893 5.63965C11.2932 5.63965 10.7297 6.20345 10.7295 6.89941V10C10.7296 10.6961 11.2932 11.2598 11.9893 11.2598C12.6853 11.2597 13.2489 10.696 13.249 10V6.89941C13.2488 6.20346 12.6853 5.63967 11.9893 5.63965Z"
                        fill="#024E44"
                        stroke="#024E44"
                      />
                      <path
                        d="M10.2461 20.627V20.6279C10.8279 20.679 11.4226 20.71 12.0195 20.71C12.6067 20.71 13.1917 20.679 13.7637 20.6279H13.7676C13.8099 20.6239 13.8566 20.6192 13.9062 20.6152C13.4451 21.1563 12.7616 21.4999 12 21.5C11.3411 21.5 10.6919 21.2318 10.2393 20.7627L10.2217 20.7451L10.1299 20.6523C10.118 20.6395 10.1073 20.6255 10.0957 20.6123C10.1457 20.6172 10.1958 20.6227 10.2461 20.627Z"
                        fill="#024E44"
                        stroke="#024E44"
                      />
                    </svg>
                  )}
                </IconButton>

                {notificationDropdown && (
                  <div
                    className="relative translete-y-[20px]"
                    onMouseEnter={() => setNotificationDropDown(true)}
                  >
                    <NotificationDropdown
                      setNotificationDropDown={setNotificationDropDown}
                    />
                  </div>
                )}
              </div>
            </div>

            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => {
                if (window.innerWidth >= 768) setIsProfileOpen(true);
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 768) setIsProfileOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => setIsProfileOpen((prev) => !prev)}
                className="flex items-center gap-2.5 md:ml-2 p-0 md:pl-2 md:pr-3 md:py-1.5 rounded-full md:border md:border-[#EBEBEB] bg-white cursor-pointer hover:bg-gray-50 transition-colors duration-150"
                aria-label="Open profile menu"
                aria-expanded={isProfileOpen}
              >
                <Avatar
                  businessName={businessName}
                  avatarUrl={avatarUrl}
                  userName={userName}
                />
                <div className="hidden md:flex flex-col gap-[1px] text-left">
                  <span className="text-[14px] font-bold text-gray-900 leading-tight whitespace-nowrap">
                    {businessName}
                  </span>
                  <span className="text-[11.5px] text-gray-400 leading-tight whitespace-nowrap">
                    {userName}
                  </span>
                </div>
                <span className="hidden md:block">
                  <ChevronDownIcon />
                </span>
              </button>

              {isProfileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 md:hidden"
                    onClick={() => setIsProfileOpen(false)}
                  />
                  <div className="relative z-50">
                    <ProfileDropdown
                      businessName={businessName}
                      userName={userName}
                      avatarUrl={avatarUrl || "https://i.pravatar.cc/150?u=12"}
                      productNav={productNav}
                      onLogoutSelect={openLogoutConfirmation}
                    />
                  </div>
                </>
              )}
            </div>

            <button
              onClick={toggleMenu}
              aria-label="Open menu"
              className="md:hidden p-1 text-gray-600 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 12H21M3 6H21M3 18H21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[70] md:hidden transition-[visibility] duration-500 motion-reduce:transition-none ${isMenuOpen ? "visible" : "invisible pointer-events-none"
          }`}
      >
        <div
          className={`absolute inset-0 bg-black/20 transition-opacity duration-500 ease-out motion-reduce:transition-none ${isMenuOpen ? "opacity-100" : "opacity-0"
            }`}
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute left-0 top-0 bottom-0 w-[280px] bg-white flex flex-col shadow-xl will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          <div className="h-16 px-4 flex items-center justify-between border-b border-gray-100 shrink-0">
            <Link
              href={`/${subdomain}`}
              onClick={() => setIsMenuOpen(false)}
              aria-label="Onionloop home"
              className="flex items-center no-underline shrink-0"
            >
              <OnionloopIcon />
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              className="p-1.5 rounded-full border border-gray-100 text-gray-400"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M13 1L1 13M1 1L13 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
            {subdomain === "mega" && (
              <div className="px-4 py-2 space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Switch Dashboard
                </p>
                <div className="grid grid-cols-4 gap-1">
                  {ROLES.map((role) => (
                    <button
                      key={role.value}
                      onClick={() => {
                        router.push(role.href);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-[14px] transition-colors ${currentRole === role.value
                        ? "bg-[#E6F0EE] text-[#024E44] font-bold"
                        : "text-gray-600 hover:bg-gray-50"
                        }`}
                    >
                      {role.initials}
                    </button>
                  ))}
                </div>
                <div className="h-px bg-gray-100 my-4" />
              </div>
            )}

            {navSections
              ? navSections.map((section, index) => (
                <div key={section.label} className="space-y-2 px-2">
                  <p className="mb-3 px-4 text-[12px] font-semibold uppercase tracking-[0.02em] text-[#8A8A8A]">
                    {section.label}
                  </p>
                  <div className="space-y-2">
                    {section.items.map((item) => {
                      const isActive = pathname.startsWith(item.href);
                      return (
                        <button
                          key={item.key}
                          type="button"
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => {
                            router.push(item.href);
                            setIsMenuOpen(false);
                          }}
                          className={`group flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left transition-all duration-200 ${isActive
                            ? "bg-[#B5E3C4] text-[#024E44] text-[16px] font-[600]"
                            : "text-[#8A8A8A] text-[16px] font-[500] hover:bg-gray-50"
                            }`}
                        >
                          <span className="flex items-center gap-[8px]">
                            <span
                              className={
                                isActive
                                  ? "text-[#024E44]"
                                  : "text-gray-400 group-hover:text-gray-600"
                              }
                            >
                              {isActive
                                ? item.activeIcon("#024E44")
                                : item.icon("#9CA3AF")}
                            </span>
                            {item.label}
                          </span>
                          {item.badge !== undefined && (
                            <span className="flex min-w-[18px] items-center justify-center rounded-full bg-[#D32F2F] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {index < navSections.length - 1 && (
                    <div className="mx-4 mt-6 h-px bg-gray-100" />
                  )}
                </div>
              ))
              : navItems.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <button
                    key={item.key}
                    onClick={() => {
                      router.push(item.href);
                      setIsMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14.5px] transition-all duration-200 cursor-pointer ${isActive
                      ? "bg-[#B5E3C4] text-[#024E44] font-[500] shadow-sm"
                      : "text-gray-500 hover:bg-gray-50 font-[500]"
                      }`}
                  >
                    <div
                      className={`transition-colors duration-200 ${isActive ? "text-[#024E44]" : "text-gray-400"}`}
                    >
                      {isActive
                        ? item.activeIcon("#024E44")
                        : item.icon("#9CA3AF")}
                    </div>
                    {item.label}
                  </button>
                );
              })}

            {!navSections && (
              <>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14.5px] transition-all duration-200 cursor-pointer ${active === "messages"
                    ? "bg-[#B5E3C4] text-[#024E44] font-[500] shadow-sm"
                    : "text-gray-500 hover:bg-gray-50 font-[500]"
                    }`}
                  onClick={() => {
                    router.push(
                      `/${subdomain}${currentRole ? `/${currentRole}` : ""}/messages`,
                    );
                    setIsMenuOpen(false);
                  }}
                >
                  <div
                    className={`transition-colors duration-200 ${active === "messages" ? "text-[#024E44]" : "text-gray-400"}`}
                  >
                    {active === "messages" ? (
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7 4H17C18.4234 4 19.5335 4.35572 20.2852 5.05371C21.0301 5.74547 21.5 6.84538 21.5 8.5V15.5C21.5 17.1546 21.0301 18.2545 20.2852 18.9463C19.5335 19.6443 18.4234 20 17 20H7C5.57665 20 4.46652 19.6443 3.71484 18.9463C2.96994 18.2545 2.5 17.1546 2.5 15.5V8.5C2.5 6.84538 2.96994 5.74547 3.71484 5.05371C4.46652 4.35572 5.57665 4 7 4ZM17.9668 8.21484C17.5387 7.66607 16.7458 7.59326 16.2178 8.01953L13.0879 10.5195L13.0869 10.5205C12.8116 10.7413 12.4159 10.8672 11.9951 10.8672C11.5744 10.8672 11.1786 10.7413 10.9033 10.5205L10.9023 10.5195L7.77246 8.01953C7.22753 7.57941 6.44601 7.69235 6.02148 8.21484L6.01562 8.22266C5.59988 8.75534 5.68162 9.54528 6.21484 9.97852L6.21777 9.98047L9.34375 12.4766V12.4775C10.0957 13.0907 11.0625 13.3799 12 13.3799C12.9395 13.3799 13.8933 13.0897 14.6523 12.4805L17.7822 9.98047L17.7852 9.97852C18.3148 9.54816 18.4001 8.76297 17.9775 8.22852H17.9785C17.9768 8.22621 17.9744 8.22397 17.9727 8.22168C17.9709 8.21952 17.9695 8.217 17.9678 8.21484H17.9668Z"
                          fill="#024E44"
                          stroke="#024E44"
                        />
                      </svg>
                    ) : (
                      <MessageIcon color="#9CA3AF" />
                    )}
                  </div>
                  Messages
                </button>

                <button
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14.5px] transition-all duration-200 cursor-pointer ${active === "notifications"
                    ? "bg-[#B5E3C4] text-[#024E44] font-[500] shadow-sm"
                    : "text-gray-500 hover:bg-gray-50 font-[500]"
                    }`}
                  onClick={() => {
                    router.push(
                      `/${subdomain}${currentRole ? `/${currentRole}` : ""}/notifications`,
                    );
                    setIsMenuOpen(false);
                  }}
                >
                  <div
                    className={`transition-colors duration-200 ${active === "notifications" ? "text-[#024E44]" : "text-gray-400"}`}
                  >
                    {active === "notifications" ? (
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12.0195 2.5498C15.3628 2.54997 18.0889 5.27563 18.0889 8.62988V10.5C18.0889 10.8024 18.1562 11.1686 18.249 11.501C18.3415 11.8318 18.4738 12.1779 18.6309 12.4365V12.4375L19.7607 14.3174C20.0935 14.8788 20.1562 15.5389 19.9316 16.1426C19.7325 16.6689 19.3416 17.095 18.8271 17.335L18.5996 17.4258C17.5437 17.7777 16.4606 18.0503 15.3701 18.2256L15.3594 18.2275C15.2458 18.2482 15.1581 18.2638 15.0742 18.2715L15.0557 18.2734L15.0371 18.2764L14.5244 18.3428L14.5117 18.3447C14.3059 18.3728 14.0879 18.3919 13.8555 18.4121H13.8506C13.2472 18.4705 12.6335 18.5 12.0195 18.5C11.3951 18.5 10.7702 18.4706 10.1562 18.4121L10.1465 18.4111L9.76758 18.376C9.64278 18.3617 9.51925 18.3442 9.39551 18.3252L9.38574 18.3242L8.9502 18.2646H8.94922C8.88858 18.2541 8.83027 18.2458 8.78223 18.2393L8.63867 18.2178L8.63379 18.2168L7.82129 18.0645C7.01325 17.8979 6.21702 17.6889 5.42773 17.4258L5.42383 17.4238L5.18359 17.332C4.64309 17.0891 4.24587 16.6626 4.05859 16.1562L4.05762 16.1543L3.99219 15.9395C3.86962 15.4274 3.96048 14.844 4.2793 14.3027L5.4082 12.4277L5.41113 12.4229C5.5613 12.1663 5.68995 11.8199 5.78125 11.4883C5.87233 11.1573 5.93939 10.7922 5.93945 10.4902V8.62988C5.93945 5.27763 8.66383 2.55963 12.0195 2.5498ZM11.9893 5.63965C11.2932 5.63965 10.7297 6.20345 10.7295 6.89941V10C10.7296 10.6961 11.2932 11.2598 11.9893 11.2598C12.6853 11.2597 13.2489 10.696 13.249 10V6.89941C13.2488 6.20346 12.6853 5.63967 11.9893 5.63965Z"
                          fill="#024E44"
                          stroke="#024E44"
                        />
                        <path
                          d="M10.2461 20.627V20.6279C10.8279 20.679 11.4226 20.71 12.0195 20.71C12.6067 20.71 13.1917 20.679 13.7637 20.6279H13.7676C13.8099 20.6239 13.8566 20.6192 13.9062 20.6152C13.4451 21.1563 12.7616 21.4999 12 21.5C11.3411 21.5 10.6919 21.2318 10.2393 20.7627L10.2217 20.7451L10.1299 20.6523C10.118 20.6395 10.1073 20.6255 10.0957 20.6123C10.1457 20.6172 10.1958 20.6227 10.2461 20.627Z"
                          fill="#024E44"
                          stroke="#024E44"
                        />
                      </svg>
                    ) : (
                      <NotificationIcon color="#9CA3AF" />
                    )}
                  </div>
                  Notifications
                </button>
              </>
            )}
          </div>

          {!navSections && (
            <div className="p-4 border-t border-gray-100 mt-auto">
              <button
                type="button"
                onClick={openLogoutConfirmation}
                className="flex items-center gap-3 text-red-600 font-semibold px-4 py-2 w-full"
              >
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </div>
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>

      <LogoutConfirmationModal
        open={isLogoutModalOpen}
        onOpenChange={setIsLogoutModalOpen}
        onConfirm={confirmLogout}
      />
    </>
  );
}

function Avatar({
  businessName,
  avatarUrl,
  userName,
  size = "w-7 h-7 md:w-8 md:h-8",
}: {
  businessName: string;
  avatarUrl?: string;
  userName: string;
  size?: string;
}) {
  return (
    <div
      className={`${size} rounded-full overflow-hidden shrink-0 border border-gray-100`}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={userName}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-[#E6F0EE] flex items-center justify-center text-[12px] md:text-[14px] font-bold text-[#024E44]">
          {businessName.charAt(0)}
        </div>
      )}
    </div>
  );
}

function IconButton({
  children,
  badge,
  active,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  badge?: number;
  active?: boolean;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`relative p-1.5 md:p-2 lg:p-2.5 rounded-full border transition-colors ${active
        ? "bg-[#E7F6EC] border-[#04907E] text-[#024E44]"
        : "bg-white border-[#EBEBEB] text-gray-500 hover:bg-gray-50"
        }`}
    >
      <span className="flex items-center justify-center [&_svg]:shrink-0 [&_svg]:w-5 [&_svg]:h-5 md:[&_svg]:w-6 md:[&_svg]:h-6">
        {children}
      </span>
      {badge !== undefined && badge > 0 && (
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 p-[7px] md:w-4 md:h-4 md:p-[8px] bg-[#D32F2F] text-white text-[9px] md:text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
          {badge}
        </span>
      )}
    </button>
  );
}