/**
 * This component represents the main dashboard for administrators.
 * It allows them to:
 *  - View and manage booking requests.
 *  - Approve or reject pending requests.
 *  - View a full list of all bookings and their statuses.
 *  - Switch between tabs for different management areas (Bookings, Resources, Reports).
 * TODO: Resources and reports Tabs
 */

import React, { useState } from 'react';
import { Button, Badge } from 'react-bootstrap';
import { Navbar } from '../components/Layout/Header';
import TabSwitch from '../components/Layout/TabSwitch';

const AdminDash: React.FC = () => {
  /**
   * State: activeTab
   * Tracks which dashboard section (tab) is currently active.
   * Possible values: 'bookings', 'resources', 'reports'.
   */
  const [activeTab, setActiveTab] = useState<'bookings' | 'resources' | 'reports'>('bookings');

  /**
   * Hard Coded Example data
   * Eventually, Data would be fetched from database.
   */
  const pendingRequests = [
    {
      user: 'Cristiano',
      resource: 'Gym',
      date: '10/12/2025',
      time: '10:00 - 13:00',
      purpose: 'Abs, Abs, and Abs',
    },
    {
      user: 'Omer Daldal',
      resource: 'Private Bathroom',
      date: '2/5/2099',
      time: '10:15 - 19:15',
      purpose: 'You know',
    },
  ];

  const allBookings = [
    {
      user: 'Cristiano',
      resource: 'Gym',
      date: '10/12/2025',
      time: '10:00 - 13:00',
      status: 'pending',
    },
    {
      user: 'Cristiano',
      resource: 'Gym',
      date: '10/12/2025',
      time: '10:00 - 13:00',
      status: 'approved',
    },
    {
      user: 'Cristiano',
      resource: 'Gym',
      date: '10/12/2025',
      time: '10:00 - 13:00',
      status: 'rejected',
    },
  ];

  return (
    <div className="bg-light min-vh-100">
      {/* Navigation bar at the top of the page */}
      // TODO: Navbar must be updated to dynamically change
      <Navbar />
      <div className="container py-4">
        {/* Header section with dashboard title and admin info */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold m-0">Admin Dashboard</h3>
        </div>

        {/* ---------------------------------------------------
         * Tab Navigation Section
         * Allows admin to switch between dashboard sections
         * --------------------------------------------------- */}
        <div className="mb-4">
          <TabSwitch
            activeTab={activeTab}
            onTabChange={setActiveTab}
            tabs={[
              { key: 'bookings', label: 'Manage Bookings' },
              { key: 'resources', label: 'Manage Resources' },
              { key: 'reports', label: 'Reports & Stats' },
            ]}
          />
        </div>

        {/* ---------------------------------------------------
         * Bookings Section (only visible when activeTab === 'bookings')
         * --------------------------------------------------- */}
        {activeTab === 'bookings' && (
          <>
            {/* Pending Booking Requests */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="card-title">Pending Booking Requests</h5>
                <p className="text-muted mb-4">
                  Review and approve or reject booking requests from users
                </p>

                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Resource</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Purpose</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingRequests.map((req, i) => (
                        <tr key={i}>
                          <td>{req.user}</td>
                          <td>{req.resource}</td>
                          <td>{req.date}</td>
                          <td>{req.time}</td>
                          <td>{req.purpose}</td>
                          <td className="text-end">
                            {/* Approve and Reject buttons */}
                            <Button variant="success" size="sm" className="me-2">
                              <i className="bi bi-check-circle me-1"></i> Approve
                            </Button>
                            <Button variant="danger" size="sm">
                              <i className="bi bi-x-circle me-1"></i> Reject
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* All Bookings History */}
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">All Bookings</h5>
                <p className="text-muted mb-4">Complete history of all booking requests</p>

                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Resource</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allBookings.map((b, i) => (
                        <tr key={i}>
                          <td>{b.user}</td>
                          <td>{b.resource}</td>
                          <td>{b.date}</td>
                          <td>{b.time}</td>
                          <td>
                            {/* Badge color changes based on booking status */}
                            <Badge
                              bg={
                                b.status === 'approved'
                                  ? 'primary' // Blue for approved
                                  : b.status === 'pending'
                                  ? 'warning' // Yellow for pending
                                  : 'danger' // Red for rejected
                              }
                              text={b.status === 'pending' ? 'dark' : 'white'}
                              className="text-capitalize"
                            >
                              {b.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDash;
