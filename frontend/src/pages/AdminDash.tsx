/**
 * - App's main administrative dashboard.
 * - Manage campus resources (create, edit, delete)
 * - View and manage user booking requests (pending, approved, rejected)
 * - reports & analytics tab
 *
 *   Data flow:
 * - Resources are managed via ResourceContext and persisted via backend.
 * - Bookings come from BookingContext, backed by /api/bookings.
 *
 */

import React, { useEffect, useState } from 'react';
import { Button, Badge } from 'react-bootstrap';
import Header from '../components/Layout/Header';
import TabSwitch from '../components/Layout/TabSwitch';
import ResourceSection from '../components/Resources/ResourceSection';
import ResourceFormModal from '../components/Resources/ResourceFormModal';
import { useResources } from '../context/useResources';
import { useBookings } from '../context/useBookings';
import type { Resource } from '../context/ResourceTypes';
import StatsSection from '../components/Admin/StatsSection';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

const AdminDash: React.FC = () => {
  // Set page title on component mount
  useEffect(() => {
    document.title = 'Admin Dashboard | CampusBook';
  }, []);

  // Active tab — controls what content is shown
  const [activeTab, setActiveTab] = useState<'bookings' | 'resources' | 'reports'>('bookings');

  // Access global bookings state and setter
  const { bookings, setBookings } = useBookings();

  // Modal controls for create/edit workflow
  const { resources, setResources } = useResources();

  // Modal control states
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState<number | undefined>(undefined);

  // Filter bookings to get only pending requests
  const pendingRequests = bookings.filter((b) => b.status === 'pending');

  // All bookings (no filter)
  const allBookings = bookings;

  // Update: Approve a booking request by its ID (now persisted to backend)
  const handleApprove = async (id: string) => {
    try {
      // Call backend: PATCH /api/bookings/:id/approve
      await api.approveBooking(Number(id));

      // On success, update local state to reflect approved status
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'approved' } : b)));
    } catch (err) {
      console.error('[AdminDash] Failed to approve booking:', err);
      alert('Failed to approve booking. Please try again.');
    }
  };

  // Update: Reject a booking request by its ID (now persisted to backend)
  const handleReject = async (id: string) => {
    try {
      // Call backend: PATCH /api/bookings/:id/reject
      await api.rejectBooking(Number(id));

      // On success, update local state to reflect rejected status
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'rejected' } : b)));
    } catch (err) {
      console.error('[AdminDash] Failed to reject booking:', err);
      alert('Failed to reject booking. Please try again.');
    }
  };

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
  const handleDeleteResource = async (index: number) => {
    const resourceToDelete = resources[index];
    if (!resourceToDelete) return;

    // Confirm deletion with the admin
    const confirmDelete = window.confirm(
      `Are you sure you want to delete the resource "${resourceToDelete.title}"? This action cannot be undone.`
    );
    if (!confirmDelete) return;

    try {
      // Call backend to delete resource
      await api.deleteResource(resourceToDelete.id);

      // On success, update local state to remove resource
      setResources((prev) => prev.filter((r) => r.id !== resourceToDelete.id));
    } catch (err) {
      console.error('[AdminDash] Failed to delete resource:', err);
      alert('Failed to delete resource. Please try again.');
    }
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

  const Navigate = useNavigate();

  useEffect(() => {
    // Reset to bookings tab when component mounts
    setActiveTab('bookings');
    // check if user is admin
    const userType = localStorage.getItem('userType');
    if (userType !== 'admin') {
      Navigate('/');
    }
  }, []);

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

        {/* MANAGE BOOKINGS TAB */}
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
                          <td>{req.username}</td>
                          <td>{req.resourceTitle}</td>
                          <td>{req.date}</td>
                          <td>{req.time}</td>
                          <td>{req.purpose}</td>
                          <td className="text-end">
                            {/* Approve & Reject buttons */}
                            <Button
                              variant="success"
                              size="sm"
                              className="me-2"
                              onClick={() => handleApprove(req.id)}
                            >
                              <i className="bi bi-check-circle me-1"></i> Approve
                            </Button>

                            <Button variant="danger" size="sm" onClick={() => handleReject(req.id)}>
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
                          <td>{b.username}</td>
                          <td>{b.resourceTitle}</td>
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

        {/* MANAGE RESOURCES TAB */}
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

        {/* REPORTS TAB - Updated with StatsSection */}
        {activeTab === 'reports' && (
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Reports & Stats</h5>
              <p className="text-muted mb-4">System usage statistics and analytics</p>

              {/* New Stats Section Integration */}
              <StatsSection />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDash;
