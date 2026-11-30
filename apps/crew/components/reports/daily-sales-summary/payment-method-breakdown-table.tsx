import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const paymentMethods = [
  { method: "Scan-to-pay", share: "58%", amount: "₦300,100" },
  { method: "Bank transfer", share: "30%", amount: "₦59,200" },
  { method: "Cash", share: "12%", amount: "₦40,001" },
];

export default function PaymentMethodBreakdownTable() {
  return (
    <section className="pb-[16px]">
      <h2 className="px-[16px] pb-[12px] pt-[16px] text-[14px] font-[600] uppercase text-[#04907E]">
        Payment Method Breakdown
      </h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "33%" }}>Method</TableHead>
              <TableHead style={{ width: "33%" }}>% of Total</TableHead>
              <TableHead style={{ width: "34%" }}>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paymentMethods.map((paymentMethod) => (
              <TableRow key={paymentMethod.method}>
                <TableCell>{paymentMethod.method}</TableCell>
                <TableCell>{paymentMethod.share}</TableCell>
                <TableCell>{paymentMethod.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
