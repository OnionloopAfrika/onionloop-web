"use client";

import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AggCallIcon,
  AggMessageIcon,
  CalendarIcon,
  LocationIcon,
  ProfileCardIcon,
  SuccessIcon,
  UploadIcon,
  VerifyIcon,
} from "@/components/icons/svgs";
import Button from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import Select from "@/components/ui/select";
import Textarea from "@/components/ui/textarea";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import Badge from "@/components/ui/badge";
import Input from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";

interface QueueItem {
  business_owner: string;
  business_name: string;
  phone_number: string;
  assigned_on: string;
  address: string;
  avatar: string;
}

const mockQueue: QueueItem[] = [
  {
    business_owner: "Joseph Maduabuchi",
    business_name: "De-Light SuperStores",
    phone_number: "+234 816 249 0242",
    assigned_on: "May 19,2026 at 09:15am",
    address: "16 Ijoko Road, Ota, Lagos",
    avatar: "/images/joshua.svg",
  },
  {
    business_owner: "Oladimeji Yemisi",
    business_name: "God's Owned Business",
    phone_number: "+234 816 249 0242",
    assigned_on: "May 19,2026 at 09:15am",
    address: "68 Lekki, Ajah, Lagos",
    avatar: "/images/ben.svg",
  },
  {
    business_owner: "John Chinedu",
    business_name: "Swift Logistics",
    phone_number: "+234 816 249 0242",
    assigned_on: "May 19,2026 at 09:15am",
    address: "2 Ojo str, akala , Lagos",
    avatar: "/images/agent.svg",
  },
  {
    business_owner: "Grace Wanjiku",
    business_name: "Emeka & co.",
    phone_number: "+234 816 249 0242",
    assigned_on: "May 19,2026 at 09:15am",
    address: "6 Isanlu str, Lagos",
    avatar: "/images/grace.svg",
  },
  {
    business_owner: "Joshua Agbasi",
    business_name: "Big Bites Restaurants",
    phone_number: "+234 816 249 0242",
    assigned_on: "May 19,2026 at 09:15am",
    address: "190 Tunde close, Lagos",
    avatar: "/images/joshua.svg",
  },
  {
    business_owner: "David Iwalewa",
    business_name: "Grace Beauty Hub",
    phone_number: "+234 816 249 0242",
    assigned_on: "May 19,2026 at 09:15am",
    address: "45 Unilag road, Lagos",
    avatar: "/images/tunde.svg",
  },
  {
    business_owner: "Hannah Nwankwo",
    business_name: "Prime Med. Pharmacy",
    phone_number: "+234 816 249 0242",
    assigned_on: "May 19,2026 at 09:15am",
    address: "87 Adekunle, Ojoh, Lagos",
    avatar: "/images/zinny.svg",
  },
];

const MONTH_MAP: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function parseBusinessDate(dateStr: string): Date {
  const match = dateStr.match(
    /^([A-Za-z]{3})\s+(\d{1,2}),(\d{4})\s+at\s+(.+)$/,
  );
  if (!match) return new Date(NaN);
  const [, mmm, dd, yyyy, time] = match;
  const month = MONTH_MAP[mmm];
  if (month === undefined) return new Date(NaN);
  const timeStr = time.trim();
  return new Date(
    `${yyyy}-${String(month + 1).padStart(2, "0")}-${String(dd).padStart(2, "0")}T${timeStr}`,
  );
}

export function VerificationQueue() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const [viewVerification, setViewVerification] = useState(false);
  const [verificationReview, setVerificationReview] = useState(false);
  const [success, setSuccess] = useState(false);

  const filteredQueue = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    return mockQueue.filter((item) => {
      if (searchQuery.trim() !== "") {
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          item.business_owner.toLowerCase().includes(q) ||
          item.business_name.toLowerCase().includes(q) ||
          item.phone_number.toLowerCase().includes(q) ||
          item.address.toLowerCase().includes(q) ||
          item.assigned_on.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      if (dateFilter) {
        const d = parseBusinessDate(item.assigned_on);
        if (isNaN(d.getTime())) return false;
        if (dateFilter === "this-month") {
          if (d.getMonth() !== currentMonth || d.getFullYear() !== currentYear)
            return false;
        } else if (dateFilter === "last-month") {
          if (d.getMonth() !== lastMonth || d.getFullYear() !== lastMonthYear)
            return false;
        }
      }

      return true;
    });
  }, [searchQuery, dateFilter]);

  return (
    <>
      <div className="w-full bg-white rounded-[12px] border border-[#E5E7EB] shadow-[0_8px_30px_rgb(0,0,0,0.04)] font-sans">
        <div className="flex  md:flex-row md:items-center gap-3 p-4 max-lg:grid max-lg:grid-cols-1">
          <div className="relative ">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              categories={[]}
              products={[]}
              employees={[]}
              chats={[]}
              placeholder="Search business name"
            />
          </div>

          <div className="relative !max-lg:w-full max-w-[150px] !max-lg:max-w-full ">
            <Input
              placeholder="22-11-2026"
              value={
                selectedDate
                  ? `${String(selectedDate.getDate()).padStart(2, "0")}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${selectedDate.getFullYear()}`
                  : ""
              }
              readOnly
              aria-haspopup="dialog"
              aria-expanded={isCalendarOpen}
              aria-controls="verification-date-calendar"
              onClick={() => setIsCalendarOpen((open) => !open)}
              className="border !bg-[#f7f7f7]  !h-[48px] !border-[#E5E7EB]  px-3 py-3 font-[500] text-[14px] text-[#A8A8A8]  cursor-pointer placeholder:font-[500] placeholder:text-[12px] placeholder:text-[#A8A8A8] "
              icon={<CalendarIcon />}
            />
            {isCalendarOpen && (
              <div
                id="verification-date-calendar"
                role="dialog"
                aria-label="Choose a date"
                className="absolute left-0 top-full z-50 mt-2 w-[min(345px,calc(100vw-32px))]"
              >
                <Calendar
                  value={selectedDate}
                  onChange={(date) => {
                    setSelectedDate(date);
                    setIsCalendarOpen(false);
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead></TableHead>
                <TableHead>Business Owner</TableHead>
                <TableHead>Business Name</TableHead>
                <TableHead>Phone Number</TableHead>
                <TableHead>Assigned On</TableHead>
                <TableHead>Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredQueue.map((item, i) => (
                <TableRow onClick={() => setViewVerification(true)} key={i}>
                  <TableCell>
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
                      <img
                        src={item.avatar}
                        alt={item.business_owner}
                        width={36}
                        height={36}
                        className="block h-full w-full object-cover"
                      />
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span className="text-[14px] font-[500] text-[#6C6C6C]">
                        {item.business_owner}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{item.business_name}</TableCell>
                  <TableCell>{item.phone_number}</TableCell>
                  <TableCell>{item.assigned_on}</TableCell>
                  <TableCell>{item.address}</TableCell>
                </TableRow>
              ))}
              {filteredQueue.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6}>
                    No items match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Modal
        title="View Verification Queue"
        description="The details below of user for their physical verification. "
        className2="border-b-0"
        className3="border-t-0"
        footer={
          <Button
            onClick={() => {
              (setViewVerification(false), setVerificationReview(true));
            }}
          >
            Review Verification
          </Button>
        }
        open={viewVerification}
        onOpenChange={setViewVerification}
      >
        <div className="space-y-[16px]">
          <div className="flex gap-[16px] items-start  pb-[16px] border-b border-b-[#C7C7C7]">
            <Image src={"/images/de-light.svg"} width={40} height={40} alt="" />
            <div className=" w-full space-y-[16px]">
              <div className="flex justify-between items-center">
                <p className="font-[600] text-[14px] text-[#131313]">
                  De-Light SuperStores
                </p>
                <p className="font-[400] text-[10px] text-[#6C6C6C]">
                  May 19,2026 at 09:15am
                </p>
              </div>

              <div className="space-y-[8px]">
                <div className="flex justify-between items-center">
                  <div className="flex gap-[8px] items-center">
                    <ProfileCardIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      Joseph Maduabuchi
                    </span>
                  </div>

                  <div className="flex gap-[8px] items-center">
                    <AggCallIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      +234 816 249 0242
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-[8px] items-center">
                    <AggMessageIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      josephmaduabuchi@gmail.com
                    </span>
                  </div>

                  <div className="flex gap-[8px] items-center">
                    <LocationIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      653, Allen adekunle, Ogba, Lagos, Nigeria
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <p className="font-[500] text-[12px] text-[#6C6C6C]">
              Verification Status:
            </p>

            <Badge variant="unverified"> Unverified</Badge>
          </div>
        </div>
      </Modal>

      <Modal
        open={verificationReview}
        onOpenChange={setVerificationReview}
        title="Review Verification"
        description="Review the details below of user for their physical verification. "
        className2="border-b-0"
        className3="border-t-0"
        footer={
          <div className="grid grid-cols-2 gap-[16px]">
            <Button
              onClick={() => setVerificationReview(false)}
              variant="ghost"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                (setVerificationReview(false), setSuccess(true));
              }}
            >
              Submit
            </Button>
          </div>
        }
      >
        <div className="space-y-[16px]">
          <div className="flex gap-[16px] items-start  pb-[16px] border-b border-b-[#C7C7C7]">
            <Image src={"/images/de-light.svg"} width={40} height={40} alt="" />
            <div className=" w-full space-y-[16px]">
              <div className="flex justify-between items-center">
                <p className="font-[600] text-[14px] text-[#131313]">
                  De-Light SuperStores
                </p>
                <p className="font-[400] text-[10px] text-[#6C6C6C]">
                  May 19,2026 at 09:15am
                </p>
              </div>

              <div className="space-y-[8px]">
                <div className="flex justify-between items-center">
                  <div className="flex gap-[8px] items-center">
                    <ProfileCardIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      Joseph Maduabuchi
                    </span>
                  </div>

                  <div className="flex gap-[8px] items-center">
                    <AggCallIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      +234 816 249 0242
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-[8px] items-center">
                    <AggMessageIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      josephmaduabuchi@gmail.com
                    </span>
                  </div>

                  <div className="flex gap-[8px] items-center">
                    <LocationIcon className="text-[#8A8A8A]" />{" "}
                    <span className="font-[500] text-[12px] text-[#6C6C6C]">
                      653, Allen adekunle, Ogba, Lagos, Nigeria
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-[500] text-[12px] text-[#6C6C6C]">
              To have your verification approved, please provide the following
              details.
            </p>
            <Badge variant="unverified"> Unverified</Badge>
          </div>

          <div className="space-y-[48px]">
            <div className="space-y-[20px]">
              <div className="space-y-[1px]">
                <p className="font-[600] text-[14px] text-[#131313]">
                  Verification Evidence{" "}
                </p>
                <p className="font-[500] text-[12px] text-[#6C6C6C]">
                  Upload image captured during business visit.
                </p>
              </div>

              <div className="w-full h-[221px] border border-dashed border-[#04907E] rounded-[6px] bg-[#E7F6EC] flex items-center justify-center p-4">
                <div className="flex flex-col gap-[10px] items-center">
                  <div className="bg-[#B5E3C4] flex justify-center items-center p-[10px] rounded-[8px]">
                    <UploadIcon className="text-[#04907E]" />
                  </div>

                  <div className="space-y-[7px] text-center">
                    <p className="font-[600] text-[14px] text-[#131313]">
                      Drag & drop your file here or{" "}
                      <span className="text-[#04907E]">click to browse</span>
                    </p>

                    <p className="font-[600] text-[14px] text-[#6C6C6C]">
                      PNG, JPG or PDF ~ Max size 10MB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-[20px]">
              <div className="space-y-[1px]">
                <p className="font-[600] text-[14px] text-[#131313] flex items-center">
                  Verification Evidence{" "}
                  <span className="font-[500] text-[14px] text-[#6C6C6C]">
                    (Optional)
                  </span>
                </p>
                <p className="font-[500] text-[12px] text-[#6C6C6C]">
                  Share observations from your visit to support the verification
                  process.{" "}
                </p>
              </div>

              <Textarea placeholder="Add observation from your visit..." />
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        footer={<Button onClick={() => setSuccess(false)} children="Done" />}
        open={success}
        onOpenChange={setSuccess}
      >
        <div className="flex flex-col gap-[24px] items-center">
          <VerifyIcon color="#04907E" />

          <div className="flex flex-col gap-[8px] items-center">
            <p className="font-[700] text-[24px] text-primary-color">
              Verification Review Submitted
            </p>
            <p className="font-[500] text-[14px] text-[#363636] text-center">
              Your verification details have been submitted successfully, we
              will verify and get back to you in 2-3days
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}
