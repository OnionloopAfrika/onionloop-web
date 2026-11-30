"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  CloseIcon,
  InfoCircleIcon,
  UploadArrowIcon,
} from "@/components/icons/svgs";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import Select from "@/components/ui/select";
import FormTitle from "../../form-title";

interface AddPartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPartner: (name: string) => void;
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

const ACCEPTED_ID_FILE_TYPES = ".pdf,.jpg,.jpeg,.png";
const MAX_ID_FILE_SIZE = 10 * 1024 * 1024;

export default function AddPartnerModal({
  isOpen,
  onClose,
  onAddPartner,
}: AddPartnerModalProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [bvn, setBvn] = useState("");
  const [idType, setIdType] = useState("passport");
  const [idNumber, setIdNumber] = useState("");
  const [idPhoto, setIdPhoto] = useState<File | null>(null);
  const [houseNumberAndStreet, setHouseNumberAndStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Lagos");
  const [error, setError] = useState("");

  const handleIdPhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !["pdf", "jpg", "jpeg", "png"].includes(extension)) {
      setIdPhoto(null);
      setError("Upload a PDF, JPG, or PNG file.");
    } else if (file.size > MAX_ID_FILE_SIZE) {
      setIdPhoto(null);
      setError("The ID photo must be 10MB or smaller.");
    } else {
      setIdPhoto(file);
      setError("");
    }

    event.target.value = "";
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !bvn.trim() ||
      !idNumber.trim() ||
      !idPhoto ||
      !houseNumberAndStreet.trim() ||
      !city.trim()
    ) {
      setError("Complete all fields and upload a photo of the partner’s ID.");
      return;
    }

    onAddPartner(`${firstName.trim()} ${lastName.trim()}`);
    onClose();
  };

  return (
    <Modal
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      overlayClassName="!top-[100px] !min-h-0"
      className="!max-h-[calc(100vh-132px)] !max-w-[720px] !rounded-[12px] !p-0"
    >
      <form
        onSubmit={handleSubmit}
        className="max-h-[85vh] overflow-y-auto px-4 py-[12px] sm:px-[32px]"
      >
        <div className="relative">
          <FormTitle
            title="Add Partner"
            description="Only add partners registered with CAC for this business. We’ll check them against your status report."
            headerClassName="!mb-[22px] !space-y-[12px] !text-left"
            titleClassName="!text-left !text-[24px] !font-[700] !text-[#363636]"
            descriptionClassName="!text-left !text-[16px] !leading-[24px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add partner modal"
            className="absolute right-0 top-0 flex h-[24px] w-[24px] items-center justify-center text-[#00574D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          >
            <CloseIcon className="h-[16px] w-[16px]" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <Input
            label="First Name"
            placeholder="e.g. Temitope"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            required
          />
          <Input
            label="Last Name"
            placeholder="e.g. Adeyemi"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            required
          />
        </div>

        <h3 className="mb-[18px] mt-[20px] text-[14px] font-[600] leading-[20px] text-[#252525]">
          Identity
        </h3>

        <div className="space-y-[16px]">
          <Input
            label="BVN"
            placeholder="Enter 11-digit BVN"
            value={bvn}
            onChange={(event) => setBvn(event.target.value)}
            inputMode="numeric"
            maxLength={11}
            required
          />

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <Select
              label="ID Type"
              options={idTypeOptions}
              value={idType}
              onValueChange={setIdType}
              className="!h-[48px] !w-full !rounded-[6px] !border-[#C7C7C7] !text-[#363636]"
            />
            <Input
              label="ID Number"
              placeholder="e.g. A12345678"
              value={idNumber}
              onChange={(event) => setIdNumber(event.target.value)}
              required
            />
          </div>

          <div>
            <label
              htmlFor="partner-id-photo"
              className="mb-[8px] block text-[12px] font-[600] text-[#131313]"
            >
              Upload a Photo of ID
            </label>
            <input
              id="partner-id-photo"
              type="file"
              accept={ACCEPTED_ID_FILE_TYPES}
              onChange={handleIdPhotoChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() =>
                document.getElementById("partner-id-photo")?.click()
              }
              className="flex min-h-[120px] w-full flex-col items-center justify-center rounded-[12px] border border-dashed border-[#C7C7C7] bg-[#F7F7F7] px-4 py-[16px] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
            >
              <span className="mb-[8px] flex h-[22px] w-[22px] items-center justify-center rounded-[3px] bg-[#E7F6EC] text-[#00574D]">
                <UploadArrowIcon className="h-[14px] w-[14px]" />
              </span>
              <span className="text-[13px] font-[400] text-[#363636]">
                {idPhoto ? idPhoto.name : "Click to attach or upload an image"}
              </span>
              <span className="mt-[6px] text-[10px] leading-[15px] text-[#6C6C6C]">
                All four corners visible · PDF, JPG or PNG up to 10MB
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-[1fr_1fr_1fr]">
            <Input
              label="House number and street"
              placeholder="e.g. Bode Thomas Street"
              value={houseNumberAndStreet}
              onChange={(event) => setHouseNumberAndStreet(event.target.value)}
              required
            />
            <Input
              label="City/Town"
              placeholder="Enter city or town"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              required
            />
            <Select
              label="State"
              options={stateOptions}
              value={state}
              onValueChange={setState}
              className="!h-[48px] !w-full !rounded-[6px] !border-[#C7C7C7] !text-[#363636]"
            />
          </div>
        </div>

        <aside className="mt-[24px] flex items-start gap-[8px] rounded-[6px] bg-[#E3EFFC] p-[16px] text-[#0D5EBA]">
          <InfoCircleIcon className="mt-[1px] h-[20px] w-[20px] shrink-0" />
          <p className="text-[14px] font-[400] leading-[20px]">
            Partners co-own the business. Staff and managers aren’t partners.
            You’ll add them after your account is approved.
          </p>
        </aside>

        {error && (
          <p role="alert" className="mt-[12px] text-[12px] text-[#CB1A14]">
            {error}
          </p>
        )}

        <div className="mt-[48px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            className="!h-[52px] !w-full !rounded-[6px] !text-[14px]"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="md"
            className="!h-[52px] !w-full !rounded-[6px] !bg-[#00574D] !text-[14px] !font-[600]"
          >
            Add and verify
          </Button>
        </div>
      </form>
    </Modal>
  );
}
