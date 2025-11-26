/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * BookingProvider
 *
 * UPDATE:
 * - Bookings are now fetched from the backend `/api/bookings` endpoint using `api.getBookings()`.
 *   - For normal users: returns only their bookings.
 *   - For admins: returns all bookings with extra user info.
 */

import React, { useEffect, useState } from 'react';
import { BookingContext } from './BookingContext';
import type { Booking } from './BookingTypes';
import { api } from '../api';

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    /**
     * UPDATE:
     *  This effect now calls `api.getBookings()` which hits `/api/bookings` on the backend.
     *  The request includes cookies via the helper in `api.ts`, so the backend can identify the user.
     */
    const fetchBookings = async () => {
      try {
        const data = await api.getBookings(); // GET /api/bookings

        // UPDATE:
        //  Normalize backend booking rows into the front-end Booking type.
        //  Admin sees extra fields like username; normal users just get their bookings.
        const mapped: Booking[] = data.bookings.map((b: any) => ({
          id: String(b.id),
          username: b.username || '', // present for admin responses
          resourceTitle: b.resource_title,
          resourceLocation: '', // not returned from this endpoint; can be enriched if needed
          date: b.date,
          time: b.time,
          purpose: b.purpose || '',
          status: b.status,
          bookedAt: b.created_at,
        }));

        setBookings(mapped);
      } catch (err) {
        console.error('[BookingProvider] Failed to fetch bookings:', err);
      }
    };

    fetchBookings();
  }, []);

  return (
    <BookingContext.Provider value={{ bookings, setBookings }}>{children}</BookingContext.Provider>
  );
};
