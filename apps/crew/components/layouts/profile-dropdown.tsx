"use client";

import React from "react";
import { useState } from "react";
import {
  ProfileIcon,
  SettingsIcon,
  StaffIcon,
  LogoutIcon,
  CopyIcon,
  SupportIcon,
  StaffIconSolid,
} from "../icons/svgs";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSubdomain } from "@/hooks/useSubdomain";
import LogoutConfirmationModal from "./logout-confirmation-modal";
interface ProfileDropdownProps {
  businessName: string;
  userName: string;
  avatarUrl?: string;
  active?: string;
  className?: string;
  onLogoutSelect?: () => void;
  productNav: {
    id: string;
    label: string;
    icon: React.ReactNode;
    isDestructive: boolean;
  }[];
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({
  businessName,
  userName,
  avatarUrl,
  active,
  className,
  onLogoutSelect,
  productNav,
}) => {
  const menuItems = [...productNav];
  const subdomain = useSubdomain();
  const router = useRouter();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const normalizeId = (id: string) => id.replace(/^\//, "");

  const handleLogoutSelect = () => {
    if (onLogoutSelect) {
      onLogoutSelect();
      return;
    }

    setIsLogoutModalOpen(true);
  };

  const confirmLogout = () => {
    setIsLogoutModalOpen(false);
    router.push(`/${subdomain ?? "aggregator"}/auth/login`);
  };

  return (
    <>
      <div
        className={`${!className ? "absolute top-[calc(100%+1px)] right-0 w-80 bg-white rounded-lg shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 p-4 flex flex-col items-center z-50" : className}`}
      >
        <div className="flex flex-col items-center mb-6 px-6 w-full text-center">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-[#d6f0e6] mb-3 shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={userName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[20px] font-bold text-[#04907E]">
                {businessName.charAt(0)}
              </div>
            )}
          </div>

          <span className="bg-[#F5FFFD] text-[#04907E] text-[10px] font-normal px-3 py-1 rounded-md mb-2">
            Onion Crew Merchant
          </span>

          <h3 className="text-[14px] font-semibold text-[#363636] leading-tight">
            {businessName}
          </h3>
          <p className="text-[12px] text-[#6C6C6C]">{userName}</p>

          <div className="flex items-center gap-2 text-[#363636]">
            <span className="text-[12px] font-medium">
              yettymamalounge.onionloopafrika.com
            </span>
            <button className="text-gray-400 hover:text-[#363636]">
              <CopyIcon />
            </button>
          </div>
        </div>

        <div className="w-full flex flex-col gap-1">
          {menuItems.map((item, idx) => {
            const isActive =
              active !== undefined &&
              normalizeId(active) === normalizeId(item.id);
            const hoverClassName = item.isDestructive
              ? "hover:bg-red-50"
              : "hover:bg-[#E7F6EC]";
            const itemClassName = `${isActive ? "bg-[#E7F6EC] text-[#04907E]" : ""} flex items-center gap-2 w-full p-2 rounded-xl ${hoverClassName} transition-all group`;
            const itemContent = (
              <>
                <div
                  className={`w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center shrink-0 ${item.isDestructive ? "text-[#D32F2F] bg-red-50" : "text-[#04907E]"}`}
                >
                  {item.icon}
                </div>
                <span
                  className={`text-[14px] font-[500] ${isActive ? (item.isDestructive ? "text-[#D32F2F] font-bold" : "text-[#04907E] font-bold") : item.isDestructive ? "text-[#D32F2F]" : "text-[#131313]"}`}
                >
                  {item.label}
                </span>
              </>
            );

            if (item.id === "profile/logout") {
              return (
                <button
                  type="button"
                  key={idx}
                  onClick={handleLogoutSelect}
                  className={`${itemClassName} text-left`}
                >
                  {itemContent}
                </button>
              );
            }

            return (
              <Link
                href={`/${subdomain}/${item.id.replace(/^\//, "")}`}
                key={idx}
                className={itemClassName}
              >
                {itemContent}
              </Link>
            );
          })}
        </div>
      </div>
      <LogoutConfirmationModal
        open={isLogoutModalOpen}
        onOpenChange={setIsLogoutModalOpen}
        onConfirm={confirmLogout}
      />
    </>
  );
};

export default ProfileDropdown;
