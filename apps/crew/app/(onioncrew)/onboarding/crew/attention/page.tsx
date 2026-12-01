"use client";

import { useRef, useState, type ChangeEvent } from "react";
import Link from "next/link";
import {
  CautionIcon,
  ChevronLeftIcon,
  TickIcon,
  UploadArrowIcon,
  VerifyIcon,
} from "@/components/icons/svgs";
import FormTitle from "../../form-title";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ".pdf,.jpg,.jpeg,.png";
const ACCEPTED_EXTENSIONS = ["pdf", "jpg", "jpeg", "png"];

const approvedItems = [
  "Business details",
  "CAC Certificate",
  "Status report",
  "Business owner",
  "Signatories",
];

export default function AttentionPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [replacementBill, setReplacementBill] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !ACCEPTED_EXTENSIONS.includes(extension)) {
      setReplacementBill(null);
      setError("Upload a PDF, JPG, or PNG file.");
      setStatusMessage("");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setReplacementBill(null);
      setError("File must be 10MB or smaller.");
      setStatusMessage("");
      event.target.value = "";
      return;
    }

    setReplacementBill(file);
    setError("");
    setStatusMessage("");
    event.target.value = "";
  };

  const handleResubmit = () => {
    if (!replacementBill) {
      setError("Upload a replacement utility bill before resubmitting.");
      return;
    }

    setStatusMessage(
      "Resubmission is not connected yet. Your replacement bill is ready.",
    );
  };

  return (
    <main className="min-h-[calc(100vh-100px)] ">
      <section className="mx-auto flex min-h-[calc(100vh-144px)] w-full max-w-[650px] flex-col rounded-t-[16px] bg-white px-[32px] pb-[32px] pt-[36px] sm:rounded-[16px]">
        <Link
          href="/onboarding/crew/application-submitted"
          className="flex h-[44px] items-center gap-[4px] px-[2px] text-[12px] font-[500] text-[#6C6C6C] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#04907E]"
        >
          <ChevronLeftIcon
            color="#8A8A8A"
            className="h-[20px] w-[20px] text-[#8A8A8A]"
          />
          Application status
        </Link>

        <header className="flex flex-col items-center text-center space-y-[12px]">
          <VerifyIcon className="h-[56px] w-[56px] text-[#009688]" />

          <FormTitle
            title="One Thing Needs Your Attention"
            description="Fix this and resubmit. Everything else stays approved."
          />
        </header>

        <div className="mt-[32px] flex items-center justify-between gap-[12px]">
          <div className="min-w-0">
            <h2 className="text-[12px] font-[600] leading-[18px] text-[#363636]">
              Proof of business address
            </h2>
            <p className="mt-[2px] truncate text-[10px] font-[500] leading-[16px] text-[#6C6C6C]">
              {replacementBill?.name ?? "Utility_bill_June.jpg"}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-[12px] py-[6px] text-[11px] font-[500] ${
              replacementBill
                ? "bg-[#E7F6EC] text-[#04802E]"
                : "bg-[#FFF5E5] text-[#E18A00]"
            }`}
          >
            {replacementBill ? "New bill selected" : "Needs update"}
          </span>
        </div>

        <div className="mt-[16px] flex gap-[10px] rounded-[6px] bg-[#FFF6E7] p-[16px] text-[#DD900D]">
          <CautionIcon className="mt-[1px] h-[20px] w-[20px] shrink-0" />
          <div className="space-y-[9px]">
            <h2 className="text-[14px] font-[600] leading-[20px]">
              Escalated to Compliance
            </h2>
            <p className="mt-[2px] font-[500] text-[12px] leading-[19px]">
              This bill is from June, older than 3 months. Upload a utility bill
              dated within the last 3 months that shows 15 Allen Avenue.
            </p>
          </div>
        </div>

        <section className="mt-[32px]" aria-labelledby="approved-items-title">
          <h2
            id="approved-items-title"
            className="text-[14px] font-[600] leading-[18px] text-[#363636]"
          >
            EVERYTHING ELSE
          </h2>
          <ul className="mt-[12px] space-y-[4px]">
            {approvedItems.map((item) => (
              <li key={item} className="flex h-[24px] items-center gap-[10px] ">
                <span aria-hidden="true">
                  <TickIcon
                    className="h-[14px] w-[14px] shrink-0"
                    color="#00574D"
                  />
                </span>

                <span className="text-[12px] font-[400] leading-[18px] text-[#363636]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_FILE_TYPES}
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload a new proof of business address"
        />

        <div className="mt-auto pt-[32px]">
          {error && (
            <p role="alert" className="mb-[10px] text-[12px] text-[#CB1A14]">
              {error}
            </p>
          )}
          {statusMessage && (
            <p role="status" className="mb-[10px] text-[12px] text-[#6C6C6C]">
              {statusMessage}
            </p>
          )}
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-[52px] items-center justify-center gap-[10px] rounded-[8px] bg-[#F7F7F7] px-4 text-[14px] font-[600] text-[#6C6C6C] transition-colors hover:bg-[#EEEEEE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
            >
              <UploadArrowIcon className="h-[16px] w-[16px]" />
              {replacementBill ? "Replace Bill" : "Upload a New Bill"}
            </button>
            <button
              type="button"
              onClick={handleResubmit}
              className="inline-flex h-[52px] items-center justify-center rounded-[8px] bg-[#00574D] px-4 text-[14px] font-[600] text-white transition-colors hover:bg-[#00463E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
            >
              Resubmit
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
