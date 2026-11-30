"use client";

import { CONTACT_GRID } from "@/lib/mockdata/contact-and-support";
import { ProfileHeader } from "../profile-header";
import { useRouter } from "next/navigation";
import Card from "../card";

export function ContactSupport() {
  const router = useRouter();
  return (
    <Card className="space-y-10 p-6 rounded-xl ">
      <ProfileHeader
        title="Contact Support"
        subtitle="We're here to help — reach us anytime"
        className="border-b border-b-[#C7C7C7]"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {CONTACT_GRID.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              onClick={() => router.push(item.url || "")}
              key={item.title}
              className="flex flex-col gap-6 items-center justify-center p-4 radius-[6px] min-h-49 cursor-pointer"
            >
              <div className="w-10 h-10 flex justify-center items-center bg-[#E7F6EC] rounded-lg">
                <Icon className="w-6 h-6 text-[#04907E]" />
              </div>

              <div className="text-center">
                <p className="font-semibold text-[20px] text-[#000000]">
                  {item.title}
                </p>
                <p className="font-normal text-[14px] text-[#6C6C6C]">
                  {item.subtitle}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </Card>
  );
}
