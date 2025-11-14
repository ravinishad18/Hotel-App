"use client";

import React, { useState, useEffect } from 'react';
import { DateRange } from 'react-day-picker';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DateRangePicker } from '@/components/date-range-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockRooms, mockReservations } from '@/lib/data';
import type { Room } from '@/lib/types';
import RoomCard from '@/components/reservations/room-card';
import { Crown, Search } from 'lucide-react';
import Link from 'next/link';

// Helper to check if two date ranges overlap
const doRangesOverlap = (start1: Date, end1: Date, start2: Date, end2: Date) => {
  return start1 < end2 && start2 < end1;
};

export default function ReservationsPage() {
  const [date, setDate] = useState<DateRange | undefined>();
  const [occupancy, setOccupancy] = useState<string>('1');
  const [filteredRooms, setFilteredRooms] = useState<Room[]>(mockRooms);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    setHasSearched(true);
    let availableRooms = mockRooms.filter(room => {
      return room.occupancy >= parseInt(occupancy);
    });

    if (date?.from && date?.to) {
      const searchFrom = date.from;
      const searchTo = date.to;

      const bookedRoomIds = mockReservations
        .filter(reservation => {
          const reservationFrom = new Date(reservation.checkInDate);
          const reservationTo = new Date(reservation.checkOutDate);
          // Check for confirmed or checked-in statuses
          if (reservation.status === 'Confirmed' || reservation.status === 'Checked-in') {
            return doRangesOverlap(searchFrom, searchTo, reservationFrom, reservationTo);
          }
          return false;
        })
        .map(reservation => reservation.roomId);
        
      availableRooms = availableRooms.filter(room => !bookedRoomIds.includes(room.id));
    }
    
    setFilteredRooms(availableRooms);
  };
  
  // Initially load all rooms
  useEffect(() => {
    setFilteredRooms(mockRooms);
  }, []);

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-card text-card-foreground">
        <Link href="/" className="flex items-center justify-center gap-2">
          <Crown className="h-6 w-6 text-accent" />
          <span className="text-xl font-semibold font-headline">Hotel Raviraj</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Button variant="ghost" asChild>
            <Link href="/">
              Home
            </Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">
              Staff Dashboard
            </Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1 py-8 px-4 md:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-headline font-bold">Our Rooms & Suites</h1>
            <p className="text-muted-foreground mt-2">Find the perfect space for your stay.</p>
          </div>

          <Card className="mb-8 shadow-lg">
            <CardContent className="p-4 md:p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="flex flex-col gap-2">
                  <label htmlFor="date-range" className="text-sm font-medium">Check-in / Check-out</label>
                  <DateRangePicker date={date} onDateChange={setDate} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="guests" className="text-sm font-medium">Guests</label>
                  <Select value={occupancy} onValueChange={setOccupancy}>
                    <SelectTrigger id="guests" className="w-full">
                      <SelectValue placeholder="Select occupancy" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4].map(num => (
                        <SelectItem key={num} value={String(num)}>{num} Guest{num > 1 ? 's' : ''}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full md:w-auto self-end" size="lg" onClick={handleSearch}>
                  <Search className="mr-2" /> Search Rooms
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {hasSearched && filteredRooms.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No rooms available for the selected criteria. Please try different dates or guest numbers.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRooms.map((room: Room) => (
                <RoomCard key={room.id} room={room} bookingDetails={{date, occupancy: parseInt(occupancy)}} />
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
        <p className="text-xs text-muted-foreground">&copy; 2024 Hotel Raviraj. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
