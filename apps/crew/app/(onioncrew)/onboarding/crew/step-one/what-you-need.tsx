import Button from "@/components/ui/button";
import FormTitle from "../../form-title";
import {
  CompanyDocuments,
  PersonIcon,
  SignaturesIcon,
} from "@/components/icons/svgs";
import { useRouter } from "next/navigation";

type RequirementItem = {
  title: string;
  description: string;
  icon: "document" | "person" | "signatory";
};

const companyDocuments: RequirementItem[] = [
  {
    title: "CAC Certificate",
    description: "Your business name certificate of registration",
    icon: "document",
  },
  {
    title: "Status report",
    description: "Your latest CAC status report showing the owners",
    icon: "document",
  },
  {
    title: "Proof of business address",
    description: "A utility bill from the last 3 months",
    icon: "document",
  },
  {
    title: "TAX Identification Number (TIN)",
    description: "You will type this in, no upload needed",
    icon: "document",
  },
];

const peopleRequirements: RequirementItem[] = [
  {
    title: "Business Owner",
    description:
      "BVN and a valid ID for each owner or partner on your CAC record",
    icon: "person",
  },
  {
    title: "Signatories",
    description:
      "Valid ID, BVN, & residential address for each person who approves payments",
    icon: "signatory",
  },
];

function RequirementIcon({ type }: { type: RequirementItem["icon"] }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[4px] border border-[#F0F0F0] text-[#04907E]"
    >
      {type === "document" ? (
        <CompanyDocuments />
      ) : type === "person" ? (
        <PersonIcon />
      ) : (
        <SignaturesIcon />
      )}
    </span>
  );
}

function RequirementList({ items }: { items: RequirementItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.title}
          className="flex min-h-[64px] items-center gap-[8px] border-b border-[#E1E1E1] py-[10px]"
        >
          <RequirementIcon type={item.icon} />
          <div className="min-w-0">
            <h3 className="text-[12px] font-[500] leading-[18px] text-[#363636]">
              {item.title}
            </h3>
            <p className="mt-[4px] text-[10px] font-[400] leading-[15px] text-[#6C6C6C]">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function WhatYouNeed({
  businessType,
}: {
  businessType: string;
}) {
  const certificateDescription =
    businessType === "Business Name"
      ? "Your business name certificate of registration"
      : "Your certificate of incorporation";
  const documents = companyDocuments.map((document) =>
    document.title === "CAC Certificate"
      ? { ...document, description: certificateDescription }
      : document,
  );

  const router = useRouter();

  return (
    <div className="w-full rounded-[16px] bg-white px-4 py-8 sm:px-[32px] sm:py-[32px]">
      <FormTitle
        title="Here’s What You Will Need"
        description={
          <>
            Based on your answer “
            <span className="font-[500] text-[#04907E]">{businessType}</span>
            ”, these are the documents you will provide.
          </>
        }
      />

      <div className="grid grid-cols-1 gap-[32px] md:grid-cols-2 md:gap-[40px]">
        <section>
          <h2 className="mb-[8px] text-[14px] font-[600] leading-[20px] text-[#131313]">
            Company Documents
          </h2>
          <RequirementList items={documents} />
        </section>

        <section>
          <h2 className="mb-[8px] text-[14px] font-[600] leading-[20px] text-[#131313]">
            People
          </h2>
          <RequirementList items={peopleRequirements} />
        </section>
      </div>

      <aside className="mt-[48px] rounded-[16pxpx] bg-[#F5FFFD] p-[16px]">
        <h2 className="text-[14px] font-[700] leading-[20px] text-[#04802E]">
          Accepted IDs and Files
        </h2>
        <p className="mt-[4px] max-w-[540px] text-[14px] font-[400] leading-[22px] text-[#6C6C6C]">
          NIN slip or National ID card, International passport, Driver’s licence
          or Voter’s card. Files can be PDF, JPG or PNG - up to 10MB.
        </p>
      </aside>

      <Button
        onClick={() => router.push("/onboarding/crew/step-two")}
        type="button"
        size="md"
        className="mt-[48px] !h-[48px] !w-full !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600]"
      >
        Let’s start
      </Button>

      <p className="mt-[32px] text-center text-[12px] font-[400] leading-[18px] text-[#6C6C6C]">
        We only use your details to verify your business as required by Nigerian
        financial regulations.
      </p>
    </div>
  );
}
