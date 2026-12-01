"use client";
import { useState } from "react";
import { DeleteIcon, EditIcon } from "../icons/svgs";
import { SearchInput } from "../ui/search-input";
import Badge, { type BadgeVariant } from "../ui/badge";
import Button from "../ui/button";
import { Modal } from "../ui/modal";
import Select from "../ui/select";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

type AccessLevel = "Full Access" | "Limited Access" | "No Access";

interface Employee {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  viewDashboard: AccessLevel;
  processSales: AccessLevel;
  issueRefunds: AccessLevel;
  viewReports: AccessLevel;
}

type PermissionKey = keyof Pick<
  Employee,
  "viewDashboard" | "processSales" | "issueRefunds" | "viewReports"
>;
type EmployeePermissions = Pick<Employee, PermissionKey>;

const accessBadgeVariants: Record<AccessLevel, BadgeVariant> = {
  "Full Access": "active",
  "Limited Access": "open",
  "No Access": "suspended",
};

const accessLevels: AccessLevel[] = [
  "Full Access",
  "Limited Access",
  "No Access",
];
const accessLevelSet = new Set<string>(accessLevels);
const isAccessLevel = (value: string): value is AccessLevel =>
  accessLevelSet.has(value);

const permissionFields: { key: PermissionKey; label: string }[] = [
  { key: "viewDashboard", label: "View Dashboard" },
  { key: "processSales", label: "Process Sales" },
  { key: "issueRefunds", label: "Issue Refunds" },
  { key: "viewReports", label: "View Reports" },
];

const mockEmployees: Employee[] = [
  {
    id: "1",
    name: "Titi Folarin",
    role: "Business Owner",
    avatarUrl: "https://i.pravatar.cc/150?u=12",
    viewDashboard: "Full Access",
    processSales: "Full Access",
    issueRefunds: "Full Access",
    viewReports: "Full Access",
  },
  {
    id: "2",
    name: "Titi Folarin",
    role: "Store Manager",
    avatarUrl: "https://i.pravatar.cc/150?u=13",
    viewDashboard: "Limited Access",
    processSales: "Limited Access",
    issueRefunds: "Limited Access",
    viewReports: "Limited Access",
  },
  {
    id: "3",
    name: "Titi Folarin",
    role: "Inventory Manager",
    avatarUrl: "https://i.pravatar.cc/150?u=14",
    viewDashboard: "No Access",
    processSales: "No Access",
    issueRefunds: "No Access",
    viewReports: "No Access",
  },
  {
    id: "4",
    name: "Titi Folarin",
    role: "Cashier",
    avatarUrl: "https://i.pravatar.cc/150?u=15",
    viewDashboard: "Full Access",
    processSales: "Full Access",
    issueRefunds: "Full Access",
    viewReports: "Full Access",
  },
];

export function PermissionsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [employees, setEmployees] = useState(mockEmployees);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);
  const [editingPermissions, setEditingPermissions] =
    useState<EmployeePermissions | null>(null);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(
    null,
  );

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleEmployeeClick = (employee: { name: string }) => {
    setSearchQuery(employee.name);
  };

  const openEditModal = (employee: Employee) => {
    setEmployeeToEdit(employee);
    setEditingPermissions({
      viewDashboard: employee.viewDashboard,
      processSales: employee.processSales,
      issueRefunds: employee.issueRefunds,
      viewReports: employee.viewReports,
    });
  };

  const updateEditingPermission = (key: PermissionKey, value: string) => {
    if (!isAccessLevel(value)) return;

    setEditingPermissions((current) =>
      current ? { ...current, [key]: value } : current,
    );
  };

  const savePermissions = () => {
    if (!employeeToEdit || !editingPermissions) return;

    setEmployees((current) =>
      current.map((employee) =>
        employee.id === employeeToEdit.id
          ? { ...employee, ...editingPermissions }
          : employee,
      ),
    );
    setEmployeeToEdit(null);
    setEditingPermissions(null);
  };

  const deleteEmployee = () => {
    if (!employeeToDelete) return;

    setEmployees((current) =>
      current.filter((employee) => employee.id !== employeeToDelete.id),
    );
    setEmployeeToDelete(null);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-sm font-sans">
      <div className="p-6 border-b border-gray-100">
        <div className="relative w-full max-w-[420px]">
          <SearchInput
            placeholder="Search Employees"
            value={searchQuery}
            onChange={setSearchQuery}
            categories={[]}
            products={[]}
            employees={employees}
            onEmployeeClick={handleEmployeeClick}
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <Table style={{ minWidth: "1200px", tableLayout: "fixed" }}>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "5%" }} aria-label="Avatar" />
              <TableHead style={{ width: "16%" }}>Employees</TableHead>
              <TableHead style={{ width: "15%" }}>Role</TableHead>
              <TableHead style={{ width: "13%" }}>View Dashboard</TableHead>
              <TableHead style={{ width: "13%" }}>Process Sales</TableHead>
              <TableHead style={{ width: "13%" }}>Issue Refunds</TableHead>
              <TableHead style={{ width: "13%" }}>View Reports</TableHead>
              <TableHead style={{ width: "12%" }} aria-label="Actions" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>
                  <div className="w-[32px] h-[32px] rounded-full overflow-hidden shrink-0">
                    <img
                      src={emp.avatarUrl}
                      alt={emp.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </TableCell>

                <TableCell>{emp.name}</TableCell>

                <TableCell>{emp.role}</TableCell>
                {permissionFields.map(({ key }) => {
                  const access = emp[key];
                  return (
                    <TableCell key={`${emp.id}-${key}`}>
                      <Badge
                        variant={accessBadgeVariants[access]}
                        className="whitespace-nowrap"
                      >
                        {access}
                      </Badge>
                    </TableCell>
                  );
                })}
                <TableCell>
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      aria-label={`Edit ${emp.name} permissions`}
                      className="flex items-center gap-[12px] text-[#04907E] transition-colors"
                      onClick={() => openEditModal(emp)}
                    >
                      <EditIcon />
                      <span className="text-[14px] font-[500] text-[#04907E]">
                        Edit
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${emp.name}`}
                      className="text-[#C62828] transition-colors"
                      onClick={() => setEmployeeToDelete(emp)}
                    >
                      <DeleteIcon />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filteredEmployees.length === 0 && (
              <TableRow>
                <TableCell colSpan={8}>
                  No employees match your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Modal
        open={employeeToEdit !== null}
        onOpenChange={(open) => {
          if (!open) {
            setEmployeeToEdit(null);
            setEditingPermissions(null);
          }
        }}
        title="Edit Permissions"
        description={employeeToEdit?.name}
        className="!max-w-[720px]"
      >
        <div className="space-y-6">
          {permissionFields.map(({ key, label }) => (
            <label key={key} className="block space-y-2">
              <span className="text-[14px] font-[500] text-[#363636]">
                {label}
              </span>
              <Select
                options={accessLevels.map((level) => ({
                  value: level,
                  label: level,
                }))}
                value={editingPermissions?.[key] ?? ""}
                onValueChange={(value) => updateEditingPermission(key, value)}
                className="!w-full"
              />
            </label>
          ))}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setEmployeeToEdit(null);
                setEditingPermissions(null);
              }}
            >
              Cancel
            </Button>
            <Button size="md" onClick={savePermissions}>
              Save Changes
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={employeeToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setEmployeeToDelete(null);
        }}
        className="!max-w-[480px]"
      >
        <div className="space-y-8 text-center">
          <div className="space-y-3">
            <DeleteIcon className="w-[40px] h-[40px] text-[#CB1A14] mx-auto" />
            <h2 className="text-[24px] font-[600] text-[#CB1A14]">
              Delete employee permissions?
            </h2>
            <p className="text-[16px] text-[#6C6C6C]">
              This will remove {employeeToDelete?.name} from the permissions
              list.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="secondary"
              onClick={() => setEmployeeToDelete(null)}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={deleteEmployee}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
