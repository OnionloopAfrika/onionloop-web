"use client";

import { useMemo, useState } from "react";
import { CalendarIcon } from "@/components/icons/svgs";
import Badge, { type BadgeVariant } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import Input from "@/components/ui/input";
import { SearchInput } from "@/components/ui/search-input";
import Select from "@/components/ui/select";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type LeaveStatus = "Approved" | "Declined";

interface StaffLeave {
  id: string;
  type: string;
  reason: string;
  date: string;
  dateKey: string;
  status: LeaveStatus;
}

const staffLeaves: StaffLeave[] = [
  {
    id: "leave-personal",
    type: "Personal",
    reason: "I will be attending my cousins wedding\nin abuja",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Approved",
  },
  {
    id: "leave-sick-1",
    type: "Sick",
    reason: "I will be attending my cousins wedding\nin abuja",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Declined",
  },
  {
    id: "leave-sick-2",
    type: "Sick",
    reason: "I will be attending my cousins wedding\nin abuja",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Declined",
  },
  {
    id: "leave-sick-3",
    type: "Sick",
    reason: "I will be attending my cousins wedding\nin abuja",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Declined",
  },
];

const statusOptions = [
  { value: "all", label: "Status: All" },
  { value: "Approved", label: "Status: Approved" },
  { value: "Declined", label: "Status: Declined" },
];

const statusVariants: Record<LeaveStatus, BadgeVariant> = {
  Approved: "approved",
  Declined: "transfer_rejected",
};

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const formatDateInput = (date: Date) =>
  `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

export default function StaffLeaveTable() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const filteredLeaves = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = selectedDate ? formatDateKey(selectedDate) : undefined;

    return staffLeaves.filter((leave) => {
      const matchesSearch = [leave.type, leave.reason].some((value) =>
        value.toLowerCase().includes(searchTerm),
      );
      const matchesStatus =
        statusFilter === "all" || leave.status === statusFilter;
      const matchesDate = !dateKey || leave.dateKey === dateKey;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [query, selectedDate, statusFilter]);

  return (
    <section className="overflow-hidden rounded-[8px] bg-white">
      <div className="max-lg:grid max-lg:grid-cols-1  flex items-center gap-[8px] border-b border-[#E5E7EB] p-[16px]">
        <div>
          <SearchInput
            placeholder="Search byEmployee..."
            value={query}
            onChange={setQuery}
          />
        </div>

        <div className="relative w-[150px] max-lg:w-full">
          <Input
            type="text"
            aria-label="Filter staff leave requests by date"
            value={selectedDate ? formatDateInput(selectedDate) : ""}
            placeholder="08-06-2026"
            readOnly
            className=" !text-[#A8A8A8]  !bg-[#f7f7f7] !border-[#E5E7EB]  placeholder:text-[#A8A8A8]"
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
            <div className="absolute left-0 top-full z-[60] mt-2">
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

        <div className="">
          <Select
            options={statusOptions}
            value={statusFilter}
            onValueChange={setStatusFilter}
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <Table style={{ minWidth: "900px", tableLayout: "fixed" }}>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "24%" }}>Type</TableHead>
              <TableHead style={{ width: "35%" }}>Reason</TableHead>
              <TableHead style={{ width: "25%" }}>Date</TableHead>
              <TableHead style={{ width: "16%" }}>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeaves.length > 0 ? (
              filteredLeaves.map((leave) => (
                <TableRow key={leave.id}>
                  <TableCell>{leave.type}</TableCell>
                  <TableCell>
                    <span className="block max-w-[320px] whitespace-pre-line">
                      {leave.reason}
                    </span>
                  </TableCell>
                  <TableCell>{leave.date}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[leave.status]}>
                      {leave.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4}>
                  No leave requests match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
