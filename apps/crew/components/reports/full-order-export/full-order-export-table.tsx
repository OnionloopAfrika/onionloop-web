import Badge, { type BadgeVariant } from "@/components/ui/badge";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type OrderStatus = "Successful" | "Pending" | "Failed";

const orders: {
  orderId: string;
  items: string;
  staff: string;
  amount: string;
  status: OrderStatus;
}[] = [
  {
    orderId: "ORD-2291",
    items:
      "1x Jollof Rice, 2x Coca-Cola (50cl)\n4x Star Lager (60cl), 2x Fried Rice",
    staff: "Chike Ikenna",
    amount: "₦3,200",
    status: "Successful",
  },
  {
    orderId: "ORD-2291",
    items: "1x Jollof Rice, 2x Coca-Cola (50cl)...",
    staff: "Precious Jude",
    amount: "₦3,200",
    status: "Successful",
  },
  {
    orderId: "ORD-2291",
    items: "1x Jollof Rice, 2x Coca-Cola (50cl)...",
    staff: "Gbolahan Oguntiroye",
    amount: "₦3,200",
    status: "Successful",
  },
  {
    orderId: "ORD-2291",
    items: "1x Jollof Rice, 2x Coca-Cola (50cl)...",
    staff: "Gbolahan Oguntiroye",
    amount: "₦3,200",
    status: "Successful",
  },
  {
    orderId: "ORD-2291",
    items: "1x Jollof Rice, 2x Coca-Cola (50cl)...",
    staff: "Gbolahan Oguntiroye",
    amount: "₦3,200",
    status: "Pending",
  },
  {
    orderId: "ORD-2291",
    items: "1x Jollof Rice, 2x Coca-Cola (50cl)...",
    staff: "Jude Nneka",
    amount: "+₦7,600",
    status: "Successful",
  },
  {
    orderId: "ORD-2291",
    items: "1x Jollof Rice, 2x Coca-Cola (50cl)...",
    staff: "Jude Nneka",
    amount: "+₦7,600",
    status: "Successful",
  },
  {
    orderId: "ORD-2291",
    items: "1x Jollof Rice, 2x Coca-Cola (50cl)...",
    staff: "Jude Nneka",
    amount: "+₦7,600",
    status: "Failed",
  },
];

const statusVariants: Record<OrderStatus, BadgeVariant> = {
  Successful: "successful",
  Pending: "pending",
  Failed: "failed",
};

export default function FullOrderExportTable() {
  return (
    <div className="overflow-x-auto">
      <Table style={{ minWidth: "860px" }}>
        <TableHeader>
          <TableRow>
            <TableHead style={{ width: "15%" }}>Order ID</TableHead>
            <TableHead style={{ width: "29%" }}>Items</TableHead>
            <TableHead style={{ width: "25%" }}>Staff</TableHead>
            <TableHead style={{ width: "15%" }}>Amount (₦)</TableHead>
            <TableHead style={{ width: "16%" }}>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, index) => (
            <TableRow key={`${order.orderId}-${order.staff}-${index}`}>
              <TableCell>{order.orderId}</TableCell>
              <TableCell>
                <span className="block max-w-[220px] whitespace-normal">
                  {order.items}
                </span>
              </TableCell>
              <TableCell>{order.staff}</TableCell>
              <TableCell>{order.amount}</TableCell>
              <TableCell>
                <Badge variant={statusVariants[order.status]}>
                  {order.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
