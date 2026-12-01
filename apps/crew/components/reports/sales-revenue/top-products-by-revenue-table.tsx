import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const products = [
  { name: "Organic Tomatoes", amount: "₦3,200", unitSold: "1kg" },
  { name: "Vegetable Oil", amount: "₦3,200", unitSold: "3.1kg" },
  { name: "Organic Tomatoes", amount: "₦3,200", unitSold: "3.1kg" },
  { name: "Jollof Spice Mix", amount: "₦3,200", unitSold: "3.1kg" },
  { name: "Frozen Fish", amount: "₦3,200", unitSold: "3.1kg" },
  { name: "Premium Palm Oil", amount: "+₦7,600", unitSold: "3.1kg" },
  { name: "Jollof Spice Mix", amount: "+₦7,600", unitSold: "1L" },
  { name: "Jollof Spice Mix", amount: "+₦7,600", unitSold: "8L" },
];

export default function TopProductsByRevenueTable() {
  return (
    <section className="pb-[16px]">
      <h2 className="px-[16px] pb-[12px] pt-[16px] text-[14px] font-[600] uppercase text-[#04907E]">
        Top 10 Products by Revenue
      </h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "33%" }}>Product Name</TableHead>
              <TableHead style={{ width: "33%" }}>Amount (₦)</TableHead>
              <TableHead style={{ width: "34%" }}>Unit Sold</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product, index) => (
              <TableRow key={`${product.name}-${product.unitSold}-${index}`}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.amount}</TableCell>
                <TableCell>{product.unitSold}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
