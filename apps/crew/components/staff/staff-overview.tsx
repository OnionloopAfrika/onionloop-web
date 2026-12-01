import React from "react";
import Card from "../card";
import { CardHeader } from "../layouts/card-header";

export default function StaffOverview() {
  return (
    <Card className="space-y-[24px]">
      <CardHeader title="Personal Details" />

      <div className="flex justify-between items-center w-[60%] max-lg:w-full max-lg:grid max-lg:grid-cols-1 max-lg:gap-[20px]">
        <div className="space-y-[20px]">
          <Details detail="Phone Number:" value="0803 221 4409" />
          <Details detail="Email:" value="tobi.a@gmail.com" />
          <Details detail="Address:" value="Plot 7, Oke-Ira, Ogba, Lagos" />
        </div>

        <div className="space-y-[20px]">
          <Details detail="Role:" value="Cashier" />
          <Details detail="Date of Birth:" value="14 May 1998" />
        </div>
      </div>
    </Card>
  );
}

type DetailsProp = {
  detail: string;
  value: string;
};

export const Details = ({ detail, value }: DetailsProp) => {
  return (
    <div className="space-y-[8px]">
      <p className="font-[400] text-[14px] text-[#6C6C6C]">{detail}</p>
      <p className="font-[600] text-[14px] text-[#363636]">{value}</p>
    </div>
  );
};
