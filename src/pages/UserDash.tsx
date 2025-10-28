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
import Header from '../components/Layout/Header.tsx';
import { useBookings } from '../context/useBookings.ts';


export default function UserDash() {

  // Set page title on component mount
  useEffect(() => {
    document.title = 'User Dashboard | CampusBook';
  }, []);

  const [activeTab, setActiveTab] = useState<'resources' | 'bookings'>('resources');
  const { resources } = useResources();
  const { bookings } = useBookings();

  const myBookings = bookings.filter(b => b.status === 'approved' || b.status === 'pending');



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
            {bookings.length > 0 ? (
              <ul className="list-group">
                {myBookings.map((b, i) => (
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
