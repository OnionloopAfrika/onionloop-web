"use client";

import { useState } from "react";
import Card from "../card";
import Switch from "../ui/switch";

export default function StaffPermissions() {
  const [canViewProfit, setCanViewProfit] = useState(false);
  const [canUpdateStock, setCanUpdateStock] = useState(false);
  const [canAddProducts, setCanAddProducts] = useState(false);
  const [canViewReports, setCanViewReports] = useState(false);

  return (
    <Card className="space-y-[24px]">
      <div className="pb-[16px] border-b border-b-[#C7C7C7]">
        <p className="font-[600] text-[16px] text-[#363636]">
          Control what Tobi can see and do in the OnionCrew app, beyond taking
          orders (which every staff member can always do).
        </p>
      </div>

      <div className="space-y-[24px]">
        <div className="pb-[12px] flex justify-between items-start border-b border-b-[#C7C7C7]">
          <p className="font-[500] text-[14px] text-[#363636]">
            View profit & margin data
          </p>

          <Switch checked={canViewProfit} onCheckedChange={setCanViewProfit} />
        </div>

        <div className="pb-[12px] flex justify-between items-start border-b border-b-[#C7C7C7]">
          <p className="font-[500] text-[14px] text-[#363636]">
            Update stock levels
          </p>

          <Switch
            checked={canUpdateStock}
            onCheckedChange={setCanUpdateStock}
          />
        </div>

        <div className="pb-[12px] flex justify-between items-start border-b border-b-[#C7C7C7]">
          <p className="font-[500] text-[14px] text-[#363636]">
            Add new products to catalog
          </p>

          <Switch
            checked={canAddProducts}
            onCheckedChange={setCanAddProducts}
          />
        </div>

        <div className="pb-[12px] flex justify-between items-start ">
          <p className="font-[500] text-[14px] text-[#363636]">
            View business reports
          </p>

          <Switch
            checked={canViewReports}
            onCheckedChange={setCanViewReports}
          />
        </div>
      </div>
    </Card>
  );
}
