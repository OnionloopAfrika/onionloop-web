type HeaderProps = {
  title: string;
  subtitle?: string;
  titleClassName?: string;
};

export const CardHeader = ({
  title,
  subtitle,
  titleClassName = "font-[600] text-[16px] text-[#131313]",
}: HeaderProps) => {
  return (
    <div className="space-y-[4px] ">
      <p className={titleClassName}>{title}</p>
      <p className="font-[500] text-[12px] text-[#6C6C6C]">{subtitle}</p>
    </div>
  );
};
