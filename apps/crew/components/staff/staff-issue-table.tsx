"use client";

import { useMemo, useState } from "react";
import { CalendarIcon } from "@/components/icons/svgs";
import Badge from "@/components/ui/badge";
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

interface StaffIssue {
  id: string;
  type: string;
  subject: string;
  date: string;
  dateKey: string;
  status: "Open";
  filterStatus: "Pending";
}

const staffIssues: StaffIssue[] = [
  {
    id: "issue-1",
    type: "Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
    filterStatus: "Pending",
  },
  {
    id: "issue-2",
    type: "Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
    filterStatus: "Pending",
  },
  {
    id: "issue-3",
    type: "Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
    filterStatus: "Pending",
  },
  {
    id: "issue-4",
    type: "Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
    filterStatus: "Pending",
  },
];

const statusOptions = [
  { value: "Pending", label: "Status: Pending" },
  { value: "all", label: "Status: All" },
  { value: "Open", label: "Status: Open" },
];

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const formatDateInput = (date: Date) =>
  `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

export default function StaffIssueTable() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Pending");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const filteredIssues = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = selectedDate ? formatDateKey(selectedDate) : undefined;

    return staffIssues.filter((issue) => {
      const matchesSearch = [issue.type, issue.subject].some((value) =>
        value.toLowerCase().includes(searchTerm),
      );
      const matchesStatus =
        statusFilter === "all" ||
        issue.filterStatus === statusFilter ||
        issue.status === statusFilter;
      const matchesDate = !dateKey || issue.dateKey === dateKey;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [query, selectedDate, statusFilter]);

  return (
    <section className="overflow-hidden rounded-[8px] bg-white">
      <div className="max-lg:grid max-lg:grid-cols-1 flex flex-wrap items-center gap-[8px] border-b border-[#E5E7EB] p-[16px]">
        <div>
          <SearchInput
            placeholder="Search byEmployee..."
            value={query}
            onChange={setQuery}
          />
        </div>

        <div className="relative w-[148px] max-lg:w-full">
          <Input
            type="text"
            aria-label="Filter staff issues by date"
            value={selectedDate ? formatDateInput(selectedDate) : ""}
            placeholder="08-06-2026"
            readOnly
            className="!border !border-[#E5E7EB] !bg-white !text-[#A8A8A8] placeholder:text-[#A8A8A8]"
            icon={
              <button
                type="button"
                aria-label="Open issue date calendar"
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
              <TableHead style={{ width: "16%" }}>Type</TableHead>
              <TableHead style={{ width: "35%" }}>Subject</TableHead>
              <TableHead style={{ width: "32%" }}>Date</TableHead>
              <TableHead style={{ width: "17%" }}>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => (
                <TableRow key={issue.id}>
                  <TableCell>{issue.type}</TableCell>
                  <TableCell>{issue.subject}</TableCell>
                  <TableCell>{issue.date}</TableCell>
                  <TableCell>
                    <Badge variant="open">{issue.status}</Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4}>No issues match your filters.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
