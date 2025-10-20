/**
 * - App's main administrative dashboard.
 * - Manage campus resources (create, edit, delete)
 * - View and manage user booking requests (pending, approved, rejected)
 * - Placeholder for future reports & analytics
 *
 *.   Data flow:
 * - Resources are managed via ResourceContext and persisted in localStorage.
 * - Booking data is currently static (to be replaced with dynamic BookingContext later).
 *
 * - `showModal` and `editIndex` handle resource creation/editing workflows.
 * - Buttons and tables dynamically render based on current app state.
 *
 */

import React, { useState } from 'react';
import { Button, Badge } from 'react-bootstrap';
import Header from '../components/Layout/Header';
import TabSwitch from '../components/Layout/TabSwitch';
import ResourceSection from '../components/Resources/ResourceSection';
import ResourceFormModal from '../components/Resources/ResourceFormModal';
import { useResources } from '../context/useResources';
import type { Resource } from '../context/ResourceTypes';

const AdminDash: React.FC = () => {
  // Active tab — controls what content is shown
  const [activeTab, setActiveTab] = useState<'bookings' | 'resources' | 'reports'>('bookings');

  // Modal controls for create/edit workflow
  const { resources, setResources } = useResources();
  // - `resources`: current list of all resources
  // - `setResources`: updates the list (adds, edits, deletes)

  // Modal control states
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState<number | undefined>(undefined);
  // Stores which resource index is being edited (if any)

  // Temporary sample booking data (TODO: Replace with Dynamic BookingContext)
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
      status: 'pending' as const,
    },
    {
      user: 'Cristiano',
      resource: 'Gym',
      date: '10/12/2025',
      time: '10:00 - 13:00',
      status: 'approved' as const,
    },
    {
      user: 'Cristiano',
      resource: 'Gym',
      date: '10/12/2025',
      time: '10:00 - 13:00',
      status: 'rejected' as const,
    },
  ];

  // Add or edit a resource depending on provided index
  const handleAddOrEditResource = (resource: Resource, index?: number) => {
    if (typeof index === 'number') {
      // If index provided , edit existing resource
      const next = [...resources];
      next[index] = resource;
      setResources(next);
    } else {
      // Else , add new resource to list
      setResources((prev) => [...prev, resource]);
    }
  };

  // Delete a resource by its index
  const handleDeleteResource = (index: number) => {
    setResources((prev) => prev.filter((_, i) => i !== index));
  };

  // Open edit modal for an existing resource
  const handleEditResource = (index: number) => {
    setEditIndex(index); // Save which resource to edit
    setShowModal(true); // Open modal
  };

  // Open modal for new resource creation
  const handleCreateResourceClick = () => {
    setEditIndex(undefined); // Clear edit index (new entry)
    setShowModal(true); // Open modal
  };

  return (
    <div className="bg-light min-vh-100">
      <Header />

      <div className="container py-4">
        {/* Dashboard header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold m-0">Admin Dashboard</h3>
        </div>

        {/* Tab navigation section */}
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

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <>
            {/* Pending booking requests table */}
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
                            {/* Approve & Reject buttons (not yet functional) */}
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

            {/* All bookings history table */}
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
                            {/* Colored badge to indicate booking status */}
                            <Badge
                              bg={
                                b.status === 'approved'
                                  ? 'primary'
                                  : b.status === 'pending'
                                  ? 'warning'
                                  : 'danger'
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

        {/* RESOURCES TAB */}
        {activeTab === 'resources' && (
          <div className="card shadow-sm">
            <div className="card-body">
              {/* Section header with "Add Resource" button */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title">Resource Management</h5>
                <Button variant="primary" onClick={handleCreateResourceClick}>
                  <i className="bi bi-plus-circle me-2"></i> Add Resource
                </Button>
              </div>

              <p className="text-muted">Add, edit, or remove resources available for booking</p>

              {/* Resource list (with edit/delete buttons enabled) */}
              <ResourceSection
                resources={resources}
                onEdit={handleEditResource}
                onDelete={handleDeleteResource}
              />

              {/* Create/Edit Modal for resources */}
              <ResourceFormModal
                show={showModal}
                onHide={() => setShowModal(false)}
                onSave={handleAddOrEditResource}
                editIndex={editIndex}
                initial={typeof editIndex === 'number' ? resources[editIndex] : null}
              />
            </div>
          </div>
        )}

        {/* REPORTS TAB (placeholder)*/}
        {activeTab === 'reports' && (
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Reports & Stats</h5>
              <p className="text-muted">Coming soon…</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDash;
