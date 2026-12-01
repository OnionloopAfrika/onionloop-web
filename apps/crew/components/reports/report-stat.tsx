import React from "react";
import Card from "../card";

const REPORTS = [
  {
    title: "Daily Ops Summary",
    format: "PDF",
    description: "Queue counts, approvals, and actions taken today",
  },
  {
    title: "Weekly Profit Report",
    format: "XLSX",
    description: "Margin analysis and cost vs. revenue trend.",
  },
  {
    title: "Staff Performance Report",
    format: "CSV",
    description: "Sales and orders handled per staff member.",
  },
  {
    title: "Inventory & Expiry Report",
    format: "XLSX",
    description: "Stock levels, low-stock and expiring items.",
  },
  {
    title: "Full Order Export ",
    format: "CSV",
    description: "Every order this period, line by line.",
  },
  {
    title: "Transaction Report",
    format: "CSV",
    description: "Scan-to-pay, transfer, and cash reconciliation.",
  },
  {
    title: "Sales & Revenue Report",
    format: "XLSX",
    description:
      "Revenue trend, top products, and category breakdown over time.",
  },
];

export default function ReportStat() {
  return (
    <div className="grid grid-cols-3 gap-[16px] max-lg:grid-cols-1">
      {REPORTS.map((report) => (
        <Card
          key={report.title}
          className="space-y-[12px] rounded-[8px]  p-[16px] "
        >
          <div className="flex items-center justify-between gap-[16px]">
            <h2 className="font-[600] text-[16px] text-[#131313]">
              {report.title}
            </h2>
            <span className="rounded-[4px] bg-[#E7F6EC] px-[10px] py-[4px] font-[600] text-[12px] text-[#04907E]">
              {report.format}
            </span>
          </div>
          <p className="font-[400] text-[12px] text-[#6C6C6C]">
            {report.description}
          </p>
        </Card>
      ))}
    </div>
  );
}
