import type { ReactNode } from "react";

type FormProps = {
  title: string;
  description: ReactNode;
  headerClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export default function FormTitle({
  title,
  description,
  headerClassName = "",
  titleClassName = "",
  descriptionClassName = "",
}: FormProps) {
  return (
    <header
      className={`mb-[32px] space-y-[12px] text-center ${headerClassName}`}
    >
      <h1
        className={`text-[24px] font-[700] leading-tight text-[#04907E] ${titleClassName}`}
      >
        {title}{" "}
      </h1>
      <p
        className={`text-[16px] font-[400] leading-[24px] text-[#363636] ${descriptionClassName}`}
      >
        {description}
      </p>
    </header>
  );
}
