"use client";

import { useState } from "react";
import {
  CalendarIcon,
  CopyIcon,
  RefundIcon,
  TransactionFailed,
  TransactionPending,
  TransactionSuccessful,
} from "@/components/icons/svgs";
import Badge, { type BadgeVariant } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import Input from "@/components/ui/input";
import Pagination from "@/components/ui/pagination";
import { SearchInput } from "@/components/ui/search-input";
import Select from "@/components/ui/select";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Modal } from "../ui/modal";
import Button from "../ui/button";
import { OrderInfo } from "../cashier/order-details";
import Image from "next/image";

type PaymentMethod = "Scan to Pay" | "Cash" | "Bank Transfer";
type TransactionStatus = "successful" | "pending" | "refunded" | "failed";

interface Transaction {
  transactionId: string;
  orderId: string;
  paymentMethod: PaymentMethod;
  amount: string;
  staff: string;
  date: string;
  dateLabel: string;
  status: TransactionStatus;
}

const transactions: Transaction[] = [
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Scan to Pay",
    amount: "₦3,200",
    staff: "Chike Ikenna",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "successful",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Scan to Pay",
    amount: "₦3,200",
    staff: "Precious Jude",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "successful",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Scan to Pay",
    amount: "₦3,200",
    staff: "Precious Jude",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "successful",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Scan to Pay",
    amount: "₦3,200",
    staff: "Gbolahan Oguntiroye",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "pending",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Scan to Pay",
    amount: "₦3,200",
    staff: "Gbolahan Oguntiroye",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "pending",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Scan to Pay",
    amount: "₦3,200",
    staff: "Gbolahan Oguntiroye",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "refunded",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Cash",
    amount: "₦3,200",
    staff: "Gbolahan Oguntiroye",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "successful",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Bank Transfer",
    amount: "+₦7,600",
    staff: "Jude Nneka",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "successful",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Bank Transfer",
    amount: "+₦7,600",
    staff: "Jude Nneka",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "successful",
  },
  {
    transactionId: "TXN-8801",
    orderId: "ORD-2291",
    paymentMethod: "Bank Transfer",
    amount: "+₦7,600",
    staff: "Jude Nneka",
    date: "2026-05-19",
    dateLabel: "May 19, 2026 at 09:15am",
    status: "failed",
  },
];

const paymentOptions = [
  { value: "all", label: "Payment Method: All" },
  { value: "Scan to Pay", label: "Scan to Pay" },
  { value: "Bank Transfer", label: "Bank Transfer" },
  { value: "Cash", label: "Cash" },
];

const statusOptions = [
  { value: "all", label: "Status: All" },
  { value: "successful", label: "Successful" },
  { value: "pending", label: "Pending" },
  { value: "refunded", label: "Refunded" },
  { value: "failed", label: "Failed" },
];

const statusVariants: Record<TransactionStatus, BadgeVariant> = {
  successful: "successful",
  pending: "pending",
  refunded: "refunded",
  failed: "failed",
};

const statusLabels: Record<TransactionStatus, string> = {
  successful: "successful",
  pending: "Pending",
  refunded: "Refunded",
  failed: "Failed",
};

const pageSize = 10;

const formatDateInput = (date: string) => {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const formatTransactionAmount = (amount: string) => {
  const numericAmount = Number(amount.replace(/[^\d.-]/g, ""));
  if (!Number.isFinite(numericAmount)) return amount;

  const sign = amount.trim().startsWith("+")
    ? "+"
    : numericAmount < 0
      ? "-"
      : "";
  const formattedAmount = new Intl.NumberFormat("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(numericAmount));

  return `${sign}₦${formattedAmount}`;
};

interface TransactionTableProps {
  paymentMethodFilter?: PaymentMethod;
}

export default function TransactionTable({
  paymentMethodFilter,
}: TransactionTableProps) {
  const [details, setDetails] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("2026-05-08");
  const [paymentMethod, setPaymentMethod] = useState("all");
  const [status, setStatus] = useState("all");
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const selectedDate = date ? new Date(`${date}T00:00:00`) : undefined;
  const query = search.trim().toLowerCase();
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      !query ||
      `${transaction.transactionId} ${transaction.orderId} ${transaction.paymentMethod} ${transaction.amount} ${transaction.staff}`
        .toLowerCase()
        .includes(query);
    const matchesDate = !date || transaction.date >= date;
    const activePaymentFilter = paymentMethodFilter ?? paymentMethod;
    const matchesPayment =
      activePaymentFilter === "all" ||
      transaction.paymentMethod === activePaymentFilter;
    const matchesStatus = status === "all" || transaction.status === status;

    return matchesSearch && matchesDate && matchesPayment && matchesStatus;
  });
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  return (
    <div className="space-y-4">
      <div className="rounded-[8px] border border-[#E5E7EB] bg-white">
        <div className="flex flex-wrap items-center gap-[8px] border-b border-[#E5E7EB] p-[16px] max-lg:grid max-lg:grid-cols-1">
          <div className=" shrink-0">
            <SearchInput
              placeholder="Search products"
              value={search}
              onChange={(value) => {
                setSearch(value);
                setCurrentPage(1);
              }}
              categories={[]}
            />
          </div>

          <div className="relative w-[114px] max-lg:w-full shrink-0">
            <Input
              type="text"
              aria-label="Filter transactions from date"
              value={formatDateInput(date)}
              readOnly
              className="!border !bg-[#f7f7f7] !border-[#E5E7EB]"
              onClick={() => setShowCalendar((isOpen) => !isOpen)}
              icon={
                <button
                  type="button"
                  aria-label="Open transaction date calendar"
                  aria-expanded={showCalendar}
                  onClick={() => setShowCalendar((isOpen) => !isOpen)}
                  className="flex items-center text-[#8A8A8A]"
                >
                  <CalendarIcon className="h-4 w-4" />
                </button>
              }
            />
            {showCalendar && (
              <div className="absolute left-0 top-full z-50 mt-2">
                <Calendar
                  value={selectedDate}
                  onChange={(selected) => {
                    const year = selected.getFullYear();
                    const month = String(selected.getMonth() + 1).padStart(
                      2,
                      "0",
                    );
                    const day = String(selected.getDate()).padStart(2, "0");
                    setDate(`${year}-${month}-${day}`);
                    setCurrentPage(1);
                    setShowCalendar(false);
                  }}
                />
              </div>
            )}
          </div>

          <div className=" shrink-0">
            <Select
              options={paymentOptions}
              value={paymentMethodFilter ?? paymentMethod}
              onValueChange={(value) => {
                setPaymentMethod(value);
                setCurrentPage(1);
              }}
              disabled={paymentMethodFilter !== undefined}
              placeholder="Payment Method: All"
            />
          </div>

          <div className=" shrink-0">
            <Select
              options={statusOptions}
              value={status}
              onValueChange={(value) => {
                setStatus(value);
                setCurrentPage(1);
              }}
              placeholder="Status: All"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table style={{ minWidth: "900px" }}>
            <TableHeader>
              <TableRow>
                <TableHead>TXN ID</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Staff</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedTransactions.map((transaction, index) => (
                <TableRow
                  onClick={() => {
                    setSelectedTransaction(transaction);
                    setDetails(true);
                  }}
                  key={`${transaction.transactionId}-${index}`}
                >
                  <TableCell>{transaction.transactionId}</TableCell>
                  <TableCell>{transaction.orderId}</TableCell>
                  <TableCell>{transaction.paymentMethod}</TableCell>
                  <TableCell>{transaction.amount}</TableCell>
                  <TableCell>{transaction.staff}</TableCell>
                  <TableCell>{transaction.dateLabel}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[transaction.status]}>
                      {statusLabels[transaction.status]}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filteredTransactions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7}>
                    <span className="block py-6 text-center">
                      No transactions match the selected filters.
                    </span>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        pageSize={pageSize}
        totalItems={filteredTransactions.length}
        itemLabel="transactions"
        onPageChange={setCurrentPage}
      />

      <Modal
        title="Transaction Details"
        description="They will receive an invite to download the onionloop staff app"
        open={details}
        onOpenChange={setDetails}
        className2="border-b-0"
        className3="border-t-0"
        footer={
          <div className="grid grid-cols-2 gap-[16px]">
            <Button variant="secondary" onClick={() => setDetails(false)}>
              Cancel
            </Button>
            <Button variant="danger">Report Transaction </Button>
          </div>
        }
      >
        {selectedTransaction && (
          <>
            <div className="space-y-[40px]">
              <div className="flex flex-col items-center gap-[20px] pb-[24px] border-b border-b-[#C7C7C7]">
                <div className=" flex justify-center items-center">
                  <Image
                    src={"/icons/onionloop.svg"}
                    width={32}
                    height={32}
                    alt="onionloop-logo"
                    className="z-1"
                  />

                  <Image
                    src={"/icons/moniepoint.svg"}
                    width={32}
                    height={32}
                    alt="moniepoint-logo"
                    className="translate-x-[-5px]"
                  />
                </div>

                <div className="space-y-[6px] text-center">
                  <p className="font-semibold text-[24px] text-[#363636]">
                    {formatTransactionAmount(selectedTransaction.amount)}
                  </p>

                  <p className="font-[400] text-[14px] text-[#6C6C6C]">
                    {selectedTransaction.staff}
                  </p>

                  <span className="p-[10px] mx-auto w-fit min-h-[32.81px] flex justify-center items-center gap-[6px] rounded-full border border-[#C7C7C7] font-[400] text-[10.81px] text-[#6C6C6C]">
                    {selectedTransaction.status === "successful" && (
                      <>
                        <TransactionSuccessful />
                        <span>Successful</span>
                      </>
                    )}
                    {selectedTransaction.status === "pending" && (
                      <>
                        <TransactionPending />
                        <span>Pending</span>
                      </>
                    )}
                    {selectedTransaction.status === "failed" && (
                      <>
                        <TransactionFailed />
                        <span>Failed</span>
                      </>
                    )}
                    {selectedTransaction.status === "refunded" && (
                      <>
                        <RefundIcon />
                        <span>Refunded</span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-[16px] mt-[40px]">
              <p className="font-[500] text-[16px] text-[#6C6C6C]">
                Transaction Details
              </p>

              <div className="space-y-[24px] ">
                <OrderInfo
                  title="From:"
                  value={
                    <div className="flex items-center gap-[6px]">
                      <Image
                        src={"/icons/onionloop.svg"}
                        height={18}
                        width={18}
                        alt="Onionloop"
                      />
                      Onionloop
                    </div>
                  }
                />

                <OrderInfo
                  title="To:"
                  value={
                    <div className="flex items-center gap-[6px]">
                      <Image
                        src={"/icons/moniepoint.svg"}
                        height={18}
                        width={18}
                        alt="Moniepoint MFB"
                      />
                      Moniepoint MFB
                    </div>
                  }
                />

                <OrderInfo
                  title="Date:"
                  value={selectedTransaction.dateLabel}
                />

                <OrderInfo
                  title="Amount:"
                  value={formatTransactionAmount(selectedTransaction.amount)}
                />

                <OrderInfo title="Staff:" value={selectedTransaction.staff} />

                <OrderInfo
                  title="Order ID:"
                  value={selectedTransaction.orderId}
                />

                <OrderInfo
                  title="Payment Method:"
                  value={selectedTransaction.paymentMethod}
                />

                <OrderInfo
                  title="Transaction ID:"
                  value={
                    <span className="flex items-center gap-[8px] font-[500] text-[16px] text-[#363636]">
                      {selectedTransaction.transactionId} <CopyIcon />
                    </span>
                  }
                />
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
