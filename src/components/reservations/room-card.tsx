'use client';
import Image from 'next/image';
import { Users, BedDouble } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Room } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ReservationForm } from './reservation-form';
import type { DateRange } from 'react-day-picker';

interface RoomCardProps {
  room: Room;
  bookingDetails: {
    date?: DateRange;
    occupancy: number;
  }
}

export default function RoomCard({ room, bookingDetails }: RoomCardProps) {
  const image = PlaceHolderImages.find(p => p.id === room.image);

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3]">
          {image && (
            <Image
              src={image.imageUrl}
              alt={room.name}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-2xl mb-2">{room.name}</CardTitle>
        <CardDescription>{room.description}</CardDescription>
        <div className="flex items-center text-muted-foreground mt-4 gap-4">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{room.occupancy} Guests</span>
          </div>
          <div className="flex items-center gap-2">
            <BedDouble className="w-4 h-4" />
            <span>{room.occupancy > 2 ? 'Multiple Beds' : 'King Bed'}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 bg-secondary/30 flex justify-between items-center">
        <div>
          <span className="text-2xl font-bold">${room.pricePerNight}</span>
          <span className="text-sm text-muted-foreground">/night</span>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Book Now</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Reserve {room.name}</DialogTitle>
            </DialogHeader>
            <ReservationForm room={room} bookingDetails={bookingDetails} />
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
