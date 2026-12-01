import Card from "@/components/card";
import {
  AggregatorTransactionIcon,
  BarChart3Icon,
  LineChartIcon,
  RevenueIcon,
  TransactionIcon,
} from "@/components/icons/svgs";

const metrics = [
  {
    label: "Revenue",
    value: "₦496,050",
    icon: <RevenueIcon color="#04802E" />,
    iconClassName: "bg-[#B5E3C4]",
  },
  {
    label: "Orders",
    value: "892",
    icon: <TransactionIcon color="#0D5EBA" />,
    iconClassName: "bg-[#C6DDF7]",
  },
  {
    label: "Avg. Order Value",
    value: "49%",
    icon: <AggregatorTransactionIcon />,
    iconClassName: "bg-[#D9CCFF] text-[#7C53FC]",
  },
];

export default function DailySalesSummaryMetrics() {
  return (
    <section className="grid grid-cols-1 gap-[12px] px-[16px] pb-[16px] sm:grid-cols-3">
      {metrics.map((metric) => (
        <Card
          key={metric.label}
          className="rounded-[8px] px-[12px] py-[16px] flex flex-col justify-between min-h-[94px]"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-[20px] font-[600] text-[#242424]">
              {metric.value}
            </p>
            <span
              className={`flex h-[28px] w-[28px] items-center  p-[8px] justify-center rounded-[4px] ${metric.iconClassName}`}
            >
              {metric.icon}
            </span>
          </div>
          <p className="text-[10px] font-[400] text-[#6C6C6C]">
            {metric.label}
          </p>
        </Card>
      ))}
    </section>
  );
}
