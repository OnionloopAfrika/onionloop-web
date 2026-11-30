"use client";

import { useState } from "react";
import { TickIcon } from "@/components/icons/svgs";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import FormTitle from "../../form-title";
import OnboardingShell from "../../onboarding-shell";
import { ONBOARDING_STEPS } from "../../onboarding-steps";
import { useRouter } from "next/navigation";
import SendMoneyOut from "./send-money-out";

const stateOptions = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
].map((state) => ({ value: state, label: state }));

function VerificationItem({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-[6px] text-[12px] leading-[18px] text-[#363636]">
      <TickIcon className="h-[14px] w-[14px]" color="#04802E" />

      <p className="font-[500] text-[12px] text-[#363636]">{label}</p>
    </span>
  );
}

export default function StepFivePage() {
  const [state, setState] = useState("Lagos");
  const [moneyOut, setMoneyOut] = useState(false);

  return (
    <OnboardingShell steps={ONBOARDING_STEPS} stepNumber={5}>
      {moneyOut ? (
        <SendMoneyOut />
      ) : (
        <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
          <FormTitle
            title="Verify the business owner"
            description="The owners of a Business Name are the people registered with CAC as its proprietors or partners. We found one on your record."
            headerClassName="!mb-[28px]"
          />

          <section
            aria-label="Verified business owner"
            className="flex flex-col gap-[16px] rounded-[12px] border border-[#C7C7C7] bg-[#F7F7F7] p-[16px] sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-[12px]">
              <span
                aria-hidden="true"
                className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#C4E5E199] text-[14px] font-[500] text-[#024E44]"
              >
                BO
              </span>
              <div className="min-w-0 space-y-[8px]">
                <h2 className="truncate text-[12px] font-[600] leading-[18px] text-[#363636]">
                  Business Owner
                </h2>
                <p className="text-[10px] font-[500] leading-[16px] text-[#6C6C6C]">
                  Sole proprietor
                </p>
                <div className="mt-[8px] flex flex-wrap gap-x-[24px] gap-y-[4px]">
                  <VerificationItem label="ID" />
                  <VerificationItem label="BVN" />
                  <VerificationItem label="Business Address" />
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-[24px] self-end sm:self-center">
              <Badge
                variant="completed"
                className="!min-h-0 !gap-[5px] !rounded-none !bg-transparent !px-0 !py-0 !text-[12px]"
              >
                <TickIcon className="h-[14px] w-[14px]" color="#04802E" />
                <span className="font-[600] text-[12px] text-[#04802E]">
                  verified
                </span>
              </Badge>
              <button
                type="button"
                className="text-[12px] font-[600] text-[#024E44] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
              >
                <span className="font-[600] text-[12px] text-[#04802E]">
                  View details
                </span>
              </button>
            </div>
          </section>

          <div className="mt-[24px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
            <Input
              label="Business address number and street"
              placeholder="e.g. Bode Thomas Street"
            />
            <Input label="City/Town" placeholder="Enter city or town" />
            <Select
              label="State"
              options={stateOptions}
              value={state}
              onValueChange={setState}
              className="!h-[48px] !w-full !rounded-[6px] !border-[#C7C7C7] !text-[#363636]"
            />
          </div>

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
              onClick={() => setMoneyOut(true)}
              type="button"
              size="md"
              className="!h-[52px] !w-full !rounded-[6px] !bg-[#00574D] !text-[14px] !font-[600]"
            >
              Continue
            </Button>
          </div>
        </div>
      )}
    </OnboardingShell>
  );
}
