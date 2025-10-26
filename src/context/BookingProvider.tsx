/**
 * Context provider for managing all booking-related data.
 * - Maintains a global list of bookings.
 * - Persists data to localStorage (using a centralized storage key).
 * - Provides `bookings` and `setBookings` via React Context to any component that needs them.
 * - Provider wrapped around the app in `main.tsx`:
 *   <BookingProvider>
 *     <App />
 *   </BookingProvider>
 */

import React, { useEffect, useState } from 'react';
import { BookingContext } from './BookingContext';
import type { Booking } from './BookingTypes';
import { BOOKINGS_KEY } from './storageKeys';

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State: list of all bookings (persisted in localStorage)
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load saved bookings from localStorage on first render
  useEffect(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_KEY);
      if (saved) setBookings(JSON.parse(saved));
    } catch (err) {
      console.warn(`[BookingProvider] Failed to load bookings from localStorage:`, err);
    }
  }, []);

  // Persist updated bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  return (
    <BookingContext.Provider value={{ bookings, setBookings }}>{children}</BookingContext.Provider>
  );
};
