"use client";

import Header from "@/components/layouts/header";
import ProfileDropdown from "@/components/layouts/profile-dropdown";
import { productNav } from "../layout";

function ProfileLayout({
  active,
  heading,
  subheading,
  children,
}: {
  active: string;
  heading: string;
  subheading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <div className="shrink-0">
        <Header heading={heading} subHeading={subheading} />
      </div>

      <main className="mt-6 flex min-h-0 w-full flex-1 flex-col gap-8 overflow-hidden md:flex-row">
        <div className="w-full shrink-0 md:h-full md:w-[380px]">
          <ProfileDropdown
            businessName="{businessName}"
            userName="{userName}"
            avatarUrl="https://i.pravatar.cc/150?u=12"
            active={active}
            productNav={productNav}
            className="w-full bg-white rounded-lg shadow-sm border border-gray-100 p-4 flex-col items-center hidden md:flex"
          />
        </div>

        <div className="min-h-0 min-w-0 w-full flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

export default ProfileLayout;
