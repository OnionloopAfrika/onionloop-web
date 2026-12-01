"use client";

import Image from "next/image";
import { MoreIcon } from "@/components/icons/svgs";
import Badge, { type BadgeVariant } from "@/components/ui/badge";
import Card from "../card";
import { useRouter } from "next/navigation";

export type StaffStatus = "Active" | "Deactivated" | "On leave";

export interface StaffGridItem {
  id: string;
  name: string;
  role: string;
  status: StaffStatus;
  salesToday: number | string;
}

const statusVariants: Record<StaffStatus, BadgeVariant> = {
  Active: "staff_active",
  Deactivated: "deactivated",
  "On leave": "staff_on_leave",
};

const statusDotStyles: Record<StaffStatus, string> = {
  Active: "bg-[#04802E]",
  Deactivated: "bg-[#98A2B3]",
  "On leave": "bg-[#DD900D]",
};

export default function StaffGrid({ staff }: { staff: StaffGridItem[] }) {
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 gap-[16px] p-[16px] sm:grid-cols-2 lg:grid-cols-3">
      {staff.length > 0 ? (
        staff.map((member) => (
          <Card
            key={member.id}
            className="flex min-h-[212px] flex-col rounded-[8px]  p-[16px]"
          >
            <div className="flex items-start gap-[12px]">
              <div className="relative h-[40px] w-[40px] shrink-0">
                <Image
                  src="/icons/avatar.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-[40px] w-[40px] rounded-full object-cover"
                />
                <span
                  className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white ${statusDotStyles[member.status]}`}
                />
              </div>
              <div className="min-w-0 flex-1 pt-[2px]">
                <p className="truncate text-[12px] font-[600] text-[#131313]">
                  {member.name}
                </p>
                <p className="mt-[4px] font-[400] truncate text-[10px] text-[#6C6C6C]">
                  {member.role}
                </p>
              </div>
              <span aria-hidden="true">
                <MoreIcon className="h-[20px] w-[20px] shrink-0 text-[#A8A8A8]" />
              </span>
            </div>

            <div className="mt-[14px] flex min-h-[56px] items-center justify-between rounded-[8px] bg-[#F7F7F7] px-[8px]">
              <div>
                <p className="text-[14px] font-[600] text-[#000000]">
                  {member.salesToday}
                </p>
                <p className="mt-[4px] text-[8px] font-[400] text-[#6C6C6C]">
                  Sales Today
                </p>
              </div>
              <Badge variant={statusVariants[member.status]}>
                {member.status === "On leave" ? "On Leave" : member.status}
              </Badge>
            </div>

            <div className="mt-auto flex justify-end pt-[30px]">
              <button
                onClick={() => router.push(`/crew/staffs/${member.id}`)}
                type="button"
                className="h-[38px] cursor-pointer py-[8px] px-[24px] rounded-[8px] bg-[#04907E] text-[14px] font-[600] text-white"
              >
                View profile
              </button>
            </div>
          </Card>
        ))
      ) : (
        <p className="col-span-full py-[32px] text-center text-[14px] text-[#6C6C6C]">
          No staff match your filters.
        </p>
      )}
    </div>
  );
}
