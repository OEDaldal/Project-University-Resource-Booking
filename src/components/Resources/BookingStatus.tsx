/**
 * BookingStatus
 * - Displays a colored badge representing the current status of a booking.
 * - The badge color and label are dynamically determined based on the `status` prop.
 *
 * Usage:
 * - Will be used in AdminDash.tsx and potentially UserDash.tsx  to show whether a booking
 *   is Approved, Pending, or Rejected.
 *
 * Notes:
 * - Accepts one prop: `status`, which must be one of 'approved' | 'pending' | 'rejected'.
 * - Dynamically selects the Bootstrap badge color and label text based on that status.
 * - Purely presentational: no internal logic or side effects.
 */

import React from 'react';
// Imports React to define a functional component using React.FC.

import { Badge } from 'react-bootstrap';
// Imports the Bootstrap Badge component for consistent styling.

// Define the props this component expects.
// `status` can only be one of the three specific string values — enforced by TypeScript union type.
interface BookingStatusProps {
  status: 'approved' | 'pending' | 'rejected';
}

// Define the functional component using TypeScript's React.FC for type safety.
const BookingStatus: React.FC<BookingStatusProps> = ({ status }) => {
  // Local variables to hold the color (Bootstrap variant) and label text for the badge.
  let color: string;
  let label: string;

  // Use a switch statement to decide which color and text to show based on the `status` value.
  switch (status) {
    case 'approved':
      color = 'success'; // Bootstrap green color for approved bookings
      label = 'Approved'; // The text displayed on the badge
      break;
    case 'rejected':
      color = 'danger'; // Bootstrap red color for rejected bookings
      label = 'Rejected';
      break;
    default:
      color = 'secondary'; // Grey color for pending or undefined statuses
      label = 'Pending';
      break;
  }

  // Return a Bootstrap Badge element.
  // The `bg` prop sets the color, and `text-capitalize` ensures the label text starts with a capital letter.
  return (
    <Badge bg={color} className="text-capitalize">
      {label}
    </Badge>
  );
};

// Export as default so it can be imported directly in other components (like AdminDash.tsx).
export default BookingStatus;
