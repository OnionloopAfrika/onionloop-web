"use client";

import Link from "next/link";
import { OnionloopIcon } from "@/components/icons/svgs";

export default function CrewNavbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[100px] w-full items-center justify-between border-b border-[#F0F0F0] bg-white px-6 shadow-[0_4px_8px_rgba(0,0,0,0.08)] sm:px-10">
      <div className="flex items-center gap-[92px]">
        <OnionloopIcon />
      </div>
      <Link
        href="/crew/profile/help-and-support"
        className="text-[14px] font-[600] text-[#6C6C6C] hover:text-[#024E44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
      >
        Need help?
      </Link>
    </header>
  );
}
