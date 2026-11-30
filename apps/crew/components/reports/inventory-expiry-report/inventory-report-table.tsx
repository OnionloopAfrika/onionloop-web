import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface InventoryReportProduct {
  productName: string;
  stock: string;
}

interface InventoryReportTableProps {
  title: string;
  tone: "warning" | "danger";
  products: InventoryReportProduct[];
}

export default function InventoryReportTable({
  title,
  tone,
  products,
}: InventoryReportTableProps) {
  const titleColor = tone === "warning" ? "text-[#DD900D]" : "text-[#CB1A14]";

  return (
    <section className="pb-[12px]">
      <h2
        className={`px-[16px] pb-[12px] pt-[4px] text-[14px] font-[600] uppercase ${titleColor}`}
      >
        {title}
      </h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "78%" }}>Product Name</TableHead>
              <TableHead style={{ width: "22%" }}>Stock</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product, index) => (
              <TableRow
                key={`${product.productName}-${product.stock}-${index}`}
              >
                <TableCell>{product.productName}</TableCell>
                <TableCell>{product.stock}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
