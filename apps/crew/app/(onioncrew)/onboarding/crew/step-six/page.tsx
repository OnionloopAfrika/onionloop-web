"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EditIcon, TickIcon } from "@/components/icons/svgs";
import Button from "@/components/ui/button";
import FormTitle from "../../form-title";
import OnboardingShell from "../../onboarding-shell";
import { ONBOARDING_STEPS } from "../../onboarding-steps";

const reviewSections = [
  {
    title: "Plan and Business Type",
    description: "Onion Crew · Business Name",
    editHref: ONBOARDING_STEPS[0].href,
  },
  {
    title: "Business Details",
    description: "Mama Tee’s Kitchen · BN 3456789 · TIN ending 0001",
    editHref: ONBOARDING_STEPS[1].href,
  },
  {
    title: "Business Owner",
    description: "Business Owner, Verified",
    editHref: ONBOARDING_STEPS[3].href,
  },
  {
    title: "Documents",
    description: "3 of 3 uploaded",
    editHref: ONBOARDING_STEPS[2].href,
  },
];

function ReviewSection({
  title,
  description,
  editHref,
}: (typeof reviewSections)[number]) {
  return (
    <div className="flex min-w-0 items-center gap-[12px] border-b border-[#C7C7C7] p-[12px] ">
      <span
        aria-hidden="true"
        className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#C4E5E1]"
      >
        <TickIcon className="h-[14px] w-[14px]" color="#024E44" />
      </span>
      <div className="min-w-0 flex-1 space-y-[8px]">
        <h2 className="text-[12px] font-[600] leading-[18px] text-[#363636]">
          {title}
        </h2>
        <p className="truncate text-[10px] leading-[16px] text-[#6C6C6C]">
          {description}
        </p>
      </div>
      <Link
        href={editHref}
        aria-label={`Edit ${title}`}
        className="shrink-0 text-[#04907E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
      >
        <EditIcon className="h-[18px] w-[18px]" />
      </Link>
    </div>
  );
}

function ConsentCheckbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-[8px] text-[12px] leading-[18px] text-[#363636] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#04907E]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-[2px] flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full ${
          checked ? "bg-[#04907E]" : "border border-[#8A8A8A] bg-white"
        }`}
      >
        {checked && <TickIcon className="h-[8px] w-[9px]" color="white" />}
      </span>
      <span>{children}</span>
    </label>
  );
}

export default function StepSixPage() {
  const router = useRouter();
  const [confirmInformation, setConfirmInformation] = useState(false);
  const [agreeToChecks, setAgreeToChecks] = useState(false);
  const canSubmit = confirmInformation && agreeToChecks;

  return (
    <OnboardingShell steps={ONBOARDING_STEPS} stepNumber={6}>
      <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
        <FormTitle
          title="Review and Submit"
          description="Check everything once more. You can’t edit your details while we review them."
          headerClassName="!mb-[28px]"
        />

        <div className="grid grid-cols-1 gap-x-[32px] md:grid-cols-2">
          {reviewSections.map((section) => (
            <ReviewSection key={section.title} {...section} />
          ))}
        </div>

        <div className="mt-[32px] space-y-[16px] rounded-[8px] bg-[#E7F6EC] p-[16px]  shadow-sm">
          <ConsentCheckbox
            checked={confirmInformation}
            onChange={setConfirmInformation}
          >
            <span className="font-[400] text-[12px] text-[#363636]">
              confirm the information and documents I’ve provided are accurate,
              and that I’m authorized to open this account for Mama Tee’s
              Kitchen.
            </span>
            I
          </ConsentCheckbox>
          <ConsentCheckbox checked={agreeToChecks} onChange={setAgreeToChecks}>
            <span className="font-[400] text-[12px] text-[#363636]"></span> I
            agree to Onionloop’s Terms and Privacy Policy, and to verification
            checks with CAC, NIBSS and tax authorities.
          </ConsentCheckbox>
        </div>

        <div className="mt-[40px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => router.push(ONBOARDING_STEPS[4].href)}
            className="!h-[52px] !w-full !rounded-[6px] !text-[14px]"
          >
            Back
          </Button>
          <Button
            onClick={() =>
              router.push("/onboarding/crew/application-submitted")
            }
            type="button"
            disabled={!canSubmit}
            className={`!h-[52px] !w-full !rounded-[6px] !text-[14px] !font-[600] !text-white ${
              canSubmit ? "!bg-[#00574D]" : "!bg-[#C7C7C7] !opacity-100"
            }`}
          >
            Submit for review
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
}
