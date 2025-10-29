/*
 *  A pop-up window for users to request a booking for a resource.
 *  Includes a form to collect booking details and buttons to submit or cancel.
 *  Used in the User Dashboard when a user wants to book a resource.
 *  Sends the request to admins for approval.
 */

import { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useBookings } from '../../context/useBookings.ts';
import { useResources } from "../../context/useResources";
import type { Booking } from '../../context/BookingTypes.ts';
import { v4 as uuidv4 } from 'uuid';
import { USERNAME_KEY } from '../../context/storageKeys.ts';

// Props expected from the parent component
interface BookingRequestModalProps {
  show: boolean; // Whether the modal is visible
  onHide: () => void; // Function to close the modal
  resource: {
    title: string;
    location: string;
    capacity: number;
    tags: string[];
    imageUrl: string;
  };
  initialBooking?: Booking | null; // optional — when provided, modal will EDIT instead of creating a fresh booking
}

function BookingRequestModal({ show, onHide, resource, initialBooking = null }: BookingRequestModalProps) {

  // Access global bookings/resources state and setter
  const { bookings, setBookings } = useBookings();
  const { setResources } = useResources();

  // Selected date from calendar
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Time slot selection
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Purpose of the booking
  const [purpose, setPurpose] = useState('');

  const timeSlots = [
    '08:00 - 09:30', '09:30 - 11:00', '11:00 - 12:30', '12:30 - 14:00',
    '14:00 - 15:30', '15:30 - 17:00', '17:00 - 18:30'
  ];

  // Handle time slot selection
  const handleSlotClick = (slot: string) => {
    setSelectedSlot(slot);
  }

  // Check if a time slot is already booked for the selected date.
  // Ignore the booking being edited (initialBooking) so the user can keep their own slot.
  // Block both approved and pending bookings to avoid double-booking.
  const isSlotUnavailable = (slot: string) => {
    if (!selectedDate) return false;
    const dateStr = selectedDate.toISOString().split('T')[0];
    return bookings.some(
      (b) =>
        b.resourceTitle === resource.title &&
        b.date === dateStr &&
        b.time === slot &&
        // allow the same booking being edited to appear available
        b.id !== initialBooking?.id &&
        // treat pending/approved as occupied
        (b.status === 'approved' || b.status === 'pending')
    );
  };

  useEffect(() => {
    if (show) {
      // If editing, prefill form
      if (initialBooking) {
        setSelectedDate(new Date(initialBooking.date + 'T00:00:00'));
        setSelectedSlot(initialBooking.time || null);
        setPurpose(initialBooking.purpose || '');
      } else {
        setSelectedDate(null);
        setSelectedSlot(null);
        setPurpose('');
      }
    }
  }, [show, initialBooking]);

  const handleSubmit = () => {
    if (!selectedDate || !selectedSlot) {
      alert('Please select a date and time slot.');
      return;
    }

    const newBooking: Booking = {
      id: initialBooking ? initialBooking.id : uuidv4(),
      username: initialBooking?.username || localStorage.getItem(USERNAME_KEY) || 'Guest',
      resourceTitle: resource.title,
      resourceLocation: resource.location,
      date: selectedDate.toISOString().split('T')[0],
      time: selectedSlot,
      purpose,
      status: initialBooking?.status || 'pending',
      bookedAt: initialBooking?.bookedAt || new Date().toISOString(),
    };

    // Prevent double-booking on submit (for new bookings or when changing to a slot already taken by another booking)
    const conflict = bookings.some(
      (b) =>
        b.resourceTitle === newBooking.resourceTitle &&
        b.date === newBooking.date &&
        b.time === newBooking.time &&
        b.id !== newBooking.id && // allow own booking when editing
        (b.status === 'approved' || b.status === 'pending')
    );
    if (conflict) {
      alert('Selected time slot is already taken. Please choose another slot.');
      return;
    }

    if (initialBooking) {
      // Replace existing booking in bookings state
      setBookings(prev => prev.map(b => (b.id === initialBooking.id ? newBooking : b)));

      // Single atomic update to resources: remove old slot from original resource and add new slot to the selected resource
      setResources(prev =>
        prev.map(r => {
          // start with current bookedSlots or empty array
          const current = [...(r.bookedSlots || [])];

          // if this is the original resource where the booking was, remove the old slot
          if (r.title === initialBooking.resourceTitle) {
            const filtered = current.filter(
              (s: any) => !(s.date === initialBooking.date && s.time === initialBooking.time)
            );
            // if the resource is also the target resource, we'll add new slot below
            return { ...r, bookedSlots: filtered };
          }

          return r;
        }).map(r => {
          // now add new slot to the target resource (avoid duplicates)
          if (r.title === resource.title) {
            const exists = (r.bookedSlots || []).some(
              (s: any) => s.date === newBooking.date && s.time === newBooking.time
            );
            if (exists) return r;
            return {
              ...r,
              bookedSlots: [
                ...(r.bookedSlots || []),
                {
                  date: newBooking.date,
                  time: newBooking.time,
                  status: newBooking.status,
                },
              ],
            };
          }
          return r;
        })
      );
    } else {
      // Create new booking path
      setBookings(prev => [...prev, newBooking]);

      // Mark the specific time slot of a resource as booked (pending)
      setResources(prev =>
        prev.map(r =>
          r.title === resource.title
            ? {
              ...r,
              bookedSlots: [
                ...(r.bookedSlots || []),
                {
                  date: newBooking.date,
                  time: newBooking.time,
                  status: newBooking.status,
                },
              ],
            }
            : r
        )
      );
    }

    onHide();
  };

  const handleClose = () => {
    setSelectedDate(null);
    setSelectedSlot(null);
    setPurpose('');
    onHide();
  }

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{initialBooking ? 'Modify Booking' : `Request Booking for ${resource.title}`}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className='text-center mb-3'>
          <img src={resource.imageUrl} alt={resource.title} className="img-fluid rounded" style={{ width: '100%', borderRadius: '8px', maxHeight: '200px', objectFit: 'cover' }} />
          <p className="mt-2">
            Location: {resource.location}
            Capacity: {resource.capacity}
          </p>
        </div>

        <div className="mb-3 centered">
          <Calendar className="ms-auto me-auto"
            onChange={(value) => {
              if (value instanceof Date) {
                setSelectedDate(value);
              }
            }}
            value={selectedDate}
          />
        </div>

        <div className="d-flex flex-wrap gap-2 mb-3 me-auto ms-auto">
          {timeSlots.map((slot) => (
            <Button
              key={slot}
              onClick={() => handleSlotClick(slot)}
              variant={
                isSlotUnavailable(slot)
                  ? 'secondary' : selectedSlot === slot ? 'primary' : 'outline-primary'
              }
              disabled={isSlotUnavailable(slot)}>
              {slot}
            </Button>
          ))}
        </div>

        <Form.Group>
          <Form.Label>Purpose of Booking</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter the purpose of your booking"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={!selectedDate || !selectedSlot || !purpose.trim()}>
          {initialBooking ? 'Save Changes' : 'Submit Booking Request'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default BookingRequestModal;