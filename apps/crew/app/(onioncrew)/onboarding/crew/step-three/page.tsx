"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { DocumentFileIcon, UploadArrowIcon } from "@/components/icons/svgs";
import Button from "@/components/ui/button";
import FormTitle from "../../form-title";
import OnboardingShell from "../../onboarding-shell";
import { ONBOARDING_STEPS } from "../../onboarding-steps";
import { useRouter } from "next/navigation";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ".pdf,.jpg,.jpeg,.png";
const ACCEPTED_EXTENSIONS = ["pdf", "jpg", "jpeg", "png"];
const UPLOAD_PROGRESS_INTERVAL_MS = 180;
const UPLOAD_PROGRESS_INCREMENT = 12;

interface DocumentUploadState {
  file: File;
  progress: number;
  status: "uploading" | "uploaded";
}

const documents = [
  {
    title: "CAC certificate",
    description: "Your Business Name certificate of registration.",
  },
  {
    title: "Status report",
    description: "Your latest CAC status report, showing the owners.",
  },
  {
    title: "Proof of business address",
    description:
      "A utility bill from the last 3 months that shows your business address.",
  },
];

function DocumentUpload({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [upload, setUpload] = useState<DocumentUploadState | null>(null);
  const [error, setError] = useState("");
  const isUploading = upload?.status === "uploading";

  useEffect(() => {
    if (!isUploading) return;

    const intervalId = window.setInterval(() => {
      setUpload((currentUpload) => {
        if (!currentUpload || currentUpload.status !== "uploading") {
          return currentUpload;
        }

        const progress = Math.min(
          currentUpload.progress + UPLOAD_PROGRESS_INCREMENT,
          100,
        );

        return {
          ...currentUpload,
          progress,
          status: progress === 100 ? "uploaded" : "uploading",
        };
      });
    }, UPLOAD_PROGRESS_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isUploading]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !ACCEPTED_EXTENSIONS.includes(extension)) {
      setUpload(null);
      setError("Upload a PDF, JPG, or PNG file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUpload(null);
      setError("File must be 10MB or smaller.");
      event.target.value = "";
      return;
    }

    setUpload({ file, progress: 0, status: "uploading" });
    setError("");
    event.target.value = "";
  };

  const openFilePicker = () => inputRef.current?.click();
  const fileSizeInMegabytes = (bytes: number) =>
    `${(bytes / (1024 * 1024)).toFixed(1)}MB`;

  return (
    <div>
      <div className="flex min-h-[76px] flex-col justify-between gap-4 rounded-[6px] border border-[#C7C7C7] bg-[#F7F7F7] p-[16px] sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="text-[12px] font-[700] leading-[18px] text-[#363636]">
            {title}{" "}
            <span className="text-[#00574D]">
              ~{" "}
              {upload?.status === "uploaded"
                ? "Uploaded"
                : isUploading
                  ? "Uploading"
                  : "Required"}
            </span>
          </h2>
          <p className="mt-[6px] text-[10px] font-[400] leading-[15px] text-[#6C6C6C]">
            {description}
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_FILE_TYPES}
          onChange={handleFileChange}
          className="hidden"
          aria-label={`Upload ${title}`}
        />

        {upload?.status === "uploaded" ? (
          <div className="flex min-h-[36px] w-full items-center gap-[8px] rounded-[6px] bg-[#E7F6EC] px-[10px] py-[6px] sm:w-[316px]">
            <DocumentFileIcon />
            <span className="min-w-0 flex-1 truncate text-[12px] text-[#363636]">
              {upload.file.name} · {fileSizeInMegabytes(upload.file.size)}
            </span>
            <button
              type="button"
              onClick={openFilePicker}
              className="shrink-0 text-[12px] font-[600] text-[#00574D] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
            >
              Replace
            </button>
          </div>
        ) : isUploading && upload ? (
          <div
            aria-live="polite"
            className="w-full space-y-[6px] rounded-[6px] bg-[#E7F6EC] px-[12px] py-[8px] sm:w-[316px]"
          >
            <div className="flex items-center gap-[8px]">
              <DocumentFileIcon />
              <span className="min-w-0 flex-1 truncate text-[12px] text-[#363636]">
                {upload.file.name}
              </span>
              <button
                type="button"
                aria-label={`Cancel upload of ${upload.file.name}`}
                onClick={() => setUpload(null)}
                className="shrink-0 text-[18px] leading-none text-[#8A8A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
              >
                ×
              </button>
            </div>
            <div className="flex items-center gap-[8px]">
              <div
                role="progressbar"
                aria-label={`Uploading ${title}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={upload.progress}
                className="h-[5px] flex-1 overflow-hidden rounded-full bg-[#C7C7C7]"
              >
                <div
                  className="h-full rounded-full bg-[#04907E] transition-[width] duration-150"
                  style={{ width: `${upload.progress}%` }}
                />
              </div>
              <span className="w-[30px] text-right font-[500] text-[12px] text-[#6C6C6C]">
                {upload.progress}%
              </span>
            </div>
            <p className="text-[12px] font-[400] leading-[14px] text-[#363636]">
              {upload.progress}% ·{" "}
              {fileSizeInMegabytes((upload.file.size * upload.progress) / 100)}{" "}
              of {fileSizeInMegabytes(upload.file.size)}
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={openFilePicker}
            className="flex h-[42px] shrink-0 items-center justify-center gap-[8px] rounded-[4px] border border-dashed border-[#C7C7C7] px-[16px] text-[12px] font-[500] text-[#024E44] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          >
            <UploadArrowIcon />
            Upload File
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-[6px] text-[11px] text-[#CB1A14]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function StepThreePage() {
  const router = useRouter();

  return (
    <OnboardingShell steps={ONBOARDING_STEPS} stepNumber={3}>
      <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
        <FormTitle
          title="Upload company documents"
          description="Clear scans or photos work. PDF, JPG or PNG, up to 10MB each."
        />

        <div className="space-y-[16px]">
          {documents.map((document) => (
            <DocumentUpload
              key={document.title}
              title={document.title}
              description={document.description}
            />
          ))}
        </div>

        <div className="mt-[64px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <Button
            onClick={() => router.back()}
            type="button"
            variant="secondary"
            size="md"
            className="!h-[52px] !w-full !rounded-[6px] !text-[14px]"
          >
            Back
          </Button>
          <Button
            onClick={() => router.push("/onboarding/crew/step-four")}
            type="button"
            size="md"
            className="!h-[52px] !w-full !rounded-[6px] !bg-[#00574D] !text-[14px] !font-[600]"
          >
            Continue
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
}
