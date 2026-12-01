"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import { CalendarIcon } from "@/components/icons/svgs";
import { Calendar } from "@/components/ui/calendar";
import { Modal } from "@/components/ui/modal";
import Select from "@/components/ui/select";

type ReportFormat = "PDF" | "XLSX" | "CSV";
type FormatOption = ReportFormat | "All Formats";

type Report = {
  id: string;
  title: string;
  format: ReportFormat;
  description: string;
};

const REPORTS: Report[] = [
  {
    id: "daily-sales-summary",
    title: "Daily Sales Summary",
    format: "PDF",
    description: "Sales, orders, and payment methods for the day.",
  },
  {
    id: "weekly-profit-report",
    title: "Weekly Profit Report",
    format: "XLSX",
    description: "Margin analysis and cost vs. revenue trend.",
  },
  {
    id: "staff-performance-report",
    title: "Staff Performance Report",
    format: "CSV",
    description: "Sales and orders handled per staff member.",
  },
  {
    id: "inventory-expiry-report-1",
    title: "Inventory & Expiry Report",
    format: "XLSX",
    description: "Stock levels, low-stock and expiring items.",
  },
  {
    id: "full-order-export",
    title: "Full Order Export",
    format: "CSV",
    description: "Every order this period, line by line.",
  },
  {
    id: "transaction-report",
    title: "Transaction Report",
    format: "CSV",
    description: "Scan-to-pay, transfer, and cash reconciliation.",
  },
  {
    id: "sales-revenue-report",
    title: "Sales & Revenue Report",
    format: "XLSX",
    description:
      "Revenue trend, top products, and category breakdown over time.",
  },
];

const FORMAT_OPTIONS: FormatOption[] = ["All Formats", "PDF", "XLSX", "CSV"];

export default function ReportStat() {
  const router = useRouter();
  const [reports, setReports] = useState(REPORTS);
  const [openReport, setOpenReport] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [openDatePicker, setOpenDatePicker] = useState<
    "start" | "end" | null
  >(null);
  const [format, setFormat] = useState("pdf");

  const openReportModal = (report: Report) => {
    setOpenReport(null);
    setStartDate(undefined);
    setEndDate(undefined);
    setOpenDatePicker(null);
    setFormat(report.format.toLowerCase());
    setSelectedReport(report);
  };

  const selectRangeDate = (date: Date) => {
    if (openDatePicker === "start") {
      setStartDate(date);
      if (endDate && date > endDate) setEndDate(undefined);
    } else if (openDatePicker === "end") {
      if (startDate && date < startDate) {
        setStartDate(date);
        setEndDate(startDate);
      } else {
        setEndDate(date);
      }
    } else {
      return;
    }

    setOpenDatePicker(null);
  };

  const handleGenerate = () => {
    if (!selectedReport) return;

    router.push(`/crew/reports/${selectedReport.id}`);
  };

  const selectFormat = (reportTitle: string, format: FormatOption) => {
    const reportIndex = REPORTS.findIndex(
      (report) => report.title === reportTitle,
    );
    if (reportIndex === -1) return;
    const selectedFormat =
      format === "All Formats" ? REPORTS[reportIndex].format : format;

    setReports((currentReports) =>
      currentReports.map((report) =>
        report.title === reportTitle
          ? { ...report, format: selectedFormat }
          : report,
      ),
    );
    setOpenReport(null);
  };

  return (
    <div className="grid grid-cols-3 gap-[16px] max-lg:grid-cols-1">
      {reports.map((report) => (
        <article
          key={report.id}
          className="relative space-y-[12px] rounded-[8px] border border-[#E5E7EB] bg-white p-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
          <button
            type="button"
            aria-label={`Generate ${report.title}`}
            onClick={() => openReportModal(report)}
            className="absolute inset-0 z-0 cursor-pointer rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
          />
          <div className="relative z-10 flex items-center justify-between gap-[16px] pointer-events-none">
            <h2 className="font-[600] text-[16px] text-[#131313]">
              {report.title}
            </h2>
            <div className="relative pointer-events-auto">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={openReport === report.title}
                onClick={() =>
                  setOpenReport((current) =>
                    current === report.title ? null : report.title,
                  )
                }
                className="rounded-[4px] bg-[#E7F6EC] px-[10px] py-[4px] font-[600] text-[12px] text-[#04907E]"
              >
                {report.format}
              </button>
              {openReport === report.title && (
                <div
                  role="menu"
                  className="absolute right-0 top-full z-10 mt-[4px] w-[200px] overflow-hidden rounded-[4px] border border-[#E5E7EB] bg-white shadow-[0_4px_12px_rgb(0,0,0,0.12)]"
                >
                  {FORMAT_OPTIONS.map((format) => (
                    <button
                      key={format}
                      type="button"
                      role="menuitem"
                      onClick={() => selectFormat(report.title, format)}
                      className="block h-[45px] w-full border-b border-[#E5E7EB] px-[16px] text-left font-[400] text-[14px] text-[#6C6C6C] last:border-b-0 hover:bg-[#F9FAFB]"
                    >
                      {format}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="relative z-10 pointer-events-none font-[400] text-[12px] text-[#6C6C6C]">
            {report.description}
          </p>
        </article>
      ))}

      <Modal
        open={selectedReport !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedReport(null);
            setOpenDatePicker(null);
          }
        }}
        size="sm"
        className="!max-w-[810px] !rounded-[16px] !p-6 sm:!p-8"
      >
        {selectedReport && (
          <div className="space-y-[32px]">
            <div className="space-y-[12px] text-center">
              <h2 className="text-[24px] font-[600] text-[#131313]">
                {selectedReport.title}
              </h2>
              <p className="text-[16px] font-[400] text-[#363636]">
                The result will be added to the report history for you to
                preview and download
              </p>
            </div>

            <div className="space-y-[32px]">
              <div className="space-y-[8px]">
                <label className="block text-[12px] font-[600] text-[#131313]">
                  Date range
                </label>
                <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                  {(["start", "end"] as const).map((endpoint) => {
                    const date = endpoint === "start" ? startDate : endDate;
                    const label =
                      endpoint === "start" ? "Start date" : "End date";

                    return (
                      <button
                        key={endpoint}
                        type="button"
                        aria-label={`Select ${label.toLowerCase()}`}
                        aria-expanded={openDatePicker === endpoint}
                        onClick={() =>
                          setOpenDatePicker((current) =>
                            current === endpoint ? null : endpoint,
                          )
                        }
                        className="flex h-[48px] w-full items-center gap-[10px] rounded-[6px] border border-[#E5E7EB] bg-[#F7F7F7] px-[16px] text-left text-[12px] text-[#8A8A8A]"
                      >
                        <CalendarIcon
                          className="h-[18px] w-[18px]"
                          color="#8A8A8A"
                        />
                        <span className="text-[#8A8A8A]">
                          {date ? date.toLocaleDateString() : label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {openDatePicker && (
                  <Calendar
                    value={
                      openDatePicker === "start" ? startDate : endDate
                    }
                    onChange={selectRangeDate}
                  />
                )}
              </div>

              <Select
                label="Format"
                value={format}
                onValueChange={setFormat}
                className="w-full"
                options={[
                  { value: "pdf", label: "PDF" },
                  { value: "xlsx", label: "XLSX" },
                  { value: "csv", label: "CSV" },
                ]}
              />
            </div>

            <div className="grid grid-cols-2 gap-[16px] pt-[16px]">
              <Button
                variant="secondary"
                size="md"
                onClick={() => setSelectedReport(null)}
                className="!h-[52px] !w-full !rounded-[8px] !bg-[#F7F7F7] !text-[14px] !font-[600] !text-[#6C6C6C] hover:!bg-[#EEEEEE]"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handleGenerate}
                className="!h-[52px] !w-full !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600] hover:!bg-[#00483F]"
              >
                Generate
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
