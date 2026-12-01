import React, { Suspense } from "react";
import ReportDetailsPage from "./report-details-page";

export default function page() {
  return (
    <Suspense fallback="Loading Page.....">
      <ReportDetailsPage />
    </Suspense>
  );
}
``;
