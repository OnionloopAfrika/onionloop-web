import Link from "next/link";
import {
  ApplicationSubmittedIcon,
  TickIcon,
  VerifyIcon,
} from "@/components/icons/svgs";
import FormTitle from "../../form-title";

const applicationStatuses = [
  { title: "Submitted", detail: "Today, 11:42", completed: true },
  { title: "Compliance Review", detail: "In progress", completed: true },
  {
    title: "Account Ready",
    detail: "You can start using OnionCrew",
    completed: false,
  },
];

export default function ApplicationSubmittedPage() {
  return (
    <main className="flex min-h-[calc(100vh-100px)] items-center justify-center px-4 py-8">
      <section className="w-full max-w-[650px] rounded-[16px] bg-white px-[30px] py-[38px] sm:px-[32px]">
        <header className="flex flex-col items-center text-center">
          <VerifyIcon className="h-[64px] w-[64px] text-[#04907E]" />
          <FormTitle
            title="Application Submitted"
            description="We are reviewing Mama Tee Kitchen’s details. We will email you as soon aswe are done, or if we need anything else. "
          />
        </header>

        <ol
          aria-label="Application status"
          className="mt-[30px] rounded-[12px] bg-[#E7F6EC] px-[28px] py-[16px] shadow-sm"
        >
          {applicationStatuses.map((status, index) => (
            <li
              key={status.title}
              className={`relative flex gap-[28px] ${
                index === applicationStatuses.length - 1
                  ? "min-h-[40px]"
                  : "min-h-[58px]"
              }`}
            >
              <span className="relative flex w-[20px] shrink-0 justify-center">
                {index < applicationStatuses.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-[9px] top-[20px] h-[39px] w-px ${
                      applicationStatuses[index + 1].completed
                        ? "bg-[#04802E]"
                        : "bg-[#C7C7C7]"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 flex h-[20px] w-[20px] items-center justify-center rounded-full ${
                    status.completed
                      ? "bg-[#04802E]"
                      : "border border-[#C7C7C7] bg-[#E7F6EC]"
                  }`}
                >
                  {status.completed && (
                    <TickIcon className="h-[10px] w-[10px]" color="white" />
                  )}
                </span>
              </span>
              <span className="flex flex-col pb-[14px]">
                <span className="text-[14px] font-[500] leading-[20px] text-[#363636]">
                  {status.title}
                </span>
                <span className="text-[12px] leading-[18px] font-[400] text-[#6C6C6C]">
                  {status.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-[46px] max-w-[360px] font-[500] text-center text-[12px] leading-[20px] text-[#363636]">
          Once you are approved, you can add your staff from the dashboard.
        </p>

        <div className="mt-[16px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <Link
            href="/onboarding/crew/attention"
            className="inline-flex h-[52px] items-center justify-center rounded-[8px] bg-[#F7F7F7] px-4 text-[14px] font-[600] text-[#6C6C6C] transition-colors hover:bg-[#EEEEEE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          >
            View Application
          </Link>
          <Link
            href="/crew/dashboard"
            className="inline-flex h-[52px] items-center justify-center rounded-[8px] bg-[#00574D] px-4 text-[14px] font-[600] text-white transition-colors hover:bg-[#00463E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
