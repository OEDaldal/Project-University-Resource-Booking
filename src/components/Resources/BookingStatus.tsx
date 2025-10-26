// Displays a colored badge representing the current status of a booking.
// The badge color and label are dynamically determined based on the `status` prop.

import React from 'react';
import { Badge } from 'react-bootstrap';

// Define the props this component expects.
// `status` can only be one of the three specific string values — enforced by TypeScript union type.
interface BookingStatusProps {
  status: 'approved' | 'pending' | 'rejected';
}

// Define the functional component using TypeScript's React.FC for type safety.
const BookingStatus: React.FC<BookingStatusProps> = ({ status }) => {
  // Local variables to hold the color and label text for the badge.
  let color: string;
  let label: string;

  // Use a switch statement to decide which color and text to show based on the `status` value.
  switch (status) {
    case 'approved':
      color = 'success';
      label = 'Approved';
      break;
    case 'rejected':
      color = 'danger';
      label = 'Rejected';
      break;
    default:
      color = 'secondary';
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

export default BookingStatus;
