/**
 * UserDash
 * ---------------------------------------------
 * Overview:
 * Main dashboard for non-admin users (students and faculty).
 * Allows users to browse available resources and make bookings.
 *
 * Functionality:
 * - Displays two main tabs:
 *   1. “Browse Resources” → shows all available resources.
 *   2. “My Bookings” → lists booked resources
 * - Integrates with ResourceContext for shared resource data.
 * - Saves user bookings in localStorage under `campusbook_bookings`.
 *
 * TODO:
 * - Add booking cancellation and status tracking (approved/pending/rejected).
 */

import { useState, useEffect } from 'react';
import Header from '../components/Layout/Header';
import TabSwitch from '../components/Layout/TabSwitch.tsx';
import ResourceSection from '../components/Resources/ResourceSection.tsx';
import { useResources } from '../context/useResources.ts';
import type { Booking } from '../context/ResourceTypes.ts';

export default function UserDash() {
  // ----------------------------
  // State management
  // ----------------------------
  const [activeTab, setActiveTab] = useState<'resources' | 'bookings'>('resources');
  const { resources, setResources } = useResources();

  // LocalStorage key for user bookings
  const BOOKINGS_KEY = 'campusbook_bookings';

  // Load user's bookings from localStorage
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_KEY);
      return raw ? (JSON.parse(raw) as Booking[]) : [];
    } catch {
      return [];
    }
  });

  // Persist bookings when they change
  useEffect(() => {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  // ----------------------------
  // Handle booking a resource
  // ----------------------------
  const handleBookResource = (index: number) => {
    const resource = resources[index];

    if (!resource.isAvailable) {
      alert('This resource is not available for booking.');
      return;
    }

    const username = localStorage.getItem('username') || 'Guest';

    // Create booking entry
    const newBooking = {
      username,
      resourceTitle: resource.title,
      resourceLocation: resource.location,
      bookedAt: new Date().toLocaleString(),
    };

    // Update localStorage bookings
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);

    // Update resource availability
    const updatedResources = resources.map((r, i) =>
      i === index ? { ...r, isAvailable: false } : r
    );
    setResources(updatedResources);

    alert(`You have booked "${resource.title}" successfully!`);
  };

  // ----------------------------
  // UI Rendering
  // ----------------------------
  return (
    <div>
      {/* Top navigation bar */}
      <Header />

      {/* Tabs */}
      <div className="pt-5 mb-4 px-5">
        <TabSwitch
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={[
            { key: 'resources', label: 'Browse Resources' },
            { key: 'bookings', label: 'My Bookings' },
          ]}
        />
      </div>

      {/* Resource browsing tab */}
      <div hidden={activeTab !== 'resources'} className="mb-3 px-5">
        <ResourceSection resources={resources} onBook={handleBookResource} />
      </div>

      {/* My Bookings tab */}
      <div hidden={activeTab !== 'bookings'} className="mb-3 px-5">
        <div className="p-5 bg-white rounded shadow-sm">
          <h5 className="mb-3">My Bookings</h5>

          {bookings.length > 0 ? (
            <ul className="list-group">
              {bookings.map((b, i) => (
                <li key={i} className="list-group-item">
                  <strong>{b.resourceTitle}</strong> — {b.resourceLocation}
                  <br />
                  <small className="text-muted">Booked on: {b.bookedAt}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted text-center mb-0">No bookings yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
