"use client";

import { useState } from "react";
import { CautionIcon, CloseIcon, PlusIcon } from "@/components/icons/svgs";
import Button from "@/components/ui/button";
import FormTitle from "../../form-title";
import OnboardingShell from "../../onboarding-shell";
import { ONBOARDING_STEPS } from "../../onboarding-steps";
import Badge from "@/components/ui/badge";
import AddPartnerModal from "./add-partner-modal";
import VerifyYourIdentity from "./verify-your-identity";

export default function StepFourPage() {
  const [showNotice, setShowNotice] = useState(true);
  const [showPartnerModal, setShowPartnerModal] = useState(false);
  const [partners, setPartners] = useState<string[]>([]);
  const [verifyIdentity, setVerifyIdentity] = useState(false);

  return (
    <OnboardingShell steps={ONBOARDING_STEPS} stepNumber={4}>
      {verifyIdentity ? (
        <VerifyYourIdentity
          ownerName="Business Owner"
          ownerType="Sole proprietor"
          onBack={() => setVerifyIdentity(false)}
        />
      ) : (
        <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
          <FormTitle
            title="Verify the Business Owner"
            description={
              <>
                The owners of a Business Name are the people registered with CAC
                as its proprietors or partners. We found one on your record.
              </>
            }
          />

          {showNotice && (
            <aside className="mb-[40px] flex min-h-[60px] items-center gap-[12px] rounded-[5px] border border-[#F2A100] border-l-[5px] bg-[#FFF6E7] px-[16px] py-[12px] text-[#D98500]">
              <CautionIcon className="h-[18px] w-[18px] shrink-0" />
              <p className="flex-1 text-[14px] font-[600] leading-[18px] text-[#DD900D]">
                This is not for staff. You’ll add the people who work with you
                after your account is approved.
              </p>
              <span aria-hidden="true" className="h-[28px] w-px bg-[#F6DEB7]" />
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                aria-label="Dismiss notice"
                className="flex h-[28px] w-[28px] shrink-0 items-center justify-center text-[#D98500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D98500]"
              >
                <CloseIcon className="h-[16px] w-[16px]" />
              </button>
            </aside>
          )}

          <section
            aria-label="Business owner"
            className="flex flex-col gap-[14px] rounded-[6px] border border-[#C7C7C7] bg-[#F7F7F7] p-[16px] sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#D6F0DF] text-[14px] font-[600] text-[#024E44]"
              >
                BO
              </span>
              <div className="min-w-0 space-y-[6px]">
                <h2 className="truncate text-[14px] font-[500] leading-[20px] text-[#363636]">
                  Business Owner
                </h2>
                <p className="text-[12px] font-[400] leading-[18px] text-[#6C6C6C]">
                  Sole proprietor
                </p>
              </div>
            </div>

            <Badge variant="technical"> Not started</Badge>

            <Button
              onClick={() => setVerifyIdentity(true)}
              type="button"
              size="md"
              className="!h-[42px] !w-full !rounded-[7px] !bg-[#04907E] !px-[14px] !py-0 !text-[13px] !font-[600] sm:!w-auto"
            >
              Verify now
            </Button>
          </section>

          {partners.map((partner, index) => (
            <section
              key={`${partner}-${index}`}
              aria-label={`Partner ${index + 1}`}
              className="mt-[16px] flex flex-col gap-[14px] rounded-[6px] border border-[#C7C7C7] bg-[#F7F7F7] p-[16px] sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-[10px]">
                <span
                  aria-hidden="true"
                  className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#D6F0DF] text-[14px] font-[600] text-[#024E44]"
                >
                  {partner
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")
                    .toUpperCase()}
                </span>
                <div className="min-w-0 space-y-[6px]">
                  <h2 className="truncate text-[14px] font-[500] leading-[20px] text-[#363636]">
                    {partner}
                  </h2>
                  <p className="text-[12px] font-[400] leading-[18px] text-[#6C6C6C]">
                    Partner
                  </p>
                </div>
              </div>
              <Badge variant="technical">Not started</Badge>
              <Button
                type="button"
                size="md"
                className="!h-[42px] !w-full !rounded-[7px] !bg-[#04907E] !px-[14px] !py-0 !text-[13px] !font-[600] sm:!w-auto"
              >
                Verify now
              </Button>
            </section>
          ))}

          <p className="mt-[24px] text-[12px] leading-[18px] text-[#363636] font-[400]">
            As the owner, you’re also recorded as the business’s beneficial
            owner. You won’t be asked for these details again.
          </p>

          <button
            type="button"
            onClick={() => setShowPartnerModal(true)}
            className="mt-[12px] inline-flex h-[38px] items-center gap-[8px] rounded-[8px] border border-[#C7C7C7] bg-white px-[12px] text-[14px] font-[500] text-[#363636] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          >
            <PlusIcon className="h-[16px] w-[16px]" />
            Add a Partner
          </button>

          <div className="mt-[64px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <Button
              type="button"
              variant="secondary"
              size="md"
              className="!h-[52px] !w-full !rounded-[6px] !text-[14px]"
            >
              Back
            </Button>
            <Button
              onClick={() => setVerifyIdentity(true)}
              type="button"
              size="md"
              className="!h-[52px] !w-full !rounded-[6px] !bg-[#00574D] !text-[14px] !font-[600]"
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {showPartnerModal && (
        <AddPartnerModal
          isOpen={showPartnerModal}
          onClose={() => setShowPartnerModal(false)}
          onAddPartner={(partner) =>
            setPartners((currentPartners) => [...currentPartners, partner])
          }
        />
      )}
    </OnboardingShell>
  );
}
