"use client";

import { useMemo, useState } from "react";
import { CalendarIcon, VerifyIcon } from "@/components/icons/svgs";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import Input from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import Select from "@/components/ui/select";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type LeaveStatus = "Pending" | "Approved" | "Declined";

interface LeaveRequest {
  id: string;
  staff: string;
  type: string;
  reason: string;
  date: string;
  dateKey: string;
  status: LeaveStatus;
}

const initialLeaveRequests: LeaveRequest[] = [
  {
    id: "leave-1",
    staff: "Titi Folarin",
    type: "Casual Leave",
    reason: "Family event",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Approved",
  },
  {
    id: "leave-2",
    staff: "Kemi Ojo",
    type: "Sick Leave",
    reason: "Medical",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Pending",
  },
  {
    id: "leave-3",
    staff: "Kemi Ojo",
    type: "Annual Leave",
    reason: "Personal",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Pending",
  },
  {
    id: "leave-4",
    staff: "Titi Folarin",
    type: "Annual Leave",
    reason: "Wedding",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Declined",
  },
];

const pendingLeaveRequests: LeaveRequest[] = [
  initialLeaveRequests[1],
  { ...initialLeaveRequests[1], id: "leave-2-duplicate" },
  initialLeaveRequests[2],
];

const approvedLeaveRequests = initialLeaveRequests.map((request) => ({
  ...request,
  status: "Approved" as const,
}));

const requestsByInitialFilter: Record<LeaveStatus | "all", LeaveRequest[]> = {
  all: initialLeaveRequests,
  Pending: pendingLeaveRequests,
  Approved: approvedLeaveRequests,
  Declined: initialLeaveRequests,
};

const typeOptions = [
  { value: "all", label: "Type: All" },
  { value: "Annual Leave", label: "Type: Annual Leave" },
  { value: "Casual Leave", label: "Type: Casual Leave" },
  { value: "Sick Leave", label: "Type: Sick Leave" },
];

const statusOptions = [
  { value: "all", label: "Status: All" },
  { value: "Pending", label: "Status: Pending" },
  { value: "Approved", label: "Status: Approved" },
  { value: "Declined", label: "Status: Declined" },
];

const statusVariants = {
  Pending: "pending",
  Approved: "approved",
  Declined: "transfer_rejected",
} as const;

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const formatDateInput = (date: Date) =>
  `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

function StatusMark({ status }: { status: Exclude<LeaveStatus, "Pending"> }) {
  const isApproved = status === "Approved";

  return (
    <span
      aria-label={status}
      className={`inline-flex w-full justify-center ${
        isApproved ? "text-[#04907E]" : "text-[#CB1A14]"
      }`}
    >
      {isApproved ? (
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
        >
          <path
            d="m3.75 9.25 3.5 3.5 7-7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
        >
          <path
            d="m5 5 8 8m0-8-8 8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
}

export default function AllLeaveRequest({
  initialStatusFilter = "all",
}: {
  initialStatusFilter?: LeaveStatus | "all";
}) {
  const [requests, setRequests] = useState(
    () => requestsByInitialFilter[initialStatusFilter],
  );
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | "all">(
    initialStatusFilter,
  );
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [approvedStaffName, setApprovedStaffName] = useState<string | null>(
    null,
  );
  const [requestToReject, setRequestToReject] = useState<LeaveRequest | null>(
    null,
  );

  const filteredRequests = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = selectedDate ? formatDateKey(selectedDate) : undefined;

    return requests.filter((request) => {
      const matchesStaff = request.staff.toLowerCase().includes(searchTerm);
      const matchesType = typeFilter === "all" || request.type === typeFilter;
      const matchesStatus =
        statusFilter === "all" || request.status === statusFilter;
      const matchesDate = !dateKey || request.dateKey === dateKey;

      return matchesStaff && matchesType && matchesStatus && matchesDate;
    });
  }, [query, requests, selectedDate, statusFilter, typeFilter]);

  const updateStatus = (id: string, status: LeaveStatus) => {
    setRequests((currentRequests) =>
      currentRequests.map((request) =>
        request.id === id ? { ...request, status } : request,
      ),
    );
  };

  const handleApprove = (request: LeaveRequest) => {
    updateStatus(request.id, "Approved");
    setApprovedStaffName(request.staff);
  };

  const confirmRejection = () => {
    if (!requestToReject) return;

    updateStatus(requestToReject.id, "Declined");
    setRequestToReject(null);
  };

  return (
    <section className="overflow-visible rounded-[8px] bg-white">
      <div className=" max-lg:grid max-lg:grid-cols-1  relative z-20 flex flex-wrap items-center gap-[8px] border-b border-[#E5E7EB] p-[16px]">
        <div className="w-[350px] shrink-0 max-lg:w-full">
          <SearchInput
            placeholder="Search byEmployee..."
            value={query}
            onChange={setQuery}
          />
        </div>

        <div className="relative w-[150px] shrink-0 max-lg:w-full">
          <Input
            type="text"
            aria-label="Filter leave requests by date"
            value={selectedDate ? formatDateInput(selectedDate) : ""}
            placeholder="08-06-2026"
            readOnly
            className="!bg-[#f7f7f7] !border-[#E5E7EB] !text-[#A8A8A8] placeholder:text-[#A8A8A8]"
            icon={
              <button
                type="button"
                aria-label="Open leave date calendar"
                aria-expanded={isCalendarOpen}
                onClick={() => setIsCalendarOpen((isOpen) => !isOpen)}
                className="flex items-center text-[#8A8A8A]"
              >
                <CalendarIcon className="h-[16px] w-[16px]" />
              </button>
            }
          />

          {isCalendarOpen && (
            <div className="absolute left-0 top-full z-[100] mt-2">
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

        <div className="w-[120px] shrink-0 max-lg:w-full">
          <Select
            options={typeOptions}
            value={typeFilter}
            onValueChange={setTypeFilter}
            className="!w-full"
          />
        </div>

        <div className="w-[120px] shrink-0 max-lg:w-full">
          <Select
            options={statusOptions}
            value={statusFilter}
            onValueChange={(value) => {
              if (
                value === "all" ||
                value === "Pending" ||
                value === "Approved" ||
                value === "Declined"
              ) {
                setStatusFilter(value);
              }
            }}
            className="!w-full"
          />
        </div>
      </div>

      <div className="relative z-0 w-full overflow-x-auto">
        <Table style={{ minWidth: "980px", tableLayout: "fixed" }}>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "17%" }}>Staff</TableHead>
              <TableHead style={{ width: "17%" }}>Type</TableHead>
              <TableHead style={{ width: "17%" }}>Reason</TableHead>
              <TableHead style={{ width: "22%" }}>Date</TableHead>
              <TableHead style={{ width: "13%" }}>Status</TableHead>
              <TableHead style={{ width: "14%" }} aria-label="Actions" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>{request.staff}</TableCell>
                  <TableCell>{request.type}</TableCell>
                  <TableCell>{request.reason}</TableCell>
                  <TableCell>{request.date}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[request.status]}>
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {request.status === "Pending" ? (
                      <div className="flex items-center justify-center gap-[42px]">
                        <button
                          type="button"
                          onClick={() => handleApprove(request)}
                          className="whitespace-nowrap font-[600] text-[#04907E] text-[16px]  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04907E]"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => setRequestToReject(request)}
                          className="font-[600] whitespace-nowrap text-[#CB1A14] text-[16px]  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CB1A14]"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <StatusMark status={request.status} />
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6}>
                  No leave requests match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Modal
        open={approvedStaffName !== null}
        onOpenChange={(open) => {
          if (!open) setApprovedStaffName(null);
        }}
        className="!rounded-[16px]"
      >
        <div className="space-y-[64px] text-center">
          <div className="space-y-[24px]">
            <VerifyIcon className="mx-auto text-[#04907E]" />
            <div className="space-y-[8px]">
              <p className="font-[600] text-[24px] text-[#04907E]">
                Leave request approved successfully!
              </p>
              <p className="font-[500] text-[16px] text-[#363636]">
                {approvedStaffName} will be notified that her leave
                <br />
                request is successful
              </p>
            </div>
          </div>

          <Button
            className="mx-auto !max-w-[362px]"
            onClick={() => setApprovedStaffName(null)}
          >
            Done
          </Button>
        </div>
      </Modal>

      <Modal
        open={requestToReject !== null}
        onOpenChange={(open) => {
          if (!open) setRequestToReject(null);
        }}
        className="!rounded-[16px]"
      >
        <div className="space-y-[64px] text-center">
          <div className="space-y-[24px]">
            <svg
              aria-hidden="true"
              className="mx-auto"
              width="64"
              height="64"
              viewBox="0 0 64 64"
              fill="none"
            >
              <path
                d="M32 5 52 16.5a8 8 0 0 1 4 6.93v18.14a8 8 0 0 1-4 6.93L32 60 12 48.5a8 8 0 0 1-4-6.93V23.43a8 8 0 0 1 4-6.93L32 5Z"
                fill="#CB1A14"
              />
              <path
                d="M32 20v17"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="32" cy="45" r="2.5" fill="white" />
            </svg>
            <div className="space-y-[8px]">
              <p className="font-[600] text-[24px] text-[#CB1A14]">
                Leave request denied
              </p>
              <p className="font-[500] text-[16px] text-[#363636]">
                {requestToReject?.staff}&apos;s leave request won&apos;t be
                processed
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[16px]">
            <Button variant="secondary" onClick={confirmRejection}>
              Done
            </Button>
            <Button variant="danger" onClick={() => setRequestToReject(null)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
