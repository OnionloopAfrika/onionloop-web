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

type OrderStatus = "Successful" | "Pending" | "Failed";

interface PerformanceOrder {
  id: string;
  orderId: string;
  items: string;
  amount: string;
  status: OrderStatus;
  date: string;
}

const orders: PerformanceOrder[] = [
  {
    id: "ord-2291-1",
    orderId: "ORD-2291",
    items: "1x Jollof rice, 2x Coca-Cola (50cl)",
    amount: "₦3,500",
    status: "Successful",
    date: "2026-06-08",
  },
  {
    id: "ord-2291-2",
    orderId: "ORD-2291",
    items: "1x Jollof rice, 2x Coca-Cola (50cl)",
    amount: "₦3,500",
    status: "Successful",
    date: "2026-06-08",
  },
  {
    id: "ord-2291-3",
    orderId: "ORD-2291",
    items: "1x Jollof rice, 2x Coca-Cola (50cl)",
    amount: "₦3,500",
    status: "Successful",
    date: "2026-06-08",
  },
  {
    id: "ord-2291-4",
    orderId: "ORD-2291",
    items: "1x Jollof rice, 2x Coca-Cola (50cl)",
    amount: "₦3,500",
    status: "Successful",
    date: "2026-06-08",
  },
  {
    id: "ord-2291-5",
    orderId: "ORD-2291",
    items: "1x Jollof rice, 2x Coca-Cola (50cl)",
    amount: "₦3,500",
    status: "Successful",
    date: "2026-06-08",
  },
  {
    id: "ord-2286",
    orderId: "ORD-2286",
    items: "3x Guiness (60cl), 2x Meat Pie",
    amount: "₦5,300",
    status: "Successful",
    date: "2026-06-08",
  },
];

const statusOptions = [
  { value: "all", label: "Status: All" },
  { value: "Successful", label: "Status: Successful" },
  { value: "Pending", label: "Status: Pending" },
  { value: "Failed", label: "Status: Failed" },
];

const statusVariants: Record<OrderStatus, BadgeVariant> = {
  Successful: "successful",
  Pending: "pending",
  Failed: "failed",
};

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const formatDateInput = (date: Date) =>
  `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

export default function StaffPerformanceTable() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const filteredOrders = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = selectedDate ? formatDateKey(selectedDate) : undefined;

    return orders.filter((order) => {
      const matchesSearch = [order.orderId, order.items].some((value) =>
        value.toLowerCase().includes(searchTerm),
      );
      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;
      const matchesDate = !dateKey || order.date === dateKey;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [query, selectedDate, statusFilter]);

  return (
    <section className="overflow-hidden rounded-[8px] bg-white">
      <div className="max-lg:grid max-lg:grid-cols-1  flex  items-center gap-[8px] border-b border-[#E5E7EB] p-[16px]">
        <div>
          <SearchInput
            placeholder="Search byEmployee..."
            value={query}
            onChange={setQuery}
          />
        </div>

        <div className="relative ">
          <Input
            type="text"
            aria-label="Filter orders by date"
            value={selectedDate ? formatDateInput(selectedDate) : ""}
            placeholder="08-06-2026"
            readOnly
            className="!border !bg-[#f7f7f7] !border-[#E5E7EB] !text-[#A8A8A8] placeholder:text-[#A8A8A8]"
            icon={
              <button
                type="button"
                aria-label="Open order date calendar"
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
        <Table style={{ minWidth: "700px", tableLayout: "fixed" }}>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "25%" }}>Order</TableHead>
              <TableHead style={{ width: "25%" }}>Items</TableHead>
              <TableHead style={{ width: "25%" }}>Amount</TableHead>
              <TableHead style={{ width: "25%" }}>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.orderId}</TableCell>
                  <TableCell>{order.items}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[order.status]}>
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4}>No orders match your filters.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
