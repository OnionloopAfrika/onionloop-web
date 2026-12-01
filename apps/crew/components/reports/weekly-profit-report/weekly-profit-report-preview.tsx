import ReportDocumentSummary from "../report-document-summary";
import CategoryProfitTable from "./category-profit-table";

export default function WeeklyProfitReportPreview() {
  return (
    <>
      <article className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none">
        <ReportDocumentSummary summary="Profit up 9% week-on-week, led by drinks and beer. Snacks margin is thinnest — worth reviewing meat pie cost pricing." />
        <CategoryProfitTable />
      </article>

      <p className="mt-[24px] font-[400] text-[12px] text-[#8A8A8A]">
        Generated from business data • Yenma&apos;s kitchen &amp; Bar
      </p>
    </>
  );
}
