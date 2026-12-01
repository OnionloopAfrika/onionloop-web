"use client";

import { useRef, useState, type ChangeEvent } from "react";
import {
  BVNLockIcon,
  ChevronLeftIcon,
  InfoCircleIcon,
  UploadArrowIcon,
} from "@/components/icons/svgs";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import FormTitle from "../../form-title";
import { useRouter } from "next/navigation";

interface VerifyYourIdentityProps {
  ownerName: string;
  ownerType: string;
  onBack: () => void;
}

const idTypeOptions = [
  { value: "passport", label: "International passport" },
  { value: "national-id", label: "National ID card" },
  { value: "drivers-licence", label: "Driver’s licence" },
  { value: "voters-card", label: "Voter’s card" },
  { value: "nin-slip", label: "NIN slip" },
];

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

export default function VerifyYourIdentity({
  ownerName,
  ownerType,
  onBack,
}: VerifyYourIdentityProps) {
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [idType, setIdType] = useState("passport");
  const [state, setState] = useState("Lagos");
  const [idPhotoName, setIdPhotoName] = useState("");

  const handleIdPhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setIdPhotoName(file.name);
    event.target.value = "";
  };

  const router = useRouter();

  return (
    <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
      <button
        type="button"
        onClick={onBack}
        className="mb-[40px] inline-flex items-center gap-[4px] text-[12px] font-[400] text-[#6C6C6C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
      >
        <ChevronLeftIcon color="#8A8A8A" className="h-[20px] w-[20px]" />
        Business owner
      </button>

      <FormTitle
        title="Verify your identity"
        description={`${ownerName} · ${ownerType}`}
      />

      <section>
        <h2 className="mb-[16px] text-[14px] font-[600] leading-[20px] text-[#252525]">
          Bank Verification Number
        </h2>
        <div className="grid grid-cols-1 items-end gap-[16px] sm:grid-cols-2">
          <div>
            <Input
              label="BVN"
              placeholder="e.g. A12345678"
              inputMode="numeric"
              maxLength={11}
            />
            <p className="mt-[8px] text-[10px] font-[400] leading-[15px] text-[#363636]">
              Forgot it? Dial *565*0# on the phone number linked to your bank
              account.
            </p>
          </div>
          <aside className="flex min-h-[76px] items-start gap-[8px] rounded-[4px] bg-[#E7F6EC] px-[13px] py-[16px] ">
            <BVNLockIcon className="mt-[1px] h-[16px] w-[16px] shrink-0 text-[#04802E]" />
            <p className="text-[12px] font-[400] text-[#131313] leading-[15px]">
              We use the BVN to confirm the owner’s name and date of birth. It
              doesn’t give anyone access to their bank accounts.
            </p>
          </aside>
        </div>
      </section>

      <section className="mt-[20px]">
        <h2 className="mb-[14px] text-[14px] font-[600] leading-[20px] text-[#252525]">
          ID document
        </h2>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <Select
            label="ID Type"
            options={idTypeOptions}
            value={idType}
            onValueChange={setIdType}
            className="!h-[42px] !w-full !rounded-[6px] !border-[#C7C7C7] !text-[#363636]"
          />
          <Input label="ID Number" placeholder="e.g. A12345678" />
        </div>

        <div className="mt-[14px]">
          <label
            htmlFor="owner-id-photo"
            className="mb-[8px] block text-[12px] font-[600] text-[#131313]"
          >
            Upload a Photo of ID
          </label>
          <input
            id="owner-id-photo"
            ref={photoInputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleIdPhotoChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => photoInputRef.current?.click()}
            className="flex min-h-[100px] w-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#C7C7C7] bg-[#F7F7F7] px-4 py-[14px] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          >
            <span className="mb-[8px] flex h-[20px] w-[20px] items-center justify-center rounded-[3px] bg-[#E7F6EC] text-[#00574D]">
              <UploadArrowIcon className="h-[14px] w-[14px]" />
            </span>
            <span className="text-[12px] font-[500] text-[#363636]">
              {idPhotoName || "Click to attach or upload an image"}
            </span>
            <span className="mt-[4px] font-[500] text-[10px] leading-[15px] text-[#6C6C6C]">
              All four corners visible · PDF, JPG or PNG up to 10MB
            </span>
          </button>
        </div>
      </section>

      <div className="mt-[16px] grid grid-cols-1 gap-[12px] sm:grid-cols-[1fr_1fr_1fr]">
        <Input
          label="House number and street"
          placeholder="e.g. Bode Thomas Street"
        />
        <Input label="City/Town" placeholder="Enter city or town" />
        <Select
          label="State"
          options={stateOptions}
          value={state}
          onValueChange={setState}
          className="!h-[42px] !w-full !rounded-[6px] !border-[#C7C7C7] !text-[#363636]"
        />
      </div>

      <div className="mt-[48px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={onBack}
          className="!h-[52px] !w-full !rounded-[6px] !text-[14px]"
        >
          Back
        </Button>
        <Button
          onClick={() => router.push("/onboarding/crew/bvn-code")}
          type="button"
          size="md"
          className="!h-[52px] !w-full !rounded-[6px] !bg-[#00574D] !text-[14px] !font-[600]"
        >
          Verify BVN
        </Button>
      </div>
    </div>
  );
}
