// OB- Added Badge component for 3 states
import React from 'react';
import { Badge } from 'react-bootstrap';

interface BookingStatusProps {
  status: 'approved' | 'pending' | 'rejected';
}

const BookingStatus: React.FC<BookingStatusProps> = ({ status }) => {
  let color: string;
  let label: string;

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

  return (
    <Badge bg={color} className="text-capitalize">
      {label}
    </Badge>
  );
};

export default BookingStatus;
