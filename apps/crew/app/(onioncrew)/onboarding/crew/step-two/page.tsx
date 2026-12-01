"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import FormTitle from "../../form-title";
import OnboardingShell from "../../onboarding-shell";
import { ONBOARDING_STEPS } from "../../onboarding-steps";
import { useRouter } from "next/navigation";

const cacDetails = [
  { label: "Business name", value: "Onionloop Example Ventures", wide: true },
  { label: "Owner", value: "Registered Owner" },
  { label: "Business Type", value: "Sole Proprietor" },
  { label: "Business Address", value: "Plot 1, Example Road, Lagos" },
  { label: "Date Registered", value: "2 August 2022" },
  { label: "Phone Number", value: "0800 000 0000" },
];

export default function StepTwoPage() {
  const [taxIdentificationNumber, setTaxIdentificationNumber] = useState("");
  const hasTaxIdentificationNumber = taxIdentificationNumber.trim().length > 0;

  const router = useRouter();

  return (
    <OnboardingShell steps={ONBOARDING_STEPS} stepNumber={2}>
      <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
        <FormTitle
          title="Tell Us About Your Business"
          description="We will check your BN number with CAC and fill in the rest for you."
        />

        <div className="space-y-[20px]">
          <Input
            id="business-number"
            label="BN Number"
            name="businessNumber"
            placeholder="3456789"
            inputMode="numeric"
          />

          <div>
            <Input
              id="tax-identification-number"
              label="Tax Identification Number"
              name="taxIdentificationNumber"
              placeholder="12345678-0002"
              value={taxIdentificationNumber}
              onChange={(event) =>
                setTaxIdentificationNumber(event.target.value)
              }
            />
            <p className="mt-[8px] text-[12px] leading-[18px] text-[#6C6C6C]">
              You’ll find it on your registration certificate.
            </p>
          </div>
        </div>

        {hasTaxIdentificationNumber && (
          <section
            aria-live="polite"
            aria-label="Business information found on CAC"
            className="mt-[48px] rounded-[6px] bg-[#E7F6EC] p-[16px]"
          >
            <h2 className="mb-[18px] flex items-center gap-[4px] text-[12px] font-[600] leading-[20px] text-[#04802E]">
              <svg
                aria-hidden="true"
                className="h-[14px] w-[14px]"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M8 1.5 9.8 3l2.4.1.7 2.3 1.8 1.6-.9 2.2.3 2.4-2.2 1-1.3 2-2.3-.6-2.3.6-1.3-2-2.2-1 .3-2.4-.9-2.2 1.8-1.6.7-2.3L7 3 8 1.5Z"
                  fill="currentColor"
                />
                <path
                  d="m5.4 8.2 1.7 1.7 3.6-3.6"
                  stroke="white"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Found on CAC
            </h2>

            <dl className="grid grid-cols-1 gap-x-[24px] gap-y-[16px] sm:grid-cols-2">
              {cacDetails.map((detail) => (
                <div
                  key={detail.label}
                  className={detail.wide ? "sm:col-span-2" : undefined}
                >
                  <dt className="text-[12px] mb-[2px] leading-[18px] font-[600] text-[#363636]">
                    {detail.label}
                  </dt>
                  <dd className="text-[12px] font-[400] leading-[18px] text-[#363636]">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <Button
          onClick={() => router.push("/onboarding/crew/step-three")}
          type="button"
          size="md"
          className="mt-[48px] !h-[48px] !w-full !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600]"
        >
          Continue
        </Button>

        <p className="mt-[32px] text-center text-[12px] font-[400] leading-[18px] text-[#6C6C6C]">
          We only use your details to verify your business as required by
          Nigerian financial regulations.
        </p>
      </div>
    </OnboardingShell>
  );
}
