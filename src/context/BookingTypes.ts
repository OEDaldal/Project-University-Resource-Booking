/**
 * BookingTypes
 * - Defines TypeScript interfaces for all booking-related data structures.
 * - Ensures type safety across the app wherever bookings are created, modified, or displayed.
 */
import React from 'react';

// Describes the shape of a single booking record
export interface Booking {
  id: string; // Unique booking ID
  username: string;
  resourceTitle: string;
  resourceLocation: string;
  date: string;
  time: string;
  purpose?: string;
  status: 'pending' | 'approved' | 'rejected';
  bookedAt: string;
}

export interface BookingContextType {
  // Array of all current bookings
  bookings: Booking[];
  // Function to update bookings
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>; // Function to update bookings
}
