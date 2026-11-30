import ReportDocumentSummary from "../report-document-summary";
import DailySalesSummaryMetrics from "./daily-sales-summary-metrics";
import PaymentMethodBreakdownTable from "./payment-method-breakdown-table";
import TopProductsTodayTable from "./top-products-today-table";

export default function DailySalesSummaryPreview() {
  return (
    <div>
      <article className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none">
        <ReportDocumentSummary summary="Solid day — revenue up 14% on yesterday, driven by drinks and beer. Cash now makes up a meaningful share of payments and needs manual confirmation." />
        <DailySalesSummaryMetrics />
        <PaymentMethodBreakdownTable />
        <TopProductsTodayTable />
      </article>
      <p className="border-t border-[#E5E7EB]  py-[12px] text-[12px] text-[#8A8A8A] font-[400]">
        Generated from business data • Yenma&apos;s Kitchen &amp; Bar
      </p>
    </div>
  );
}
