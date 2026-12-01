import React from "react";
import Header from "../layouts/header";
import { NavTabsList, NavTabsTrigger, Tabs, TabsContent } from "../ui/tabs";
import Card from "../card";
import AllLeaveRequest from "./all-leave-request";

export default function LeaveRequest() {
  return (
    <div className="space-y-[24px]">
      <Header
        heading="Leave Requests"
        subHeading="Approve or decline leave request from your team"
      />

      <Tabs defaultValue="All">
        <Card className="!rounded-[16px] !py-[24px] !px-[16px] mb-[16px]">
          <NavTabsList>
            <NavTabsTrigger value="All">All</NavTabsTrigger>
            <NavTabsTrigger value="Pending">Pending</NavTabsTrigger>
            <NavTabsTrigger value="Approved">Approved</NavTabsTrigger>
            <NavTabsTrigger value="Declined">Declined</NavTabsTrigger>
          </NavTabsList>
        </Card>

        <TabsContent value="All">
          <AllLeaveRequest />
        </TabsContent>

        <TabsContent value="Pending">
          <AllLeaveRequest initialStatusFilter="Pending" />
        </TabsContent>

        <TabsContent value="Approved">
          <AllLeaveRequest initialStatusFilter="Approved" />
        </TabsContent>

        <TabsContent value="Declined">
          <AllLeaveRequest initialStatusFilter="Declined" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
