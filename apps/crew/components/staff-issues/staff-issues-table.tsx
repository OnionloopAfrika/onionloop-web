"use client";

import { useMemo, useState } from "react";
import { CalendarIcon, DotIcon, RiaghtArrow } from "@/components/icons/svgs";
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
import { Modal } from "../ui/modal";
import Button from "../ui/button";

type IssueStatus = "Resolved" | "Open" | "In Progress" | "Escalated";
type IssueTypeFilter = "all" | "Technical" | "Non-technical";

interface StaffIssue {
  id: string;
  issueId: string;
  staff: string;
  type: "Technical" | "Non-technical" | "Non Technical";
  subject: string;
  date: string;
  dateKey: string;
  status: IssueStatus;
}

const staffIssues: StaffIssue[] = [
  {
    id: "issue-1",
    issueId: "ISS - 330",
    staff: "Titi Folarin",
    type: "Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Resolved",
  },
  {
    id: "issue-2",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Non-technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
  },
  {
    id: "issue-3",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Non Technical",
    subject: "Customer complaint about wait time",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "In Progress",
  },
  {
    id: "issue-4",
    issueId: "ISS - 330",
    staff: "Titi Folarin",
    type: "Non-technical",
    subject: "Wedding",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Escalated",
  },
];

const technicalStaffIssues: StaffIssue[] = [
  {
    id: "technical-issue-1",
    issueId: "ISS - 330",
    staff: "Titi Folarin",
    type: "Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Escalated",
  },
  {
    id: "technical-issue-2",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
  },
  {
    id: "technical-issue-3",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Technical",
    subject: "Customer complaint about wait time",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
  },
  {
    id: "technical-issue-4",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Technical",
    subject: "Customer complaint about wait time",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "In Progress",
  },
];

const nonTechnicalStaffIssues: StaffIssue[] = [
  {
    id: "non-technical-issue-1",
    issueId: "ISS - 330",
    staff: "Titi Folarin",
    type: "Non Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Resolved",
  },
  {
    id: "non-technical-issue-2",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Non Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Resolved",
  },
  {
    id: "non-technical-issue-3",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Non Technical",
    subject: "QR code not generating on checkout",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
  },
  {
    id: "non-technical-issue-4",
    issueId: "ISS - 330",
    staff: "Kemi Ojo",
    type: "Non Technical",
    subject: "Customer complaint about wait time",
    date: "May 19,2026 at 09:15am",
    dateKey: "2026-05-19",
    status: "Open",
  },
];

const typeOptions = [
  { value: "all", label: "Type: All" },
  { value: "Technical", label: "Type: Technical" },
  { value: "Non-technical", label: "Type: Non-Technical" },
];

const statusOptions = [
  { value: "all", label: "Status: All" },
  { value: "Resolved", label: "Status: Resolved" },
  { value: "Open", label: "Status: Open" },
  { value: "In Progress", label: "Status: In Progress" },
  { value: "Escalated", label: "Status: Escalated" },
];

const statusVariants: Record<IssueStatus, BadgeVariant> = {
  Resolved: "resolved",
  Open: "open",
  "In Progress": "in_progress",
  Escalated: "escalated",
};

const formatDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const formatDateInput = (date: Date) =>
  `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

const normalizeType = (type: string) =>
  type.toLowerCase().replace(/[\s-]/g, "");

export default function StaffIssuesTable({
  initialTypeFilter = "all",
}: {
  initialTypeFilter?: IssueTypeFilter;
}) {
  const issues =
    initialTypeFilter === "Technical"
      ? technicalStaffIssues
      : initialTypeFilter === "Non-technical"
        ? nonTechnicalStaffIssues
        : staffIssues;
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>(initialTypeFilter);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const [selectedIssue, setSelectedIssue] = useState<StaffIssue | null>(null);
  const [isEscalationDetailsOpen, setIsEscalationDetailsOpen] = useState(false);
  const [isResolvedDetailsOpen, setIsResolvedDetailsOpen] = useState(false);
  const [issueStatuses, setIssueStatuses] = useState<
    Record<string, IssueStatus>
  >({});

  const filteredIssues = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const dateKey = selectedDate ? formatDateKey(selectedDate) : undefined;

    return issues.filter((issue) => {
      const matchesStaff = issue.staff.toLowerCase().includes(searchTerm);
      const matchesType =
        typeFilter === "all" ||
        normalizeType(issue.type) === normalizeType(typeFilter);
      const currentStatus = issueStatuses[issue.id] ?? issue.status;
      const matchesStatus =
        statusFilter === "all" || currentStatus === statusFilter;
      const matchesDate = !dateKey || issue.dateKey === dateKey;

      return matchesStaff && matchesType && matchesStatus && matchesDate;
    });
  }, [issues, issueStatuses, query, selectedDate, statusFilter, typeFilter]);

  const closeIssue = () => {
    setSelectedIssue(null);
    setIsEscalationDetailsOpen(false);
    setIsResolvedDetailsOpen(false);
  };

  const escalateIssue = () => {
    if (!selectedIssue) return;

    setIssueStatuses((currentStatuses) => ({
      ...currentStatuses,
      [selectedIssue.id]: "Escalated",
    }));
    setIsEscalationDetailsOpen(true);
    setIsResolvedDetailsOpen(false);
  };

  const resolveIssue = () => {
    if (!selectedIssue) return;

    setIssueStatuses((currentStatuses) => ({
      ...currentStatuses,
      [selectedIssue.id]: "Resolved",
    }));
    setIsEscalationDetailsOpen(false);
    setIsResolvedDetailsOpen(true);
  };

  return (
    <section className="overflow-visible rounded-[8px] bg-white">
      <div className="max-lg:grid max-lg:grid-cols-1  relative z-20 flex flex-wrap items-center gap-[8px] border-b border-[#E5E7EB] p-[16px]">
        <div className="w-[350px] shrink-0 max-lg:w-full">
          <SearchInput
            placeholder="Search byEmployee..."
            value={query}
            onChange={setQuery}
          />
        </div>

        <div className="relative w-[148px] shrink-0 max-lg:w-full">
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
            onValueChange={setStatusFilter}
            className="!w-full"
          />
        </div>
      </div>

      <div className="relative z-0 w-full overflow-x-auto">
        <Table style={{ minWidth: "1050px", tableLayout: "fixed" }}>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "13%" }}>Issue ID</TableHead>
              <TableHead style={{ width: "13%" }}>Staff</TableHead>
              <TableHead style={{ width: "13%" }}>Type</TableHead>
              <TableHead style={{ width: "28%" }}>Subject</TableHead>
              <TableHead style={{ width: "20%" }}>Date</TableHead>
              <TableHead style={{ width: "13%" }}>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => (
                <TableRow
                  onClick={() => {
                    setSelectedIssue(issue);
                    setIsEscalationDetailsOpen(false);
                    setIsResolvedDetailsOpen(false);
                  }}
                  key={issue.id}
                >
                  <TableCell>{issue.issueId}</TableCell>
                  <TableCell>{issue.staff}</TableCell>
                  <TableCell>{issue.type}</TableCell>
                  <TableCell>{issue.subject}</TableCell>
                  <TableCell>{issue.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        statusVariants[issueStatuses[issue.id] ?? issue.status]
                      }
                    >
                      {issueStatuses[issue.id] ?? issue.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6}>No issues match your filters.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Modal
        className="min-w-[810px] max-lg:max-w-[80%] max-lg:min-w-[90%]"
        open={
          selectedIssue !== null &&
          !isEscalationDetailsOpen &&
          !isResolvedDetailsOpen
        }
        onOpenChange={(open) => {
          if (!open) closeIssue();
        }}
      >
        <div className="space-y-[64px]">
          <div className="space-y-[24px]">
            <div className="flex justify-between items-center max-lg:flex-col max-lg:gap-[20px]">
              <div className="flex items-center gap-[8px]">
                <p className="font-[700] text-[24px] text-[#242424] max-lg:text-[18px]">
                  {selectedIssue?.subject}
                </p>
                <DotIcon className="w-[4px] h-[4px]" />

                <Badge variant="technical"> {selectedIssue?.type}</Badge>
              </div>
              <Badge
                className="max-lg:mr-auto"
                variant={
                  statusVariants[
                    selectedIssue
                      ? (issueStatuses[selectedIssue.id] ??
                        selectedIssue.status)
                      : "Open"
                  ]
                }
              >
                {selectedIssue
                  ? (issueStatuses[selectedIssue.id] ?? selectedIssue.status)
                  : "Open"}
              </Badge>
            </div>

            <div className="space-y-[24px]">
              <p className="font-[500] text-[12px] text-[#6C6C6C]">
                Tobi Adeyanju . Today, 8:12am
              </p>

              <p className="font-[500] text-[14px] text-[#363636]">
                Tried 3 times this morning, app just spins after i tap generate
                QR
              </p>

              <div className="flex items-center gap-[8px] flex-wrap">
                <p className="font-[400] text-[12px] text-[#131313]">Flow:</p>
                <Badge className="rounded-[full]" variant="merchant">
                  Open
                </Badge>
                <RiaghtArrow color="#8A8A8A" />
                <p className="font-[400] text-[12px] text-[#8A8A8A]">
                  Escalate to Onionloop
                </p>
                <RiaghtArrow color="#8A8A8A" />
                <p className="font-[400] text-[12px] text-[#8A8A8A]">
                  Resolved
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[16px] max-lg:grid-cols-1">
            <Button variant="secondary" onClick={closeIssue}>
              Close
            </Button>
            <Button onClick={escalateIssue}>Escalate to Onionloop</Button>
          </div>
        </div>
      </Modal>

      <Modal
        className="min-w-[810px] max-lg:max-w-[80%] max-lg:min-w-[90%]"
        open={
          selectedIssue !== null &&
          isEscalationDetailsOpen &&
          !isResolvedDetailsOpen
        }
        onOpenChange={(open) => {
          if (!open) closeIssue();
        }}
      >
        <div className="space-y-[64px]">
          <div className="space-y-[24px]">
            <div className="flex items-center justify-between gap-4 max-lg:flex-col max-lg:gap-[20px]">
              <div className="flex items-center gap-[8px] max-lg:flex-wrap">
                <p className="font-[700] text-[24px] text-[#242424] max-lg:text-[18px]">
                  {selectedIssue?.subject}
                </p>
                <DotIcon className="h-[4px] w-[4px] shrink-0" />
                <span className="rounded-full border border-[#E5E7EB] px-[10px] py-[4px] text-[12px] text-[#6C6C6C]">
                  {selectedIssue?.type}
                </span>
              </div>
              <Badge className="max-lg:mr-auto" variant="escalated">
                Escalated
              </Badge>
            </div>

            <div className="space-y-[24px]">
              <p className="font-[500] text-[12px] text-[#6C6C6C]">
                Tobi Adeyanju . Today, 8:12am
              </p>
              <p className="font-[500] text-[14px] text-[#363636]">
                The tablet always freezes whenever i try to open the Onionloop
                app
              </p>

              <div className="flex flex-wrap items-center gap-[8px]">
                <p className="font-[400] text-[12px] text-[#131313]">Flow:</p>
                <Badge variant="merchant">Open</Badge>
                <RiaghtArrow color="#8A8A8A" />
                <Badge variant="merchant">Escalated to Onionloop</Badge>
                <RiaghtArrow color="#8A8A8A" />
                <p className="font-[400] text-[12px] text-[#8A8A8A]">
                  Resolved
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[8px] bg-[#E7F6EC] px-[16px] py-[16px] text-[14px] font-[400] text-[#04802E]">
            Sent to Onionloop Operations - your staff never contacts Onionloop
            directly, you&apos;re the single point of escalation
          </div>

          <div className="grid grid-cols-2 gap-[16px] max-lg:grid-cols-1">
            <Button variant="secondary" onClick={closeIssue}>
              Close
            </Button>
            <Button onClick={resolveIssue}>Mark as resolved</Button>
          </div>
        </div>
      </Modal>

      <Modal
        className="min-w-[810px] max-lg:max-w-[80%] max-lg:min-w-[90%]"
        open={selectedIssue !== null && isResolvedDetailsOpen}
        onOpenChange={(open) => {
          if (!open) closeIssue();
        }}
      >
        <div className="space-y-[64px]">
          <div className="space-y-[24px]">
            <div className="flex items-center justify-between gap-4 max-lg:flex-col max-lg:gap-[20px]">
              <div className="flex items-center gap-[8px] max-lg:flex-wrap">
                <p className="font-[700] text-[24px] text-[#242424] max-lg:text-[18px]">
                  Short On Change At The Counter
                </p>
                <DotIcon className="h-[4px] w-[4px] shrink-0" />
                <Badge variant="technical">Technical</Badge>
              </div>
              <Badge className="max-lg:mr-auto" variant="resolved">
                Resolved
              </Badge>
            </div>

            <div className="space-y-[24px]">
              <p className="font-[500] text-[12px] text-[#6C6C6C]">
                Tobi Adeyanju . Today, 8:12am
              </p>
              <p className="font-[500] text-[14px] text-[#363636]">
                We ran out of 100 notes for change around lunch rush
              </p>

              <div className="flex flex-wrap items-center gap-[8px]">
                <p className="font-[400] text-[12px] text-[#131313]">Flow:</p>
                <Badge variant="merchant">Open</Badge>
                <RiaghtArrow color="#8A8A8A" />
                <Badge variant="merchant">Escalated to Onionloop</Badge>
                <RiaghtArrow color="#8A8A8A" />
                <Badge variant="merchant">
                  Resolved(handled by Onionloop Ops team)
                </Badge>
              </div>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={closeIssue}
            className="max-lg:w-full"
          >
            Close
          </Button>
        </div>
      </Modal>
    </section>
  );
}
