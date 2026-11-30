"use client";

import { useState } from "react";
import { TickIcon } from "@/components/icons/svgs";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import FormTitle from "../../form-title";
import { useRouter } from "next/navigation";

type ApprovalMode = "either-partner" | "both-partners";

const partners = [
  { initials: "TA", name: "Temitope Adeyemi", role: "Partner (You)" },
  { initials: "KO", name: "Kunle Okafor", role: "Partner" },
];

const approvalOptions: {
  id: ApprovalMode;
  title: string;
  description: string;
}[] = [
  {
    id: "either-partner",
    title: "Either partner can approve alone",
    description:
      "Faster. One partner can send money without waiting for the other.",
  },
  {
    id: "both-partners",
    title: "Both partners must approve",
    description:
      "Safer. Every transfer or withdrawal needs a second approval in the app.",
  },
];

function VerifiedStatus() {
  return (
    <Badge
      variant="completed"
      className="!min-h-0 !gap-[5px] !rounded-none !bg-transparent !px-0 !py-0 !text-[12px]"
    >
      <TickIcon className="h-[14px] w-[14px]" color="#04802E" />
      <span className="font-[600] text-[12px] text-[#04802E]">verified</span>
    </Badge>
  );
}

export default function SendMoneyOut() {
  const [approvalMode, setApprovalMode] =
    useState<ApprovalMode>("both-partners");

  const router = useRouter();

  return (
    <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
      <FormTitle
        title="Who can send money out of this account?"
        description="Mama Tee’s Kitchen has 2 partners on its CAC record. Customer payments always come straight into the business account. This only decides who can make transfers, withdrawals and account changes."
        headerClassName="!mb-[28px]"
      />

      <h2 className="mb-[16px] text-[14px] font-[600] uppercase leading-[18px] text-[#363636]">
        Your partners
      </h2>

      <div className="space-y-[16px]">
        {partners.map((partner) => (
          <section
            key={partner.initials}
            aria-label={partner.name}
            className="flex min-h-[72px] items-center gap-[12px] rounded-[8px] border border-[#C7C7C7] bg-[#F7F7F7] px-[16px] py-[12px]"
          >
            <span
              aria-hidden="true"
              className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#C4E5E1] text-[14px] font-[500] text-[#024E44]"
            >
              {partner.initials}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-[13px] font-[600] leading-[18px] text-[#363636]">
                {partner.name}
              </h3>
              <p className="text-[11px] leading-[16px] text-[#6C6C6C]">
                {partner.role}
              </p>
            </div>
            <VerifiedStatus />
          </section>
        ))}
      </div>

      <fieldset className="mt-[24px] space-y-[12px]">
        <legend className="mb-[16px] text-[14px] font-[600] leading-[20px] text-[#131313]">
          How should money going out be approved?
        </legend>

        {approvalOptions.map((option) => {
          const isSelected = approvalMode === option.id;

          return (
            <label
              key={option.id}
              className={`flex min-h-[70px] cursor-pointer items-center gap-[12px] rounded-[8px] border px-[16px] py-[12px] transition-colors focus-within:ring-2 focus-within:ring-[#04907E]/20 ${
                isSelected
                  ? "border-[#008577] bg-[#E7F6EC]"
                  : "border-[#C7C7C7] bg-[#F7F7F7]"
              }`}
            >
              <input
                type="radio"
                name="money-approval"
                value={option.id}
                checked={isSelected}
                onChange={() => setApprovalMode(option.id)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border ${
                  isSelected
                    ? "border-[#00574D] bg-[#00574D]"
                    : "border-[#8A8A8A] bg-transparent"
                }`}
              >
                {isSelected && (
                  <span className="h-[7px] w-[7px] rounded-full bg-white" />
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-[12px] font-[600] leading-[18px] text-[#363636]">
                  {option.title}
                </span>
                <span className="block text-[10px] leading-[15px] text-[#6C6C6C]">
                  {option.description}
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>

      <p className="mt-[24px] text-[12px] font-[400] leading-[18px] text-[#363636]">
        You can change this later, but both partners will need to agree to the
        change.
      </p>

      <div className="mt-[40px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
        <Button
          type="button"
          variant="secondary"
          size="md"
          className="!h-[52px] !w-full !rounded-[6px] !text-[14px]"
        >
          Back
        </Button>
        <Button
          onClick={() => router.push("/onboarding/crew/step-six")}
          type="button"
          size="md"
          className="!h-[52px] !w-full !rounded-[6px] !bg-[#00574D] !text-[14px] !font-[600]"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
