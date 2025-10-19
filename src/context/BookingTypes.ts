/**
 * BookingTypes
 * - Defines TypeScript interfaces for all booking-related data structures.
 * - Ensures type safety across the app wherever bookings are created, modified, or displayed.
 *
 * Usage:
 * - Imported by:
 *   → BookingContext.tsx — to define the context type.
 *   → BookingProvider.tsx — to enforce structure for booking data and setter.
 *   → Future booking-related components (AdminDash, UserDash, etc.).
 *
 * Notes:
 * - The `Booking` interface models a single booking entry.
 * - The `BookingContextType` interface describes what the BookingContext provides globally.
 */

// Describes the shape of a single booking record
export interface Booking {
  id: string; // Unique ID for each booking (e.g., UUID)
  resourceTitle: string; // The name/title of the resource being booked
  user: string; // Username of the person who made the booking
  date: string; // Date of the booking (stored as a string for simplicity)
  time: string; // Time range or slot for the booking
  purpose: string; // Reason or description of the booking
  status: 'pending' | 'approved' | 'rejected'; // Current booking status
}

// Defines what the BookingContext provides to the rest of the app
export interface BookingContextType {
  bookings: Booking[]; // Array of all current bookings
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>; // Function to update bookings
}

export interface Resource {
  title: string;
  category: string;
  tags: string[];
  capacity: number;
  imageUrl: string;
  location: string;
  isAvailable: boolean;
  description: string;
}

export interface ResourceContextType {
  resources: Resource[];
  setResources: React.Dispatch<React.SetStateAction<Resource[]>>;
}

// ----------------------------
// 💾 Booking Type
// ----------------------------
// Defines what a user booking looks like across the app.
// Used in both UserDash and AdminDash to ensure consistency.
export interface Booking {
  username: string; // Who booked the resource
  resourceTitle: string; // The name of the resource (e.g., “Gym”)
  resourceLocation: string; // Location of the booked resource
  bookedAt: string; // When the booking was made (timestamp as string)
}
