import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const staffPerformance = [
  { staff: "Chike Ikenna", ordersHandled: 20, salesGenerated: "₦3,200" },
  { staff: "Chike Ikenna", ordersHandled: 20, salesGenerated: "₦3,200" },
  { staff: "Chike Ikenna", ordersHandled: 20, salesGenerated: "₦3,200" },
  { staff: "Chike Ikenna", ordersHandled: 20, salesGenerated: "₦3,200" },
  { staff: "Chike Ikenna", ordersHandled: 20, salesGenerated: "₦3,200" },
  { staff: "Precious Jude", ordersHandled: 10, salesGenerated: "₦3,200" },
  { staff: "Gbolahan Oguntiroye", ordersHandled: 8, salesGenerated: "₦3,200" },
  { staff: "Jude Nneka", ordersHandled: 2, salesGenerated: "+₦7,600" },
];

export default function StaffPerformanceTable() {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style={{ width: "33%" }}>Staff</TableHead>
            <TableHead style={{ width: "34%" }}>Orders Handled</TableHead>
            <TableHead style={{ width: "33%" }}>Sales Generated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {staffPerformance.map((row, index) => (
            <TableRow key={`${row.staff}-${index}`}>
              <TableCell>{row.staff}</TableCell>
              <TableCell>{row.ordersHandled}</TableCell>
              <TableCell>{row.salesGenerated}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
