import ReportDocumentSummary from "../report-document-summary";
import StaffPerformanceTable from "./staff-performance-table";

export default function StaffPerformanceReportPreview() {
  return (
    <>
      <article className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none">
        <ReportDocumentSummary />
        <StaffPerformanceTable />
      </article>

      <p className=" py-[12px] text-[12px] text-[#8A8A8A]">
        Generated from business data • Yenma&apos;s kitchen &amp; bar
      </p>
    </>
  );
}
