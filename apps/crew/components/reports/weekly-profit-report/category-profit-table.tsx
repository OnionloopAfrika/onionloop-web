import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const categoryProfit = [
  {
    category: "Fresh Produce",
    revenue: "₦3,200",
    cost: "₦3,200",
    profit: "₦3,200",
  },
  { category: "Oil", revenue: "₦3,200", cost: "₦3,200", profit: "₦3,200" },
  { category: "Raw Food", revenue: "₦3,200", cost: "₦3,200", profit: "₦3,200" },
  { category: "Oil", revenue: "₦3,200", cost: "₦3,200", profit: "₦3,200" },
  {
    category: "Fresh Produce",
    revenue: "₦3,200",
    cost: "₦3,200",
    profit: "₦3,200",
  },
  { category: "Raw Food", revenue: "₦3,200", cost: "₦3,200", profit: "₦3,200" },
  { category: "Oil", revenue: "₦3,200", cost: "₦3,200", profit: "₦3,200" },
  {
    category: "Fresh Produce",
    revenue: "+₦7,600",
    cost: "+₦7,600",
    profit: "+₦7,600",
  },
];

export default function CategoryProfitTable() {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style={{ width: "25%" }}>Category</TableHead>
            <TableHead style={{ width: "25%" }}>Revenue</TableHead>
            <TableHead style={{ width: "25%" }}>Cost Price (₦)</TableHead>
            <TableHead style={{ width: "25%" }}>Profit (₦)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categoryProfit.map((row, index) => (
            <TableRow key={`${row.category}-${index}`}>
              <TableCell>{row.category}</TableCell>
              <TableCell>{row.revenue}</TableCell>
              <TableCell>{row.cost}</TableCell>
              <TableCell>{row.profit}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
