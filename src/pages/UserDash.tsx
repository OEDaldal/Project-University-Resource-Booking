/**
 * Main dashboard for non-admin users (students and faculty).
 * - Allows browsing of available resources and making bookings.
 * - Displays user's own booking history.
 *
 * Data flow:
 * - Bookings are persisted in localStorage using a centralized key (BOOKINGS_KEY).
 * - Resources are shared globally via ResourceContext.
 */

import { useState, useEffect } from 'react';
import TabSwitch from '../components/Layout/TabSwitch.tsx';
import ResourceSection from '../components/Resources/ResourceSection.tsx';
import { useResources } from '../context/useResources.ts';
import type { Booking } from '../context/BookingTypes.ts';
import Header from '../components/Layout/Header.tsx';
import { BOOKINGS_KEY, USERNAME_KEY } from '../context/storageKeys';
import { v4 as uuidv4 } from 'uuid'; // To generate unique ids, (npm install uuid)

export default function UserDash() {
  const [activeTab, setActiveTab] = useState<'resources' | 'bookings'>('resources');
  const { resources, setResources } = useResources();

  // Load user's saved bookings from localStorage.
  // Falls back to an empty array if none are found or data is invalid.
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_KEY);
      return raw ? (JSON.parse(raw) as Booking[]) : [];
    } catch {
      return [];
    }
  });

  // Persist bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  /**
   * Handles booking a resource.
   * - Validates resource availability
   * - Creates a new booking record
   * - Updates resource state and localStorage
   */
  const handleBookResource = (index: number) => {
    const resource = resources[index];

    if (!resource.isAvailable) {
      alert('This resource is not available for booking.');
      return;
    }

    const username = localStorage.getItem(USERNAME_KEY) || 'Guest';

    // Construct a new booking entry
    const newBooking = {
      id: uuidv4(),
      username, // from localStorage
      resourceTitle: resource.title,
      resourceLocation: resource.location,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      purpose: 'General use',
      status: 'pending' as const, // default booking status
      bookedAt: new Date().toISOString(), // precise timestamp
    };

    // Update state and persist
    setBookings((prev) => [...prev, newBooking]);

    // Update resource availability
    const updatedResources = resources.map((r, i) =>
      i === index ? { ...r, isAvailable: false } : r
    );
    setResources(updatedResources);

    alert(`You have booked "${resource.title}" successfully!`);
  };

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
          <ResourceSection resources={resources} onBook={handleBookResource} />
        </div>

        {/* My Bookings */}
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
    </div>
  );
}
