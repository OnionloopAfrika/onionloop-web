import React from "react";
import Header from "../layouts/header";
import { NavTabsList, NavTabsTrigger, Tabs, TabsContent } from "../ui/tabs";
import Card from "../card";
import StaffIssuesTable from "./staff-issues-table";

export function StaffIssues() {
  return (
    <div className="space-y-[24px]">
      <Header
        heading="Staff Issues"
        subHeading="Every issues comes to you first. Technical issues can be escalated to onionloop while non technical ones you resolve yourself"
      />

      <Tabs defaultValue="All">
        <Card className="!py-[24px] !px-[16px] mb-[16px]">
          <NavTabsList>
            <NavTabsTrigger value="All">All</NavTabsTrigger>
            <NavTabsTrigger value="Technical">Technical</NavTabsTrigger>
            <NavTabsTrigger value="Non-Technical">Non Technical</NavTabsTrigger>
          </NavTabsList>
        </Card>

        <TabsContent value="All">
          <StaffIssuesTable />
        </TabsContent>

        <TabsContent value="Technical">
          <StaffIssuesTable initialTypeFilter="Technical" />
        </TabsContent>

        <TabsContent value="Non-Technical">
          <StaffIssuesTable initialTypeFilter="Non-technical" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
