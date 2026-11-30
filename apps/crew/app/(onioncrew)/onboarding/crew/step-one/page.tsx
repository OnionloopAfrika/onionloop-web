"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import Card from "@/components/card";
import OnboardingShell from "../../onboarding-shell";
import { ONBOARDING_STEPS } from "../../onboarding-steps";
import FormTitle from "../../form-title";
import WhatYouNeed from "./what-you-need";
import { useRouter } from "next/navigation";

const businessTypes = [
  {
    id: "business-name",
    title: "Business Name",
    details: [
      "Enterprise, sole proprietorship, or partnership",
      "Has a BN number",
    ],
  },
  {
    id: "private-limited",
    title: "Private Limited Company",
    details: ["Ends in “Ltd”", "Has an RC number"],
  },
  {
    id: "public-limited",
    title: "Public Limited Company",
    details: ["Ends in “Plc”", "Has an RC number"],
  },
] as const;

const businessTypeTitles: Record<(typeof businessTypes)[number]["id"], string> =
  {
    "business-name": "Business Name",
    "private-limited": "Private Limited Company",
    "public-limited": "Public Limited Company",
  };

export default function StepOnePage() {
  const [selectedHow, setSelectedHow] = useState(false);

  const [selectedBusinessType, setSelectedBusinessType] =
    useState<(typeof businessTypes)[number]["id"]>("business-name");
  const selectedType = businessTypes.find(
    (businessType) => businessType.id === selectedBusinessType,
  );

  return (
    <OnboardingShell steps={ONBOARDING_STEPS} stepNumber={1}>
      {selectedHow ? (
        <WhatYouNeed businessType={businessTypeTitles[selectedBusinessType]} />
      ) : (
        <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
          <FormTitle
            title=" How Is Your Business Registered With CAC?"
            description="  This tells us which documents to ask for, so you don’t upload
            anything you don’t need."
          />

          <div
            role="radiogroup"
            aria-label="How your business is registered with CAC"
            className="space-y-[14px]"
          >
            {businessTypes.map((businessType) => {
              const isSelected = selectedBusinessType === businessType.id;

              return (
                <label key={businessType.id} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="business-registration"
                    value={businessType.id}
                    checked={isSelected}
                    onChange={() => setSelectedBusinessType(businessType.id)}
                    className="peer sr-only"
                  />
                  <Card className="relative min-h-[118px] !rounded-[12px]  !p-[16px] !pr-[52px] transition-shadow peer-focus-visible:ring-2 peer-focus-visible:ring-[#04907E]">
                    <h2 className="text-[14px] font-[500] leading-[20px] text-[#363636]">
                      {businessType.title}
                    </h2>
                    <ul className="mt-[16px] list-disc space-y-[6px] pl-[18px] text-[12px] leading-[18px] text-[#6C6C6C]">
                      {businessType.details.map((detail) => (
                        <li className="font-[400]" key={detail}>
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <span
                      aria-hidden="true"
                      className={`absolute right-[18px] top-1/2 flex h-[20px] w-[20px] -translate-y-1/2 items-center justify-center rounded-full ${
                        isSelected
                          ? "bg-[#04907E] text-white"
                          : "border border-[#C7C7C7] bg-white"
                      }`}
                    >
                      {isSelected && (
                        <svg
                          className="h-[14px] w-[14px]"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="m3.5 8 3 3 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  </Card>
                </label>
              );
            })}
          </div>

          <Button
            onClick={() => setSelectedHow(true)}
            type="button"
            size="md"
            className="mt-[48px] !h-[48px] !w-full !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600]"
          >
            Continue with {selectedType?.title.toLowerCase()}
          </Button>

          <p className="mt-[32px] text-center text-[12px] font-[400] leading-[18px] text-[#6C6C6C]">
            We only use your details to verify your business as required by
            Nigerian financial regulations.
          </p>
        </div>
      )}
    </OnboardingShell>
  );
}
