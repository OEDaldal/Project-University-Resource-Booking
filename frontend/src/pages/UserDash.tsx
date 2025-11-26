/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Main dashboard for non-admin users (students and faculty).
 * - Allows browsing of available resources and making bookings.
 * - Displays user's own booking history.
 *
 * Data flow:
 * - Bookings are now backed by the backend via BookingContext.
 * - Resources are shared globally via ResourceContext.
 */

import { useState, useEffect } from 'react';
import TabSwitch from '../components/Layout/TabSwitch.tsx';
import ResourceSection from '../components/Resources/ResourceSection.tsx';
import { useResources } from '../context/useResources.ts';
import Header from '../components/Layout/Header.tsx';
import { useBookings } from '../context/useBookings.ts';
import BookingRequestModal from '../components/Resources/BookingRequestModal.tsx';
import BookingStatus from '../components/Resources/BookingStatus.tsx';
import { api } from '../api';

export default function UserDash() {
  // Set page title on component mount
  useEffect(() => {
    document.title = 'User Dashboard | CampusBook';
  }, []);

  const [activeTab, setActiveTab] = useState<'resources' | 'bookings'>('resources');
  // get setters so we can update context state when cancelling
  const { resources, setResources } = useResources();
  const { bookings, setBookings } = useBookings();

  const myBookings = bookings.
  filter((b) => b.status === 'approved' || b.status === 'pending' || b.status === 'rejected')
    .slice()
    .sort((a, b) => {
      // Sort by date descending, then time descending
      if (a.date !== b.date) {
        return a.date.localeCompare(b.date);
      }
      return b.time.localeCompare(a.time);
    });

  // modal/edit state
  const [showModal, setShowModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState<any | null>(null);
  const [editingResource, setEditingResource] = useState<any | null>(null);

  // Update: delete / cancel a booking via backend + context
  const handleCancel = async (booking: any) => {
    if (!booking?.id) return;

    // confirm with user
    if (!window.confirm('Cancel this booking? This action cannot be undone.')) return;

    try {
      // Call backend: DELETE /api/bookings/:id
      await api.cancelBooking(Number(booking.id));

      // On success, remove booking from bookings context
      setBookings((prev) => prev.filter((b) => b.id !== booking.id));

      // remove the booked slot from the corresponding resource's bookedSlots
      setResources((prev) =>
        prev.map((r) =>
          r.title === booking.resourceTitle
            ? {
              ...r,
              bookedSlots: (r.bookedSlots || []).filter(
                (s: any) => !(s.date === booking.date && s.time === booking.time)
              ),
            }
            : r
        )
      );
    } catch (err) {
      console.error('[UserDash] Failed to cancel booking:', err);
      alert('Failed to cancel booking. Please try again.');
    }
  };

  const handleModify = (booking: any) => {
    // find the resource object for the booking so modal can reuse existing component
    const res = resources.find((r) => r.title === booking.resourceTitle) || {
      title: booking.resourceTitle,
      location: booking.resourceLocation || '',
      capacity: 0,
      tags: [],
      imageUrl: '',
    };
    setEditingResource(res);
    setEditingBooking(booking);
    setShowModal(true);
  };

  const handleModalHide = () => {
    setShowModal(false);
    setEditingBooking(null);
    setEditingResource(null);
  };

  // Resolve booking location with fallbacks to display location info
  function resolveBookingLocation(
    booking: any,
    resources: any[]
  ): string {
    if (booking.resourceLocation) return booking.resourceLocation;

    const byId = resources.find((r) => r.id === booking.resourceId);
    if (byId?.location) return byId.location;

    const byTitle = resources.find((r) => r.title === booking.resourceTitle);
    if (byTitle?.location) return byTitle.location;

    return 'Location unavailable';
  }

  return (
    <div>
      <Header />

      {/* Main content container with spacing below header */}
      <div style={{ paddingTop: '80px' }}>
        {/* Tabs */}
        <div className="mb-4 px-5">
          <TabSwitch
            activeTab={activeTab}
            onTabChange={setActiveTab}
            tabs={[
              { key: 'resources', label: 'Browse Resources' },
              { key: 'bookings', label: 'My Bookings' },
            ]}
          />
        </div>

        {/* Browse Resources */}
        <div hidden={activeTab !== 'resources'} className="mb-3 px-5">
          <ResourceSection resources={resources} />
        </div>

        {/* My Bookings */}
        <div hidden={activeTab !== 'bookings'} className="mb-3 px-5">
          <div className="p-5 bg-white rounded shadow-sm">
            <h5 className="mb-3">My Bookings</h5>
            {myBookings.length > 0 ? (
              <ul className="list-group">
                {myBookings.map((b, i) => (
                  <li
                    key={b.id ?? i}
                    className="list-group-item d-flex align-items-start justify-content-between"
                  >
                    <div>
                      <strong>{b.resourceTitle}</strong> — {" "}
                      <BookingStatus status={b.status} />
                      <br/>
                      <small className="text-muted">Date: {b.date} at {b.time}</small>
                      <br/>
                      <small className="text-muted">Location: {resolveBookingLocation(b, resources)}</small>
                    </div>

                    {/* action buttons aligned to the right inside the list item */}
                    <div className="ms-3 mt-2 d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        aria-label={`Modify booking ${i}`}
                        onClick={() => handleModify(b)}
                      >
                        Modify
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        aria-label={`Cancel booking ${i}`}
                        onClick={() => handleCancel(b)}
                      >
                        Cancel
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted text-center mb-0">No bookings yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* reuse existing BookingRequestModal for modify flow */}
      {showModal && editingResource && (
        <BookingRequestModal
          show={showModal}
          onHide={handleModalHide}
          resource={editingResource}
          initialBooking={editingBooking}
        />
      )}
    </div>
  );
}
