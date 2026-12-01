"use client";

import Card from "@/components/card";
import {
  DeactivateIcon,
  DeleteIcon,
  VerifyIcon,
} from "@/components/icons/svgs";
import StaffIssueTable from "@/components/staff/staff-issue-table";
import StaffLeaveTable from "@/components/staff/staff-leave-table";
import StaffOverview from "@/components/staff/staff-overview";
import StaffPerformance from "@/components/staff/staff-performance";
import StaffPermissions from "@/components/staff/staff-permissions";
import Badge from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import {
  NavTabsList,
  NavTabsTrigger,
  Tabs,
  TabsContent,
} from "@/components/ui/tabs";
import React, { useState } from "react";

export default function StaffDetails() {
  const [deactivate, setDeactivate] = useState(false);
  const [deactivateSuccess, setDeactivateSuccess] = useState(false);
  const [remove, setRemove] = useState(false);
  const [removeSuccess, setRemoveSuccess] = useState(false);

  const handleDeactivate = () => {
    setDeactivate(false);
    setDeactivateSuccess(true);
  };

  const handleRemove = () => {
    setRemove(false);
    setRemoveSuccess(true);
  };

  return (
    <div className="space-y-[24px]">
      <Breadcrumb firstTab="Staff" secondTab="Overview" />

      <div className="flex justify-between items-center max-lg:grid max-lg:grid-cols-1 gap-[24px]">
        <div className="flex items-center gap-[12px]">
          <div className="w-[40px] h-[40px] rounded-[8px] py-[16px] bg-[#D6F0DF] px-[17px] flex justify-center items-center">
            <p className="font-[600] text-[16px] text-[#024E44]">TA</p>
          </div>

          <div className="space-y-[4px]">
            <div className="flex items-center gap-[10px]">
              <p className="font-[600] text-[16px] text-[#131313]">
                Tobi Adeyanju
              </p>
              <Badge variant="active">Active</Badge>
            </div>
            <div className="font-[500] text-[14px] text-[#6C6C6C]">
              Cashier · Joined 12 Jan 2026
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[16px] max-lg:grid-cols-1">
          <Button
            onClick={() => setDeactivate(true)}
            size="md"
            variant="deactivate"
          >
            Deactivate
          </Button>

          <Button onClick={() => setRemove(true)} size="md" variant="danger">
            Remove
          </Button>
        </div>
      </div>

      <Tabs defaultValue="Overview">
        <Card className="!rounded-[16px] !p-[16px] mb-[12px] overflow-x-scroll ">
          <NavTabsList>
            <NavTabsTrigger value="Overview">Overview</NavTabsTrigger>
            <NavTabsTrigger value="Performance">Performance</NavTabsTrigger>
            <NavTabsTrigger value="Leave">Leave</NavTabsTrigger>
            <NavTabsTrigger value="Issues">Issues</NavTabsTrigger>
            <NavTabsTrigger value="Permissions">Permissions</NavTabsTrigger>
          </NavTabsList>
        </Card>

        <TabsContent value="Overview">
          <StaffOverview />
        </TabsContent>

        <TabsContent value="Performance">
          <StaffPerformance />
        </TabsContent>

        <TabsContent value="Leave">
          <StaffLeaveTable />
        </TabsContent>

        <TabsContent value="Issues">
          <StaffIssueTable />
        </TabsContent>

        <TabsContent value="Permissions">
          <StaffPermissions />
        </TabsContent>
      </Tabs>

      <Modal open={deactivate} onOpenChange={setDeactivate}>
        <div className="space-y-[64px]">
          <div className="flex flex-col items-center gap-[40px]">
            <DeactivateIcon />
            <div className="space-y-[8px] text-center">
              <p className="font-[600] text-[24px] text-[#CB1A14]">
                Deactivate Staff Account?
              </p>

              <p className="font-[500] text-[16px] text-[#363636] text-center">
                You are about to deactivate a staff member. <br />
                Are you you want to deactivate this staff member?
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[16px]">
            <Button onClick={() => setDeactivate(false)} variant="secondary">
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeactivate}>
              Deactivate Account
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={deactivateSuccess}
        onOpenChange={setDeactivateSuccess}
        className="!rounded-[16px] !p-6 sm:!p-8"
      >
        <div className="flex flex-col items-center gap-[64px]">
          <div className="flex flex-col items-center gap-[24px]">
            <VerifyIcon color="#04907E" />
            <div className="flex flex-col items-center gap-[8px] text-center">
              <h2 className="text-[24px] font-[600] text-[#04907E]">
                Staff account deactivated successfully!
              </h2>
              <p className="text-[16px] font-[400] text-[#363636]">
                This staff account would seize to <br /> opeerate in the staff
                mobile app
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => setDeactivateSuccess(false)}
            className="!h-[52px] !w-full !max-w-[362px] !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600] hover:!bg-[#00483F]"
          >
            Done
          </Button>
        </div>
      </Modal>

      <Modal open={remove} onOpenChange={setRemove}>
        <div className="space-y-[64px]">
          <div className="flex flex-col items-center gap-[24px]">
            <DeleteIcon width={40} height={40} color="#CB1A14" />
            <div className="space-y-[8px] text-center">
              <p className="font-[600] text-[24px] text-[#CB1A14]">
                Remove Staff Account
              </p>

              <p className="font-[500] text-[16px] text-[#363636] text-center">
                Are you sure you want to remove this staff as your staff member?
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[16px]">
            <Button onClick={() => setRemove(false)} variant="secondary">
              Cancel
            </Button>
            <Button variant="danger" onClick={handleRemove}>
              Remove Account
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={removeSuccess}
        onOpenChange={setRemoveSuccess}
        className="!rounded-[16px] !p-6 sm:!p-8"
      >
        <div className="flex flex-col items-center gap-[64px]">
          <div className="flex flex-col items-center gap-[24px]">
            <VerifyIcon color="#04907E" />
            <div className="flex flex-col items-center gap-[8px] text-center">
              <h2 className="text-[24px] font-[600] text-[#04907E]">
                Staff account removed successfully!
              </h2>
              <p className="text-[16px] font-[400] text-[#363636]">
                This staff account would no longer be able to access the staff
                app{" "}
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => setRemoveSuccess(false)}
            className="!h-[52px] !w-full !max-w-[362px] !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600] hover:!bg-[#00483F]"
          >
            Done
          </Button>
        </div>
      </Modal>
    </div>
  );
}
