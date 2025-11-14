import type { Room, Guest, ReservationWithDetails } from './types';

export const mockRooms: Room[] = [
  { id: 'room-1', name: 'Luxury Suite', description: 'A luxurious suite with panoramic city views, a separate living area, and a king-sized bed.', occupancy: 2, pricePerNight: 500, image: 'luxury-suite' },
  { id: 'room-2', name: 'Deluxe Room', description: 'A spacious and elegantly appointed room featuring a comfortable king-sized bed and modern amenities.', occupancy: 2, pricePerNight: 300, image: 'deluxe-room' },
  { id: 'room-3', name: 'Standard Single', description: 'A cozy and well-equipped room with a single bed, perfect for solo travelers seeking comfort and convenience.', occupancy: 1, pricePerNight: 150, image: 'standard-room' },
  { id: 'room-4', name: 'Family Room', description: 'A large, welcoming room with one king bed and two single beds, ideal for families on vacation.', occupancy: 4, pricePerNight: 400, image: 'family-room' },
];

export const mockGuests: Guest[] = [
  { id: 'guest-1', firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', phone: '123-456-7890' },
  { id: 'guest-2', firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', phone: '098-765-4321' },
  { id: 'guest-3', firstName: 'Peter', lastName: 'Jones', email: 'peter.jones@example.com', phone: '555-123-4567' },
  { id: 'guest-4', firstName: 'Maria', lastName: 'Garcia', email: 'maria.garcia@example.com', phone: '555-987-6543' },
];

// Helper function to create date objects
const today = new Date();
const createDate = (days: number) => {
  const date = new Date(today);
  date.setDate(today.getDate() + days);
  return date;
};


export const mockReservations: ReservationWithDetails[] = [
  { 
    id: 'res-1', 
    roomId: 'room-1', 
    guestId: 'guest-1', 
    checkInDate: createDate(-1), 
    checkOutDate: createDate(2), 
    numberOfGuests: 2, 
    totalCost: 1500, 
    status: 'Checked-in',
    guest: mockGuests[0],
    room: mockRooms[0],
  },
  { 
    id: 'res-2', 
    roomId: 'room-3', 
    guestId: 'guest-2', 
    checkInDate: createDate(1), 
    checkOutDate: createDate(3), 
    numberOfGuests: 1, 
    totalCost: 300, 
    status: 'Confirmed',
    guest: mockGuests[1],
    room: mockRooms[2],
  },
  {
    id: 'res-3',
    roomId: 'room-4',
    guestId: 'guest-3',
    checkInDate: createDate(5),
    checkOutDate: createDate(10),
    numberOfGuests: 4,
    totalCost: 2000,
    status: 'Confirmed',
    guest: mockGuests[2],
    room: mockRooms[3],
  },
  {
    id: 'res-4',
    roomId: 'room-2',
    guestId: 'guest-4',
    checkInDate: createDate(-5),
    checkOutDate: createDate(-2),
    numberOfGuests: 2,
    totalCost: 900,
    status: 'Checked-out',
    guest: mockGuests[3],
    room: mockRooms[1],
  },
];
