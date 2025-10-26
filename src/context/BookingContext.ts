/**
  - Defines a React Context to manage and share booking-related data across the app.
  - Provides global access to Bokings.
 */

import { createContext } from 'react';
// Import React's context creation method.

import type { BookingContextType } from './BookingTypes';
// Import the TypeScript type defining what data and functions the context will hold.

// Create a Context for bookings.
// Initially undefined - ensures correct setup before use in components.
export const BookingContext = createContext<BookingContextType | undefined>(undefined);
