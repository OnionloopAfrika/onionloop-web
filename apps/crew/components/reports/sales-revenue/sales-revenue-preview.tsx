import SalesRevenueSummary from "./sales-revenue-summary";
import {
  SalesByHourChart,
  SalesRevenueTrendsChart,
} from "./sales-revenue-charts";
import RevenueByCategoryTable from "./revenue-by-category-table";
import TopProductsByRevenueTable from "./top-products-by-revenue-table";

export default function SalesRevenuePreview() {
  return (
    <div>
      <article className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none">
        <SalesRevenueSummary />
        <div className="grid grid-cols-1 gap-[16px] p-[16px] lg:grid-cols-2 ">
          <SalesRevenueTrendsChart />
          <SalesByHourChart />
        </div>
        <RevenueByCategoryTable />
        <TopProductsByRevenueTable />
      </article>
      <p className="mt-[24px] px-[16px] py-[12px] text-[12px] text-[#8A8A8A]">
        Generated from business data • Yenma&apos;s kitchen &amp; bar
      </p>
    </div>
  );
}
