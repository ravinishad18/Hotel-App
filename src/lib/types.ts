export interface Room {
  id: string;
  name: string;
  description: string;
  occupancy: number;
  pricePerNight: number;
  image: string; // Corresponds to placeholder image ID
}

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface Reservation {
  id: string;
  roomId: string;
  guestId: string;
  checkInDate: Date;
  checkOutDate: Date;
  numberOfGuests: number;
  totalCost: number;
  status: 'Confirmed' | 'Checked-in' | 'Checked-out' | 'Cancelled';
}

export type ReservationWithDetails = Reservation & {
  guest: Guest;
  room: Room;
};
