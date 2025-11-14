"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Search } from "lucide-react";
import { mockReservations } from "@/lib/data";
import { ReservationWithDetails } from "@/lib/types";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function CheckInPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [foundReservation, setFoundReservation] = useState<ReservationWithDetails | null>(null);
  const { toast } = useToast();

  const handleSearch = () => {
    if (!searchTerm) {
      setFoundReservation(null);
      return;
    }
    const result = mockReservations.find(
      (r) =>
        r.id.toLowerCase() === searchTerm.toLowerCase() ||
        `${r.guest.firstName} ${r.guest.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFoundReservation(result || null);
  };
  
  const handleCheckIn = () => {
    if(foundReservation) {
        // In a real app, this would be an API call to update reservation status
        foundReservation.status = 'Checked-in';
        toast({
            title: "Check-in Successful",
            description: `${foundReservation.guest.firstName} ${foundReservation.guest.lastName} has been checked in to ${foundReservation.room.name}.`,
        });
        setFoundReservation(null);
        setSearchTerm("");
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Guest Check-in</h1>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Find Reservation</CardTitle>
          <CardDescription>
            Enter a reservation ID or guest name to find a booking.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full items-center space-x-2">
            <Input
              type="text"
              placeholder="Reservation ID or Guest Name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button type="submit" onClick={handleSearch}>
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {foundReservation && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Reservation Found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Status</span>
                <Badge variant={foundReservation.status === 'Confirmed' ? 'secondary' : 'destructive'}>{foundReservation.status}</Badge>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Guest</span>
                <span className="font-medium">{foundReservation.guest.firstName} {foundReservation.guest.lastName}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Room</span>
                <span className="font-medium">{foundReservation.room.name}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Check-in</span>
                <span className="font-medium">{format(foundReservation.checkInDate, 'LLL dd, yyyy')}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Check-out</span>
                <span className="font-medium">{format(foundReservation.checkOutDate, 'LLL dd, yyyy')}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleCheckIn} disabled={foundReservation.status !== 'Confirmed'}>
              {foundReservation.status === 'Confirmed' ? 'Confirm Check-in' : 'Guest already processed'}
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
