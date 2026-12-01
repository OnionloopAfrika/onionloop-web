"use client";

import { useMemo, useState } from "react";
import { CalendarIcon } from "@/components/icons/svgs";
import { Calendar } from "@/components/ui/calendar";
import Select from "@/components/ui/select";
import Input from "@/components/ui/input";
import Badge, { type BadgeVariant } from "@/components/ui/badge";
import { SearchInput } from "@/components/ui/search-input";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import StaffGrid, { type StaffGridItem, type StaffStatus } from "./staff-grid";
import { useRouter } from "next/navigation";

interface StaffMember extends StaffGridItem {
  username?: string;
  salesDate: string;
}

const staffMembers: StaffMember[] = [
  {
    id: "tobi-active-1",
    name: "Tobi Adeyanju",
    role: "Cashier",
    username: "@tobi.a",
    status: "Active",
    salesToday: 8,
    salesDate: "2026-06-08",
  },
  {
    id: "tobi-deactivated",
    name: "Tobi Adeyanju",
    role: "Cashier",
    username: "@tobi.a",
    status: "Deactivated",
    salesToday: 22,
    salesDate: "2026-06-08",
  },
  {
    id: "tobi-active-2",
    name: "Tobi Adeyanju",
    role: "Cashier",
    username: "@tobi.a",
    status: "Active",
    salesToday: 18,
    salesDate: "2026-06-08",
  },
  {
    id: "tobi-active-3",
    name: "Tobi Adeyanju",
    role: "Cashier",
    username: "@tobi.a",
    status: "Active",
    salesToday: 4,
    salesDate: "2026-06-08",
  },
  {
    id: "tobi-active-4",
    name: "Tobi Adeyanju",
    role: "Cashier",
    username: "@tobi.a",
    status: "Active",
    salesToday: 99,
    salesDate: "2026-06-08",
  },
  {
    id: "tobi-active-5",
    name: "Tobi Adeyanju",
    role: "Cashier",
    username: "@tobi.a",
    status: "Active",
    salesToday: 1,
    salesDate: "2026-06-08",
  },
  {
    id: "kemi-ojo",
    name: "Kemi Ojo",
    role: "Waiter",
    username: "@kemi.o",
    status: "Active",
    salesToday: 4,
    salesDate: "2026-06-08",
  },
  {
    id: "sam-igwe",
    name: "Sam Igwe",
    role: "Kitchen Lead",
    username: "@sam.i",
    status: "On leave",
    salesToday: 9,
    salesDate: "2026-06-08",
  },
  {
    id: "ngozi-bassey",
    name: "Ngozi Bassey",
    role: "Waiter",
    username: "@ngozi.b",
    status: "Active",
    salesToday: 3,
    salesDate: "2026-06-08",
  },
];

const gridStaffMembers: StaffMember[] = [
  {
    id: "grid-tobi-adeyanju",
    name: "Tobi Adeyanju",
    role: "Cashier",
    status: "Active",
    salesToday: 2,
    salesDate: "2026-06-08",
  },
  {
    id: "grid-kemi-ojo-1",
    name: "Kemi Ojo",
    role: "Waiter",
    status: "Deactivated",
    salesToday: 0,
    salesDate: "2026-06-08",
  },
  {
    id: "grid-sam-igwe",
    name: "Sam Igwe",
    role: "Kitchen Lead",
    status: "On leave",
    salesToday: 24,
    salesDate: "2026-06-08",
  },
  {
    id: "grid-kemi-saidu-1",
    name: "Kemi Saidu",
    role: "Inventory Manager",
    status: "Active",
    salesToday: "04",
    salesDate: "2026-06-08",
  },
  {
    id: "grid-ngozi-bassey-1",
    name: "Ngozi Bassey",
    role: "Waiter",
    status: "Active",
    salesToday: 12,
    salesDate: "2026-06-08",
  },
  {
    id: "grid-kemi-ojo-2",
    name: "Kemi Ojo",
    role: "Waiter",
    status: "Deactivated",
    salesToday: 0,
    salesDate: "2026-06-08",
  },
  {
    id: "grid-kemi-saidu-2",
    name: "Kemi Saidu",
    role: "Inventory Manager",
    status: "Active",
    salesToday: "04",
    salesDate: "2026-06-08",
  },
  {
    id: "grid-ngozi-bassey-2",
    name: "Ngozi Bassey",
    role: "Waiter",
    status: "Active",
    salesToday: 12,
    salesDate: "2026-06-08",
  },
  {
    id: "grid-david-okon",
    name: "David Okon",
    role: "Bartender",
    status: "Active",
    salesToday: 12,
    salesDate: "2026-06-08",
  },
];

const statusOptions = [
  { value: "all", label: "Status: All" },
  { value: "Active", label: "Status: Active" },
  { value: "Deactivated", label: "Status: Deactivated" },
  { value: "On leave", label: "Status: On leave" },
];

const viewOptions = [
  { value: "list", label: "View: List" },
  { value: "grid", label: "View: Grid" },
];

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const formatDateInput = (date: Date) =>
  `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

const statusVariants: Record<StaffStatus, BadgeVariant> = {
  Active: "active",
  Deactivated: "deactivated",
  "On leave": "on_leave",
};

export default function StaffTable() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [view, setView] = useState<"list" | "grid">("list");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const filteredStaff = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = selectedDate ? formatDateKey(selectedDate) : undefined;

    return staffMembers.filter((staff) => {
      const matchesSearch =
        !searchTerm ||
        [staff.name, staff.role, staff.username ?? ""].some((value) =>
          value.toLowerCase().includes(searchTerm),
        );
      const matchesStatus =
        statusFilter === "all" || staff.status === statusFilter;
      const matchesDate = !dateKey || staff.salesDate === dateKey;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [query, selectedDate, statusFilter]);

  const filteredGridStaff = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = selectedDate ? formatDateKey(selectedDate) : undefined;

    return gridStaffMembers.filter((staff) => {
      const matchesSearch =
        !searchTerm ||
        [staff.name, staff.role].some((value) =>
          value.toLowerCase().includes(searchTerm),
        );
      const matchesStatus =
        statusFilter === "all" || staff.status === statusFilter;
      const matchesDate = !dateKey || staff.salesDate === dateKey;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [query, selectedDate, statusFilter]);

  return (
    <section className="overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-[8px] p-[16px] max-lg:grid max-lg:grid-cols-1">
        <div className="">
          <SearchInput
            placeholder="Search byEmployee..."
            value={query}
            onChange={setQuery}
          />
        </div>

        <div className="relative w-[134px] max-lg:w-full">
          <Input
            type="text"
            aria-label="Filter staff sales by date"
            value={selectedDate ? formatDateInput(selectedDate) : ""}
            placeholder="08-06-2026"
            className="!border !bg-[#f7f7f7] !border-[#E5E7EB]"
            readOnly
            icon={
              <button
                type="button"
                aria-label="Open staff date calendar"
                aria-expanded={isCalendarOpen}
                onClick={() => setIsCalendarOpen((isOpen) => !isOpen)}
                className="flex items-center text-[#8A8A8A]"
              >
                <CalendarIcon className="h-4 w-4" />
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
            placeholder="Status: All"
          />
        </div>

        <div className="">
          <Select
            options={viewOptions}
            value={view}
            onValueChange={(nextView) =>
              setView(nextView === "grid" ? "grid" : "list")
            }
          />
        </div>
      </div>

      {view === "grid" ? (
        <StaffGrid staff={filteredGridStaff} />
      ) : (
        <div className="w-full overflow-x-auto">
          <Table style={{ minWidth: "900px", tableLayout: "fixed" }}>
            <TableHeader>
              <TableRow>
                <TableHead style={{ width: "17%" }}>Staff</TableHead>
                <TableHead style={{ width: "17%" }}>Role</TableHead>
                <TableHead style={{ width: "17%" }}>Username</TableHead>
                <TableHead style={{ width: "17%" }}>Status</TableHead>
                <TableHead style={{ width: "16%" }}>Sales Today</TableHead>
                <TableHead
                  aria-label="Profile actions"
                  style={{ width: "16%" }}
                />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.length > 0 ? (
                filteredStaff.map((staff) => (
                  <TableRow key={staff.id}>
                    <TableCell>{staff.name}</TableCell>
                    <TableCell>{staff.role}</TableCell>
                    <TableCell>{staff.username}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[staff.status]}>
                        {staff.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{staff.salesToday}</TableCell>
                    <TableCell
                      style={{ textAlign: "right", paddingRight: "56px" }}
                    >
                      <span
                        onClick={() => router.push(`/crew/staffs/${staff.id}`)}
                        className="inline-flex cursor-pointer items-center gap-[8px] whitespace-nowrap text-[14px] font-[500] text-[#04907E]"
                      >
                        View profile
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M4 12H20M20 12L13 5M20 12L13 19"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}>
                    No staff match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </section>
  );
}