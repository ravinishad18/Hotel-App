import { Button } from "@/components/ui/button";
import { mockReservations } from "@/lib/data";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { ReservationsClient } from "./reservations-client";

export default function ReservationsPage() {
  const reservations = mockReservations;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">Reservations</h1>
        <Button asChild>
          <Link href="/reservations">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Reservation
          </Link>
        </Button>
      </div>
      <ReservationsClient reservations={reservations} />
    </div>
  );
}
