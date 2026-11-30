import React from "react";
import Header from "../layouts/header";
import ReportStat from "./report-stat";
import ScheduleReports from "./shedule-reports";
import ReportHistory from "@/components/reports/report-history";

export default function ReportsPage() {
  return (
    <div className="space-y-[24px]">
      <Header
        heading="Reports"
        subHeading="Preview and export your sales and profit data — useful for your own records or when talking to your accountant."
      />

      <ReportStat />
      <ScheduleReports />
      <ReportHistory />
    </div>
  );
}
