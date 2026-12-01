"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { OnboardingProgressIcon, TickIcon } from "@/components/icons/svgs";
import type { OnboardingStep } from "./onboarding-steps";

interface OnboardingShellProps {
  steps: OnboardingStep[];
  stepNumber: number;
  children: ReactNode;
}

export default function OnboardingShell({
  steps,
  stepNumber: activeStepNumber,
  children,
}: OnboardingShellProps) {
  return (
    <main className="px-6 pb-12 pt-[32px] sm:px-10 lg:px-6 lg:pt-[56px]">
      <div className="mx-auto grid w-full grid-cols-1 items-start gap-y-[24px] lg:w-[90%] lg:grid-cols-[260px_minmax(0,100%)] lg:gap-x-[55px]">
        <aside
          aria-label="Onboarding progress"
          className="w-full lg:sticky lg:top-[124px]"
        >
          <h2 className="mb-[12px] text-[12px] font-[600] uppercase leading-[16px] text-[#6C6C6C] lg:mb-[22px]">
            Step {activeStepNumber} of {steps.length}
          </h2>

          <ol className="flex w-full items-start lg:block">
            {steps.map((step, index) => {
              const stepNumber = index + 1;
              const isCurrent = stepNumber === activeStepNumber;
              const isPast = stepNumber < activeStepNumber;

              return (
                <li
                  key={stepNumber}
                  className="relative flex min-w-0 flex-1 flex-col items-center lg:block lg:min-h-[65px] lg:flex-none"
                >
                  <Link
                    href={step.href}
                    aria-current={isCurrent ? "step" : undefined}
                    className="relative z-10 flex w-full flex-col items-center gap-[5px] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E] lg:min-h-[65px] lg:flex-row lg:items-start lg:gap-[16px] lg:text-left"
                  >
                    <span
                      className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full border text-[13px] font-[500] lg:h-[40px] lg:w-[40px] lg:text-[16px] ${
                        isPast
                          ? "border-[#04802E] bg-[#04802E] text-white"
                          : isCurrent
                            ? "border-[#009688] bg-[#009688] text-white"
                            : "border-[#A8A8A8] bg-white text-[#6C6C6C]"
                      }`}
                    >
                      {isPast ? (
                        <TickIcon
                          className="h-[12px] w-[12px] lg:h-[14px] lg:w-[14px]"
                          color="white"
                        />
                      ) : (
                        stepNumber
                      )}
                    </span>
                    <span className="flex min-h-[24px] min-w-0 flex-col items-center pt-[1px] text-[9px] font-[600] leading-[11px] lg:min-h-0 lg:items-start lg:space-y-[4px] lg:pt-[2px] lg:text-[14px] lg:leading-normal">
                      <span
                        className={` leading-[16px] ${
                          isPast
                            ? "text-[#04802E]"
                            : isCurrent
                              ? "text-[#009688]"
                              : "text-[#6C6C6C]"
                        }`}
                      >
                        {step.title}
                      </span>
                      <span className="hidden text-[12px] font-[400] leading-[16px] text-[#6C6C6C] lg:block">
                        {step.description}
                      </span>
                    </span>
                  </Link>
                  {index < steps.length - 1 && (
                    <>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-[19px] top-[40px] z-0 hidden h-[25px] w-px lg:block ${
                          isPast || isCurrent
                            ? "bg-[#04907E]"
                            : "bg-[#A8A8A8]"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-1/2 top-[15px] z-0 h-px w-full lg:hidden ${
                          isPast || isCurrent
                            ? "bg-[#04907E]"
                            : "bg-[#A8A8A8]"
                        }`}
                      />
                    </>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="mt-[8px] flex items-start gap-[8px] rounded-[3px] bg-[#E7F6EC] px-[12px] py-[12px] text-[11px] leading-[16px] text-[#131313]">
            <OnboardingProgressIcon className="mt-[1px] h-[14px] w-[14px] shrink-0" />
            <span>
              Your progress saves as you go. Come back anytime with{" "}
              <strong className="font-[600]">Save and Exit.</strong>
            </span>
          </div>
        </aside>

        <section className="flex-1">{children}</section>
      </div>
    </main>
  );
}
