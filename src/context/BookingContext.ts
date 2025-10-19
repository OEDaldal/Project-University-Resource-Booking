/**
 * BookingContext
 * - Defines a React Context to manage and share booking-related data across the app.
 * - Currently serves as a placeholder for when the booking system is implemented.
 *
 * Usage:
 * - Will be used by components like:
 *   → AdminDash.tsx (to view, approve, and reject booking requests)
 *   → UserDash.tsx (to create and view personal bookings)
 *
 * Notes:
 * - The context is typed using BookingContextType (imported from BookingTypes).
 * - Initially set to `undefined` so consumers can check if the context is properly provided.
 * - The actual state management logic (provider and hooks) will be added later.
 */

import { createContext } from 'react';
// Import React's context creation method.

import type { BookingContextType } from './BookingTypes';
// Import the TypeScript type defining what data and functions the context will hold.

// Create a Context for bookings.
// Initially undefined → ensures correct setup before use in components.
export const BookingContext = createContext<BookingContextType | undefined>(undefined);
