"use client";

import { useState } from "react";
import { TimerIcon } from "@/components/icons/svgs";
import Button from "@/components/ui/button";
import OTPInput from "@/components/ui/otp-input";
import FormTitle from "../../form-title";
import { useRouter } from "next/navigation";

export default function BvnCodePage() {
  const router = useRouter();

  const [code, setCode] = useState("");
  const isComplete = code.length === 6;

  return (
    <main className="flex min-h-[calc(100vh-100px)] items-center justify-center px-4 py-8">
      <section className="min-h-[438px] w-full max-w-[612px] rounded-[16px] bg-white px-5 py-[44px] shadow-sm sm:px-[40px]">
        <FormTitle
          title="Enter the code we sent you"
          description="We sent a 6-digit code to the phone number linked to your BVN, 0802****89."
          headerClassName="!mb-[38px] !space-y-[12px]"
          descriptionClassName="mx-auto max-w-[470px]"
        />

        <div className="flex justify-center">
          <OTPInput
            value={code}
            onChange={setCode}
            label=""
            autoFocus
            containerClassName="!gap-[22px] max-[440px]:!gap-2"
            inputClassName="max-[440px]:!w-10"
          />
        </div>

        <div className="mt-[12px] flex items-center justify-center gap-[6px] text-[12px] leading-[18px]">
          <TimerIcon
            color="#6B7280"
            className="h-[16px] w-[16px] text-[#6B7280]"
          />
          <span className="text-[#363636] font-[500] text-[12px]">
            Didn’t receive code?
          </span>
          <button
            type="button"
            className="font-[500] text-[#024E44] text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          >
            Resend Code
          </button>
        </div>

        <p className="mt-[64px] text-center font-[500] text-[12px] leading-[18px] text-[#363636]">
          By continuing, you agreed to Onionloop checking your BVN details with
          NIBSS.
        </p>

        <Button
          onClick={() => router.push("/onboarding/crew/step-five")}
          type="button"
          disabled={!isComplete}
          className={`mt-[16px] !h-[48px] !w-full !rounded-[8px] !text-[14px] !font-[600] !text-white ${
            isComplete ? "!bg-[#00574D]" : "!bg-[#C7C7C7] !opacity-100"
          }`}
        >
          Continue
        </Button>
      </section>
    </main>
  );
}
