export interface OnboardingStep {
  title: string;
  description: string;
  href: string;
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    title: "Business Type",
    description: "Plan and CAC registration",
    href: "/onboarding/crew/step-one",
  },
  {
    title: "Business Details",
    description: "BN number and TIN",
    href: "/onboarding/crew/step-two",
  },
  {
    title: "Documents",
    description: "CAC certificate, status report, address",
    href: "/onboarding/crew/step-three",
  },
  {
    title: "Owner",
    description: "BVN and ID",
    href: "/onboarding/crew/step-four",
  },
  {
    title: "Signatories",
    description: "Who approves payments",
    href: "/onboarding/crew/step-five",
  },
  {
    title: "Review and submit",
    description: "Check and send",
    href: "/onboarding/crew/step-six",
  },
];
