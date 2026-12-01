"use client";

import Card from "../card";
import { ProfileHeader } from "../profile-header";
import Badge from "../ui/badge";
import Button from "../ui/button";
import { useRouter } from "next/navigation";

export function Billing() {
  const router = useRouter();
  return (
    <Card className="space-y-10 p-6 rounded-xl ">
      <ProfileHeader
        title="Billing & Plan"
        subtitle="Your current subscription"
        className="border-b border-b-[#C7C7C7]"
      />

      <div className="space-y-6">
        <div className="p-5 rounded-sm bg-[#E7F6EC] flex justify-between items-center">
          <div className="space-y-1">
            <p className="font-semibold text-[16px] text-[#04802E]">
              Business Plan
            </p>
            <p className="font-normal text-[14px] text-[#6C6C6C]">
              Up to 15 staff · Unlimited inventory · Priority support
            </p>
          </div>
          <div className="space-y-1.25">
            <p className="font-medium text-[14px] text-[#131313]">#15,000/mo</p>

            <Badge variant="support_resolved"> Active</Badge>
          </div>
        </div>

        <div className="flex  ">
          <div className="flex gap-2.5">
            <Button
              variant="outline"
              size="md"
              onClick={() =>
                router.push("/crew/profile/account-settings/manage-billing")
              }
            >
              Manage Billing
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() =>
                router.push("/crew/profile/account-settings/upgrade-plan")
              }
            >
              Upgrade Plan
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
