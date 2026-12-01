import { BottomLeftOnion, TopRightOnion } from "@/components/icons/svgs";
import CrewNavbar from "./crew-navbar";

type OnboardingProps = {
  children: React.ReactNode;
};

export default function CrewOnboardingLayout({ children }: OnboardingProps) {
  return (
    <div className="min-h-screen bg-[#F5F7F9] pt-[100px]">
      <CrewNavbar />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 z-0"
      >
        <BottomLeftOnion />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 z-0"
      >
        <TopRightOnion />
      </div>
      <div className="relative z-20">{children}</div>
    </div>
  );
}
