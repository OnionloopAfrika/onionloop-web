import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const categories = [
  { name: "Fresh Produce", share: "30%", revenue: "₦3,200" },
  { name: "Oil", share: "20%", revenue: "₦3,200" },
  { name: "Raw Food", share: "10%", revenue: "₦3,200" },
  { name: "Oil", share: "15%", revenue: "₦3,200" },
  { name: "Fresh Produce", share: "15%", revenue: "₦3,200" },
  { name: "Raw Food", share: "5%", revenue: "+₦7,600" },
  { name: "Oil", share: "3%", revenue: "+₦7,600" },
  { name: "Fresh Produce", share: "2%", revenue: "+₦7,600" },
];

export default function RevenueByCategoryTable() {
  return (
    <section className="pb-[16px]">
      <h2 className="px-[16px] pb-[12px] pt-[16px] text-[14px] font-[600] uppercase text-[#04907E]">
        Revenue by Category
      </h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "33%" }}>Category</TableHead>
              <TableHead style={{ width: "33%" }}>% of Total</TableHead>
              <TableHead style={{ width: "34%" }}>Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category, index) => (
              <TableRow key={`${category.name}-${category.share}-${index}`}>
                <TableCell>{category.name}</TableCell>
                <TableCell>{category.share}</TableCell>
                <TableCell>{category.revenue}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
