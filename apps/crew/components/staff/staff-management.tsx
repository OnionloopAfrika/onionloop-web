"use client";

import { Suspense, useCallback, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Header from "../layouts/header";
import StaffTable from "./staff-table";
import { Modal } from "../ui/modal";
import Button from "../ui/button";
import Input from "../ui/input";
import Select from "../ui/select";
import { VerifyIcon } from "../icons/svgs";

// URL contract: ?action=add-staff opens the "Invite New Staff" modal
const ACTION_PARAM = "action";
const ADD_STAFF_ACTION = "add-staff";

function StaffManagementContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [staffAdded, setStaffAdded] = useState(false);

  // Modal state lives in the URL, so copy/paste, refresh and back/forward all work
  const newStaff = searchParams.get(ACTION_PARAM) === ADD_STAFF_ACTION;

  const setNewStaff = useCallback(
    (nextOpen: boolean) => {
      const params = new URLSearchParams(searchParams.toString());
      if (nextOpen) {
        params.set(ACTION_PARAM, ADD_STAFF_ACTION);
      } else {
        params.delete(ACTION_PARAM);
      }
      const query = params.toString();
      const url = query ? `${pathname}?${query}` : pathname;

      if (nextOpen) {
        // push: browser back button closes the modal
        router.push(url, { scroll: false });
      } else {
        // replace: closing doesn't leave a stale "open" entry behind
        router.replace(url, { scroll: false });
      }
    },
    [pathname, router, searchParams],
  );

  const handleAddStaff = () => {
    setNewStaff(false);
    setStaffAdded(true);
  };

  return (
    <div className="space-y-[24px]">
      <div className="flex justify-between items-center max-lg:grid max-lg:grid-cols-1 gap-[16px]">
        <Header
          heading="Staff Management"
          subHeading="Manage your team, role and app access"
        />

        <button
          onClick={() => setNewStaff(true)}
          className="bg-[#024E44] py-[8px] cursor-pointer px-[16px] rounded-[8px] font-[500] text-[16px] text-white"
        >
          Add New Staff
        </button>
      </div>

      <StaffTable />

      <Modal
        open={newStaff}
        onOpenChange={setNewStaff}
        title="Invite New Staff"
        description="They will receive an invite to download the onionloop staff app"
        footer={
          <div className="grid grid-cols-2 gap-[16px]">
            <Button onClick={() => setNewStaff(false)} variant="secondary">
              Cancel
            </Button>
            <Button onClick={handleAddStaff} variant="primary">
              Add staff member
            </Button>
          </div>
        }
      >
        <div className="space-y-[40px]">
          <div className="space-y-[32px]">
            <div className="grid grid-cols-2 gap-[16px] max-lg:grid-cols-1 max-lg:gap-[32px]">
              <Input label="First Name" placeholder="Enter First Name" />
              <Input label="Last Name" placeholder="Enter Last Name" />
            </div>

            <div className="grid grid-cols-2 gap-[16px] max-lg:grid-cols-1 max-lg:gap-[32px]">
              <Input label="Email Address" placeholder="Enter Address" />
              <Input label="Phone Number" placeholder="Enter Phone Number" />
            </div>

            <Select
              className="w-full !border !border-[#C7C7C7] !bg-[#F7F7F7] "
              label="Role"
              placeholder="Select Role"
            />

            <Input label="Create Username" placeholder="Enter First Name" />

            <Input label="Create Password" placeholder="Enter Password" />
          </div>

          <div className="p-[16px] rounded-[6px] bg-[#E7F6EC]">
            <p className="font-[400] text-[14px] text-[#04802E]">
              Share this username and password with your staff directly -
              there’s no separate sign up for them. You can set what they’re
              allowed to see and do from their profile after adding them.
            </p>
          </div>
        </div>
      </Modal>

      <Modal
        open={staffAdded}
        onOpenChange={setStaffAdded}
        className="!rounded-[16px] !p-6 sm:!p-8"
      >
        <div className="flex flex-col items-center gap-[64px]">
          <div className="flex flex-col items-center gap-[24px]">
            <VerifyIcon color="#04907E" />
            <div className="flex flex-col items-center gap-[8px] text-center">
              <h2 className="text-[24px] font-[600] text-[#04907E]">
                Staff member added successfully!
              </h2>
              <p className="text-[16px] font-[400] text-[#363636]">
                The new staff member has been added to your team.
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => setStaffAdded(false)}
            className="!h-[52px] !w-full !max-w-[362px] !rounded-[8px] !bg-[#00574D] !text-[14px] !font-[600] hover:!bg-[#00483F]"
          >
            Done
          </Button>
        </div>
      </Modal>
    </div>
  );
}

// useSearchParams requires a Suspense boundary in the App Router
export default function StaffManagement() {
  return (
    <Suspense fallback={null}>
      <StaffManagementContent />
    </Suspense>
  );
}