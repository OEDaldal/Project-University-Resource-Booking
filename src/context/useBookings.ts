/**
 * useBookings Hook
 * - Custom React hook for safely accessing the BookingContext.
 * - Provides global access to bookings and the setter function.
 * - Used in components that display or modify bookings
 */

import { useContext } from 'react';
import { BookingContext } from './BookingContext';

// Custom hook for accessing the Booking context safely.
export const useBookings = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }

  // Return the context value containing { bookings, setBookings }
  return context;
};
