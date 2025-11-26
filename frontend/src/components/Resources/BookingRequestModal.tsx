/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 *  A pop-up window for users to request a booking for a resource.
 *  Includes a form to collect booking details and buttons to submit or cancel.
 *  Used in the User Dashboard when a user wants to book a resource.
 *  Sends the request to admins for approval.
 *
 *  UPDATE:
 *  - Previously: only updated local React state (setBookings, setResources).
 *    Nothing was saved in the database, so a page refresh lost all bookings.
 *  - Now integrates with backend API:
 */

import { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useBookings } from '../../context/useBookings.ts';
import { useResources } from '../../context/useResources';
import type { Booking } from '../../context/BookingTypes.ts';
import { USERNAME_KEY } from '../../context/storageKeys.ts';
import { api } from '../../api'; // UPDATED: use centralized API helper

// Props expected from the parent component
interface BookingRequestModalProps {
  show: boolean; // Whether the modal is visible
  onHide: () => void; // Function to close the modal
  resource: {
    id: number;
    title: string;
    location: string;
    capacity: number;
    tags: string[];
    imageUrl: string;
  };
  initialBooking?: Booking | null; // optional — when provided, modal will EDIT instead of creating a fresh booking
}

function BookingRequestModal({
  show,
  onHide,
  resource,
  initialBooking = null,
}: BookingRequestModalProps) {
  // Access global bookings/resources state and setter
  const { bookings, setBookings } = useBookings();
  const { resources, setResources } = useResources(); // UPDATED: also read resources to find resource_id

  // Selected date from calendar
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Time slot selection
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Purpose of the booking
  const [purpose, setPurpose] = useState('');
  const [unavailablePeriods, setUnavailablePeriods] = useState<any[]>([]);

  const timeSlots = [
    '08:00 - 09:30',
    '09:30 - 11:00',
    '11:00 - 12:30',
    '12:30 - 14:00',
    '14:00 - 15:30',
    '15:30 - 17:00',
    '17:00 - 18:30',
  ];

  // Handle time slot selection
  const handleSlotClick = (slot: string) => {
    setSelectedSlot(slot);
  };

  // Check if a time slot is already booked for the selected date.
  // Ignore the booking being edited (initialBooking) so the user can keep their own slot.
  // Block both approved and pending bookings to avoid double-booking.
  const isSlotUnavailable = (slot: string) => {
    if (!selectedDate) return false;
    const dateStr = selectedDate.toISOString().split('T')[0];

    // Check backend unavailability
    const isBlocked = unavailablePeriods.some((p) => {
      if (p.date !== dateStr) return false;
      // If no start/end time, the whole day is blocked
      if (!p.start_time && !p.end_time) return true;

      // Check for overlap
      // slot format: "HH:MM - HH:MM"
      const [slotStart, slotEnd] = slot.split(' - ');
      const pStart = p.start_time || '00:00';
      const pEnd = p.end_time || '23:59';

      // Simple string comparison works for 24h format "HH:MM"
      // Overlap condition: (StartA < EndB) and (EndA > StartB)
      return slotStart < pEnd && slotEnd > pStart;
    });

    if (isBlocked) return true;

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
      // Fetch unavailability for this resource
      if (resource.id) {
        api.getResourceDetails(resource.id).then((data) => {
          setUnavailablePeriods(data.unavailability || []);
        }).catch(err => console.error("Failed to fetch unavailability", err));
      }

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
  }, [show, initialBooking, resource.id]);

  // UPDATED: async so we can call the backend before updating local state
  const handleSubmit = async () => {
    if (!selectedDate || !selectedSlot) {
      alert('Please select a date and time slot.');
      return;
    }

    const dateStr = selectedDate.toISOString().split('T')[0];

    // Prevent double-booking on submit (for new bookings or when changing to a slot already taken by another booking)
    const conflict = bookings.some(
      (b) =>
        b.resourceTitle === resource.title &&
        b.date === dateStr &&
        b.time === selectedSlot &&
        b.id !== initialBooking?.id && // allow own booking when editing
        (b.status === 'approved' || b.status === 'pending')
    );
    if (conflict) {
      alert('Selected time slot is already taken. Please choose another slot.');
      return;
    }

    // Find the full resource in context to get its numeric ID for the backend
    const matchedResource = resources.find(
      (r) => r.title === resource.title && r.location === resource.location
    );
    if (!matchedResource) {
      console.error('[BookingRequestModal] Resource not found in context for', resource.title);
      alert('Resource not found. Please refresh the page and try again.');
      return;
    }

    const username = initialBooking?.username || localStorage.getItem(USERNAME_KEY) || 'Guest';

    try {
      if (initialBooking) {
        // ---------- EDIT EXISTING BOOKING ----------
        // Backend path: PUT /api/bookings/:id
        // NOTE: this assumes initialBooking.id corresponds to a DB row (stringified numeric ID)
        const bookingIdNum = Number(initialBooking.id);
        if (Number.isNaN(bookingIdNum)) {
          console.warn(
            '[BookingRequestModal] initialBooking.id is not numeric; skipping backend update',
            initialBooking.id
          );
        } else {
          await api.updateBooking(bookingIdNum, {
            date: dateStr,
            time: selectedSlot,
            purpose,
          });
        }

        const updatedBooking: Booking = {
          ...initialBooking,
          date: dateStr,
          time: selectedSlot,
          purpose,
        };

        // Replace existing booking in bookings state
        setBookings((prev) => prev.map((b) => (b.id === initialBooking.id ? updatedBooking : b)));

        // Single atomic update to resources: remove old slot from original resource and add new slot to the selected resource
        setResources((prev) =>
          prev.map((r) => {
            let bookedSlots = [...(r.bookedSlots || [])];

            // Remove the old slot if this is the original resource
            if (r.title === initialBooking.resourceTitle) {
              bookedSlots = bookedSlots.filter(
                (s: any) => !(s.date === initialBooking.date && s.time === initialBooking.time)
              );
            }

            // Add the new slot if this is the target resource (avoid duplicates)
            if (r.title === resource.title) {
              const exists = bookedSlots.some(
                (s: any) => s.date === updatedBooking.date && s.time === updatedBooking.time
              );
              if (!exists) {
                bookedSlots = [
                  ...bookedSlots,
                  {
                    date: updatedBooking.date,
                    time: updatedBooking.time,
                    status: updatedBooking.status,
                  },
                ];
              }
            }

            return { ...r, bookedSlots };
          })
        );
      } else {
        // ---------- CREATE NEW BOOKING ----------
        // Backend path: POST /api/bookings
        const res = await api.createBooking({
          resource_id: matchedResource.id, // numeric DB id
          date: dateStr,
          time: selectedSlot,
          purpose,
        });

        // Build the new booking object for the frontend from the DB response
        const newBooking: Booking = {
          id: String(res.id), // store DB id as string for consistency with Booking type
          username,
          resourceTitle: resource.title,
          resourceLocation: resource.location,
          date: dateStr,
          time: selectedSlot,
          purpose,
          status: 'pending',
          bookedAt: new Date().toISOString(),
        };

        // Update global bookings state
        setBookings((prev) => [...prev, newBooking]);

        // Mark the specific time slot of a resource as booked (pending)
        setResources((prev) =>
          prev.map((r) =>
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
    } catch (err) {
      console.error('[BookingRequestModal] Failed to save booking via API:', err);
      alert('Something went wrong while saving your booking. Please try again.');
    }
  };

  const handleClose = () => {
    setSelectedDate(null);
    setSelectedSlot(null);
    setPurpose('');
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          {initialBooking ? 'Modify Booking' : `Request Booking for ${resource.title}`}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="text-center mb-3">
          <img
            src={resource.imageUrl}
            alt={resource.title}
            className="img-fluid rounded"
            style={{ width: '100%', borderRadius: '8px', maxHeight: '200px', objectFit: 'cover' }}
          />
          <p className="mt-2">
            Location: {resource.location}
            {' • '}
            Capacity: {resource.capacity}
          </p>
        </div>

        <div className="mb-3 centered">
          <Calendar
            className="ms-auto me-auto"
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
                  ? 'secondary'
                  : selectedSlot === slot
                    ? 'primary'
                    : 'outline-primary'
              }
              disabled={isSlotUnavailable(slot)}
            >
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
          disabled={!selectedDate || !selectedSlot || !purpose.trim()}
        >
          {initialBooking ? 'Save Changes' : 'Submit Booking Request'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default BookingRequestModal;
