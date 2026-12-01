"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import Card from "@/components/card";
import { OnionCrewIcon, OnionMegaIcon } from "@/components/icons/svgs";
import { useRouter } from "next/navigation";

type AccountPlan = "onioncrew" | "onionmega";

const plans: {
  id: AccountPlan;
  name: string;
  description: string;
  benefits: string[];
}[] = [
  {
    id: "onioncrew",
    name: "OnionCrew",
    description:
      "For a single shop, restaurant, mini mart or bukka run by an owner with staff.",
    benefits: ["One business location", "Add your staff after approval"],
  },
  {
    id: "onionmega",
    name: "OnionMega",
    description:
      "For supermarkets, malls, and larger companies operating across several branches",
    benefits: [
      "Multiple locations and branches",
      "Add your branches and branch manager after approval",
    ],
  },
];

function PlanIcon({ plan }: { plan: AccountPlan }) {
  return (
    <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[6px] border border-[#F0F0F0] text-[#04907E]">
      {plan === "onioncrew" ? <OnionCrewIcon /> : <OnionMegaIcon />}
    </span>
  );
}

export default function OnboardingPage() {
  const [selectedPlan, setSelectedPlan] = useState<AccountPlan>("onioncrew");
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-transparent px-4 py-8">
      <div className="w-full max-w-[650px] rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
        <header className="mb-[32px] space-y-[12px] text-center">
          <h1 className="text-[24px] font-[700] leading-tight text-[#04907E]">
            Set Up Your Business Account
          </h1>
          <p className="text-[16px] font-[400] text-[#363636]">
            Choose the plan that matches how your business run.
          </p>
        </header>

        <div
          role="radiogroup"
          aria-label="Choose a business plan"
          className="space-y-[22px]"
        >
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.id;

            return (
              <label key={plan.id} className="block cursor-pointer">
                <input
                  type="radio"
                  name="business-plan"
                  value={plan.id}
                  checked={isSelected}
                  onChange={() => setSelectedPlan(plan.id)}
                  className="peer sr-only"
                />
                <Card className="relative min-h-[144px]  !p-[16px] !pr-[52px] transition-shadow peer-focus-visible:ring-2 peer-focus-visible:ring-[#04907E]">
                  <div className="flex items-start gap-[8px]">
                    <PlanIcon plan={plan.id} />
                    <div className="min-w-0">
                      <h2 className="text-[14px] font-[500] leading-[20px] text-[#363636]">
                        {plan.name}
                      </h2>
                      <p className="mt-[8px] font-[400] text-[12px] leading-[18px] text-[#6C6C6C]">
                        {plan.description}
                      </p>
                      <ul className="mt-[16px] list-disc space-y-[6px] pl-[18px] text-[12px] leading-[18px] text-[#6C6C6C]">
                        {plan.benefits.map((benefit) => (
                          <li
                            className="font-[400] text-[12px] text-[#6C6C6C]"
                            key={benefit}
                          >
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`absolute right-[18px]  top-1/2 flex h-[24px] w-[24px] -translate-y-1/2 items-center justify-center rounded-full ${
                      isSelected
                        ? "bg-[#04907E] text-white"
                        : "border border-[#C7C7C7] bg-white"
                    }`}
                  >
                    {isSelected && (
                      <svg
                        className="h-[20px] w-[20px]"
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
          onClick={() => router.push("/onboarding/crew/step-one")}
          type="button"
          size="md"
          className="mt-[48px] !h-[48px] !w-full !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600]"
        >
          Continue with {selectedPlan}
        </Button>

        <p className="mt-[32px] text-center font-[400] text-[12px] leading-[18px] text-[#6C6C6C]">
          We only use your details to verify your business as required by
          Nigerian financial regulations.
        </p>
      </div>
    </main>
  );
}
