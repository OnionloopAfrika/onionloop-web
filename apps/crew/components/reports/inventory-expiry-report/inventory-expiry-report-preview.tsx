import ReportDocumentSummary from "../report-document-summary";
import InventoryReportTable from "./inventory-report-table";

const lowStockProducts = [
  { productName: "Organic Tomatoes", stock: "4 left (below 20)" },
  { productName: "Jollof Spice Mix", stock: "3 left (below 24)" },
];

const shortShelfLifeProducts = [
  { productName: "Organic Tomatoes", stock: "Same day" },
  { productName: "Organic Tomatoes", stock: "Same day" },
  { productName: "Organic Tomatoes", stock: "Same day" },
  { productName: "Organic Tomatoes", stock: "3 days" },
  { productName: "Jollof Spice Mix", stock: "3 days" },
  { productName: "Jollof Spice Mix", stock: "3 days" },
  { productName: "Jollof Spice Mix", stock: "3 days" },
  { productName: "Jollof Spice Mix", stock: "Same day" },
];

export default function InventoryExpiryReportPreview() {
  return (
    <>
      <article className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none">
        <ReportDocumentSummary />
        <InventoryReportTable
          title="Low Stock (2)"
          tone="warning"
          products={lowStockProducts}
        />
        <InventoryReportTable
          title="Short Shelf Life Items"
          tone="danger"
          products={shortShelfLifeProducts}
        />
      </article>

      <p className=" px-[16px] py-[14px] text-[12px] text-[#8A8A8A]">
        Generated from business data • Yenma&apos;s kitchen &amp; bar
      </p>
    </>
  );
}
