import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockReservations, mockRooms } from "@/lib/data";
import { format } from "date-fns";
import { BedDouble, ArrowUp, ArrowDown, UserCheck } from "lucide-react";

export default function DashboardPage() {
  const today = new Date();
  const checkedInReservations = mockReservations.filter(
    (r) => r.status === "Checked-in"
  );
  const arrivalsToday = mockReservations.filter(
    (r) =>
      r.status === "Confirmed" &&
      new Date(r.checkInDate).toDateString() === today.toDateString()
  );
