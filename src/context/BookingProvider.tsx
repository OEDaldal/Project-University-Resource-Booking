/**
 * BookingProvider
 * - Provides booking data and state management to the entire application via React Context.
 * - Persists bookings in localStorage so that data remains available across browser sessions.
 *
 * Usage:
 * - Wraps the app (or sections of it) inside index.tsx or App.tsx:
 *      <BookingProvider>
 *        <App />
 *      </BookingProvider>
 *
 * - Components consuming this context will use `useContext(BookingContext)` to:
 *      → Access the current list of bookings
 *      → Add, modify, or remove bookings via `setBookings`
 *
 * Notes:
 * - Synchronizes bookings state with localStorage:
 *      → On mount: loads saved bookings (if any)
 *      → On change: saves updated bookings automatically
 * - Currently used as the foundation for future booking features in UserDash and AdminDash.
 */

import React, { useEffect, useState } from 'react';
// useState: manages bookings in memory
// useEffect: handles loading and saving data from/to localStorage

import { BookingContext } from './BookingContext';
// The shared BookingContext where this provider stores the current booking data.

import type { Booking } from './BookingTypes';
// TypeScript type defining the structure of a booking object (user, resource, dates, etc.)

// Define the provider component
export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State: list of all bookings
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load saved bookings from localStorage on first render
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bookings');
      if (saved) setBookings(JSON.parse(saved)); // restore saved bookings
    } catch {
      /* ignore bad JSON to prevent app crash */
    }
  }, []);

  // Persist bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Provide the booking data and setter function to all children components
  return (
    <BookingContext.Provider value={{ bookings, setBookings }}>{children}</BookingContext.Provider>
  );
};
