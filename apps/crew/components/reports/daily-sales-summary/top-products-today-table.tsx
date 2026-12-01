import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const products = [
  { name: "Organic Tomatoes", unitSold: "1kg", amount: "₦3,200" },
  { name: "Plantain Chips", unitSold: "3.1kg", amount: "₦3,200" },
  { name: "Jollof Spice Mix", unitSold: "1L", amount: "₦3,200" },
  { name: "Jollof Spice Mix", unitSold: "8L", amount: "+₦7,600" },
];

export default function TopProductsTodayTable() {
  return (
    <section className="pb-[16px]">
      <h2 className="px-[16px] pb-[12px] pt-[16px] text-[14px] font-[600] uppercase text-[#04907E]">
        Top Products Today
      </h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "33%" }}>Product Name</TableHead>
              <TableHead style={{ width: "33%" }}>Unit Sold</TableHead>
              <TableHead style={{ width: "34%" }}>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product, index) => (
              <TableRow key={`${product.name}-${product.unitSold}-${index}`}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.unitSold}</TableCell>
                <TableCell>{product.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
