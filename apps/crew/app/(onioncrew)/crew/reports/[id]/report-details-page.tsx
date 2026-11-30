"use client";

import { useParams } from "next/navigation";
import { DownloadIconSolid } from "@/components/icons/svgs";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/button";
import SalesRevenuePreview from "@/components/reports/sales-revenue/sales-revenue-preview";
import DailySalesSummaryPreview from "@/components/reports/daily-sales-summary/daily-sales-summary-preview";
import WeeklyProfitReportPreview from "@/components/reports/weekly-profit-report/weekly-profit-report-preview";
import StaffPerformanceReportPreview from "@/components/reports/staff-performance-report/staff-performance-report-preview";
import InventoryExpiryReportPreview from "@/components/reports/inventory-expiry-report/inventory-expiry-report-preview";
import FullOrderExportPreview from "@/components/reports/full-order-export/full-order-export-preview";

const SALES_REVENUE_IDS = new Set(["sales-revenue", "sales-revenue-report"]);
const INVENTORY_EXPIRY_REPORT_IDS = new Set([
  "inventory-expiry-report-1",
  "inventory-expiry-report-2",
  "inventory-expiry-report-3",
]);

const formatReportTitle = (id: string) =>
  id
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function ReportDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const isSalesRevenueReport = SALES_REVENUE_IDS.has(id);
  const isDailySalesSummary = id === "daily-sales-summary";
  const isWeeklyProfitReport = id === "weekly-profit-report";
  const isStaffPerformanceReport = id === "staff-performance-report";
  const isInventoryExpiryReport = INVENTORY_EXPIRY_REPORT_IDS.has(id);
  const isFullOrderExport = id === "full-order-export";
  const reportTitle = isDailySalesSummary
    ? "Daily Sales Summary (PDF)"
    : isWeeklyProfitReport
      ? "Weekly Profit Report (PDF)"
      : isStaffPerformanceReport
        ? "Staff Performance Report (PDF)"
        : isInventoryExpiryReport
          ? "Inventory & Expiry Report (PDF)"
          : isFullOrderExport
            ? "Full Order Export (PDF)"
            : isSalesRevenueReport
              ? "Sales & Revenue Report"
              : formatReportTitle(id);
  const breadcrumbTitle = isDailySalesSummary
    ? "Daily sales summary"
    : isWeeklyProfitReport
      ? "Weekly Profit Report"
      : isStaffPerformanceReport
        ? "Staff Performance Report"
        : isInventoryExpiryReport
          ? "Inventory & Expiry Report"
          : isFullOrderExport
            ? "Full Order Export"
            : reportTitle;

  return (
    <div className="space-y-[20px]">
      <div className="flex flex-wrap items-end justify-between gap-4 print:hidden max-lg:grid max-lg:grid-cols-1">
        <div>
          <Breadcrumb
            firstTab="Reports"
            secondTab={breadcrumbTitle}
            firstLink="/crew/reports"
          />
          <div className="mt-[16px] space-y-[4px]">
            <h1 className="text-[24px] font-[600] text-[#131313] max-lg:text-[18px]">
              {reportTitle}
            </h1>
            <p className="text-[14px] font-[400] text-[#6C6C6C]">
              Yenma&apos;s kitchen &amp; bar
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="primary"
          size="md"
          icon={<DownloadIconSolid color="#FFFFFF" />}
          onClick={() => window.print()}
          className="!w-auto !rounded-[8px] !bg-[#00574D] !px-[16px] !py-[10px] !text-[14px] !font-[500]"
        >
          Download PDF
        </Button>
      </div>

      {isDailySalesSummary ? (
        <DailySalesSummaryPreview />
      ) : isWeeklyProfitReport ? (
        <WeeklyProfitReportPreview />
      ) : isStaffPerformanceReport ? (
        <StaffPerformanceReportPreview />
      ) : isInventoryExpiryReport ? (
        <InventoryExpiryReportPreview />
      ) : isFullOrderExport ? (
        <FullOrderExportPreview />
      ) : isSalesRevenueReport ? (
        <SalesRevenuePreview />
      ) : (
        <div className="rounded-[12px] border border-[#E5E7EB] bg-white p-6 text-[14px] text-[#6C6C6C] shadow-sm">
          Preview for this report will be available soon.
        </div>
      )}
    </div>
  );
}
