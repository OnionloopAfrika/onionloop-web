type CardProps = {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

export default function Card({ className = "", children, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-[12px] shadow-sm p-[24px] ${className}`}
    >
      {children}
    </div>
  );
}
