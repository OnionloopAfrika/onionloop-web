"use client";

import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMemo, useState } from "react";

import { useRouter } from "next/navigation";
import { SearchInput } from "@/components/ui/search-input";
import { Modal } from "@/components/ui/modal";
import { CalendarIcon, VerifyIcon } from "@/components/icons/svgs";
import { Calendar } from "@/components/ui/calendar";
import Select from "@/components/ui/select";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Badge from "@/components/ui/badge";
import Switch from "@/components/ui/switch";

type ReportStatus = "Ready" | "Failed";

interface ReportHistoryItem {
  id: string;
  name: string;
  generatedBy: string;
  date: string;
  dateLabel: string;
  status: ReportStatus;
}

const REPORT_DATE = "2026-05-19";
const REPORT_DATE_LABEL = "May 19,2026 at 09:15am";
const REPORT_GENERATOR = "Margaret Adekola";

const REPORT_HISTORY: ReportHistoryItem[] = [
  {
    id: "sales-revenue-report",
    name: "Sales & Revenue Report (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Ready",
  },
  {
    id: "daily-sales-summary",
    name: "Daily Sales Summary (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Ready",
  },
  {
    id: "weekly-profit-report",
    name: "Weekly Profit Report (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Ready",
  },
  {
    id: "staff-performance-report",
    name: "Staff Performance Report (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Failed",
  },
  {
    id: "inventory-expiry-report-1",
    name: "Inventory & Expiry Report (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Ready",
  },
  {
    id: "inventory-expiry-report-2",
    name: "Inventory & Expiry Report (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Ready",
  },
  {
    id: "inventory-expiry-report-3",
    name: "Inventory & Expiry Report (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Ready",
  },
  {
    id: "full-order-export",
    name: "Full Order Export (CSV)",
    generatedBy: REPORT_GENERATOR,
    date: REPORT_DATE,
    dateLabel: REPORT_DATE_LABEL,
    status: "Failed",
  },
];

const statusOptions = [
  { value: "all", label: "Status: All" },
  { value: "Ready", label: "Ready" },
  { value: "Failed", label: "Failed" },
];

const statusVariants = {
  Ready: "ready",
  Failed: "failed",
} as const;

const formatDateInput = (date: Date) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
};

const formatDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
export default function ReportHistory() {
  const [query, setQuery] = useState("");
  const [selectedReport, setSelectedReport] =
    useState<ReportHistoryItem | null>(null);
  const [generatedReport, setGeneratedReport] =
    useState<ReportHistoryItem | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [historyDate, setHistoryDate] = useState<Date>();
  const [statusFilter, setStatusFilter] = useState("all");
  const [isHistoryCalendarOpen, setIsHistoryCalendarOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [format, setFormat] = useState("pdf");
  const [segment, setSegment] = useState("all");
  const [scheduleReport, setScheduleReport] = useState(true);
  const [frequency, setFrequency] = useState("monthly");
  const [sendTo, setSendTo] = useState("magaretadekola@gmail.com");

  const openReportModal = (report: ReportHistoryItem) => {
    setSelectedDate(undefined);
    setIsCalendarOpen(false);
    setFormat("pdf");
    setSegment("all");
    setScheduleReport(true);
    setFrequency("monthly");
    setSendTo("magaretadekola@gmail.com");
    setSelectedReport(report);
  };

  const handleGenerate = () => {
    if (!selectedReport) return;

    setSelectedReport(null);
    setIsCalendarOpen(false);
    setGeneratedReport(selectedReport);
  };

  const filteredReports = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = historyDate ? formatDateKey(historyDate) : undefined;

    return REPORT_HISTORY.filter((report) => {
      const matchesSearch =
        !searchTerm ||
        [report.name, report.generatedBy, report.dateLabel, report.status].some(
          (value) => value.toLowerCase().includes(searchTerm),
        );
      const matchesStatus =
        statusFilter === "all" || report.status === statusFilter;
      const matchesDate = !dateKey || report.date === dateKey;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [historyDate, query, statusFilter]);

  const router = useRouter();

  const handleReportRowClick = (report: ReportHistoryItem) => {
    openReportModal(report);
  };

  return (
    <>
      <section className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm">
        <div className="space-y-[24px] border-b border-[#E5E7EB] p-[20px]">
          <div className="space-y-[8px]">
            <h2 className="font-[600] text-[16px] text-[#131313]">
              Report History
            </h2>
            <p className="font-[400] text-[12px] text-[#6C6C6C]">
              Click to preview a report before downloading
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[8px] max-lg:grid max-lg:grid-cols-1">
            <div className="">
              <SearchInput
                placeholder="Search report"
                value={query}
                onChange={setQuery}
              />
            </div>
            <div className="">
              <Select
                options={statusOptions}
                value={statusFilter}
                onValueChange={setStatusFilter}
                placeholder="Status: All"
              />
            </div>
            <div className="relative w-[134px] max-lg:w-full">
              <Input
                type="text"
                aria-label="Filter reports by date"
                value={historyDate ? formatDateInput(historyDate) : ""}
                placeholder="08-06-2026"
                className="!border !bg-[#f7f7f7] !border-[#E5E7EB]"
                readOnly
                icon={
                  <button
                    type="button"
                    aria-label="Open report date calendar"
                    aria-expanded={isHistoryCalendarOpen}
                    onClick={() =>
                      setIsHistoryCalendarOpen((isOpen) => !isOpen)
                    }
                    className="flex items-center text-[#8A8A8A]"
                  >
                    <CalendarIcon className="h-4 w-4" />
                  </button>
                }
              />
              {isHistoryCalendarOpen && (
                <div className="absolute left-0 top-full z-[60] mt-2">
                  <Calendar
                    value={historyDate}
                    onChange={(date) => {
                      setHistoryDate(date);
                      setIsHistoryCalendarOpen(false);
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <Table style={{ minWidth: "900px" }}>
            <TableHeader>
              <TableRow>
                <TableHead style={{ width: "30%" }}>Report</TableHead>
                <TableHead style={{ width: "19%" }}>Generated by</TableHead>
                <TableHead style={{ width: "24%" }}>Date</TableHead>
                <TableHead style={{ width: "12%" }}>Status</TableHead>
                <TableHead aria-label="Actions" style={{ width: "15%" }} />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.length > 0 ? (
                filteredReports.map((report) => (
                  <TableRow
                    key={report.id}
                    onClick={() => handleReportRowClick(report)}
                    onKeyDown={(event) => {
                      if (
                        event.target === event.currentTarget &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        handleReportRowClick(report);
                      }
                    }}
                    tabIndex={0}
                    aria-label={`Open ${report.name} details`}
                  >
                    <TableCell>{report.name}</TableCell>
                    <TableCell>{report.generatedBy}</TableCell>
                    <TableCell>{report.dateLabel}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[report.status]}>
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          router.push(`/crew/reports/${report.id}`);
                        }}
                        className="inline-flex items-center gap-[10px] font-[500] text-[14px] text-[#04907E] hover:text-[#037A6A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E] cursor-pointer"
                        aria-label={`Preview ${report.name}`}
                      >
                        Preview
                        <svg
                          aria-hidden="true"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M4 12H20M20 12L13 5M20 12L13 19"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5}>
                    No reports match your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </section>

      <Modal
        open={selectedReport !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedReport(null);
            setIsCalendarOpen(false);
          }
        }}
        size="md"
        className="!max-w-[650px] !rounded-[16px] !p-6 sm:!p-8"
      >
        {selectedReport && (
          <div className="space-y-[32px]">
            <div className="space-y-[12px] text-center">
              <h2 className="text-[24px] font-[600] text-[#131313]">
                {selectedReport.name.replace(/ \(CSV\)$/, "")}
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
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Select report date"
                    aria-expanded={isCalendarOpen}
                    onClick={() => setIsCalendarOpen((open) => !open)}
                    className="flex h-[48px] w-full items-center gap-[10px] rounded-[6px] border border-[#E5E7EB] bg-[#F7F7F7] px-[16px] text-left text-[12px] text-[#8A8A8A]"
                  >
                    <CalendarIcon
                      className="h-[18px] w-[18px]"
                      color="#8A8A8A"
                    />
                    <span>
                      {selectedDate
                        ? selectedDate.toLocaleDateString()
                        : "Select date"}
                    </span>
                  </button>
                  {isCalendarOpen && (
                    <div className="absolute left-0 top-full z-[60] mt-2">
                      <Calendar
                        value={selectedDate}
                        onChange={(date) => {
                          setSelectedDate(date);
                          setIsCalendarOpen(false);
                        }}
                      />
                    </div>
                  )}
                </div>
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

              <Select
                label="Segment filter"
                value={segment}
                onValueChange={setSegment}
                className="w-full"
                options={[
                  { value: "all", label: "All segments" },
                  { value: "agents", label: "Agents" },
                  { value: "merchants", label: "Merchants" },
                ]}
              />

              <div className="space-y-[24px]">
                <div className="space-y-[8px]">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      id="schedule-report-label"
                      className="font-[600] text-[12px] text-[#131313]"
                    >
                      Schedule This Report
                    </label>
                    <Switch
                      id="schedule-report"
                      aria-labelledby="schedule-report-label"
                      size="sm"
                      checked={scheduleReport}
                      onCheckedChange={setScheduleReport}
                    />
                  </div>
                  <p className="text-[12px] text-[#6C6C6C]">
                    Runs automatically and emails you — no need to come back and
                    click Generate.
                  </p>
                </div>

                {scheduleReport && (
                  <div className="space-y-[24px]">
                    <Select
                      label="Frequency"
                      value={frequency}
                      onValueChange={setFrequency}
                      className="w-full"
                      options={[
                        { value: "daily", label: "Daily" },
                        { value: "weekly", label: "Weekly" },
                        {
                          value: "monthly",
                          label: "Monthly - 1st of every month",
                        },
                      ]}
                    />

                    <Input
                      label="Send to"
                      type="email"
                      value={sendTo}
                      onChange={(event) => setSendTo(event.target.value)}
                      className="!bg-[#f7f7f7]"
                    />
                  </div>
                )}
              </div>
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

      <Modal
        open={generatedReport !== null}
        onOpenChange={(open) => {
          if (!open) setGeneratedReport(null);
        }}
        className="!rounded-[16px] !p-6 sm:!p-8"
      >
        {generatedReport && (
          <div className="flex flex-col items-center gap-[64px]">
            <div className="flex flex-col items-center gap-[24px]">
              <VerifyIcon color="#04907E" />
              <div className="flex flex-col items-center gap-[8px] text-center">
                <div className=" mx-auto">
                  <h2 className="text-[24px] font-[600] text-[#04907E] text-center">
                    {generatedReport.name} <br /> Generated Successfully!
                  </h2>
                </div>

                <p className="text-[16px] font-[400] text-[#363636]">
                  The report has been added in the report history
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={() => setGeneratedReport(null)}
              className="!h-[52px] !w-full !max-w-[362px] !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600] hover:!bg-[#00483F]"
            >
              Done
            </Button>
          </div>
        )}
      </Modal>
    </>
  );
}
