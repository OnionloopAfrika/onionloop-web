import ReportDocumentSummary from "../report-document-summary";
import FullOrderExportTable from "./full-order-export-table";

export default function FullOrderExportPreview() {
  return (
    <div>
      <article className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none">
        <ReportDocumentSummary />
        <FullOrderExportTable />
      </article>

      <p className="px-[16px] py-[14px] mt-[24px] text-[12px] text-[#8A8A8A]">
        Generated from business data • Yenma&apos;s kitchen &amp; bar
      </p>
    </div>
  );
}
