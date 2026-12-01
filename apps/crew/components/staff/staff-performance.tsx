import React from "react";
import Card from "../card";
import StaffPerformanceTable from "./staff-performance-table";

export default function StaffPerformance() {
  const performance = [
    {
      value: "2",
      desc: "Orders handled",
    },

    {
      value: "₦8,800",
      desc: "Sales generated (successful)",
    },
  ];

  return (
    <div className="space-y-[24px]">
      <div className="grid grid-cols-2 gap-[16px] max-lg:grid-cols-1">
        {performance.map((item, i) => (
          <Card
            className="p-[12px] rounded-[8px] min-h-[82px] flex flex-col justify-between gap-[8px]"
            key={i}
          >
            <p className="font-[600] text-[20px] text-[#000000]">
              {item.value}
            </p>
            <p className="font-[500] text-[10px] text-[#6C6C6C]">{item.desc}</p>
          </Card>
        ))}
      </div>

      <StaffPerformanceTable />
    </div>
  );
}
