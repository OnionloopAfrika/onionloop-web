import React, { Suspense } from "react";
import StaffDetails from "./staff-details";

export default function page() {
  return (
    <Suspense fallback="Loading Staff Information.........">
      <StaffDetails />
    </Suspense>
  );
}
