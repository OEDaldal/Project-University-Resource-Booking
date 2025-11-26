/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * - Provides a form inside a Bootstrap modal to create or edit a resource.
 * - Handles both "Add New Resource" and "Edit Resource" modes dynamically
 *   based on the presence of `editIndex` and `initial` props.
 *
 * UPDATED:
 * - Persists resources via backend:
 *   • Create resource -> POST /api/resources
 *   • Edit resource   -> PUT  /api/resources/:id
 * - Also persists unavailability:
 *   • For existing resources: handled live in UnavailabilityModal via API.
 *   • For newly created resources: after create, we POST all entries in
 *     `form.unavailableDates` using /api/resources/:id/unavailability.
 */

import React, { useEffect, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import type { Resource } from '../../context/ResourceTypes';
import ImagePickerModal from './ImagePickerModal.tsx';
import { imageCatalog } from './ImageCatalog.ts';
import UnavailabilityModal from './UnavailabilityModal.tsx';
import { api } from '../../api'; // backend API helper

// Defines the props this modal expects from its parent (AdminDash)
interface ResourceFormModalProps {
  show: boolean; // Controls if modal is visible
  onHide: () => void; // Called when modal is closed
  onSave: (resource: Resource, index?: number) => void; // Called after successful save
  editIndex?: number; // editing an existing resource if defined
  initial?: Resource | null; // Optional initial data for edit mode
}

// Default empty resource (used for creating new resources)
const emptyResource: Resource = {
  id: 0, // placeholder; real ID assigned by backend on create
  title: '',
  category: '',
  tags: [],
  capacity: 1,
  imageUrl: '',
  location: '',
  isAvailable: true,
  description: '',
  bookedSlots: [],
  unavailableDates: [],
};

// Functional component definition
const ResourceFormModal: React.FC<ResourceFormModalProps> = ({
                                                               show,
                                                               onHide,
                                                               onSave,
                                                               editIndex,
                                                               initial,
                                                             }) => {
  // Local state for form data (mirrors Resource structure)
  const [form, setForm] = useState<Resource>(emptyResource);

  // Separate state for tags (typed as a single string in the input)
  const [tagsInput, setTagsInput] = useState<string>('');

  // State to control visibility of the ImagePickerModal
  const [showImagePicker, setShowImagePicker] = useState(false);

  // State to control visibility of the Unavailability Dates modal
  const [showUnavailabilityModal, setShowUnavailabilityModal] = useState(false);

  // useEffect runs when `initial` or `show` changes
  // pre-fills the form when editing / resets it when adding a new resource
  useEffect(() => {
    if (initial) {
      // Editing mode — load existing resource data
      setForm(initial);
      setTagsInput(initial.tags.join(', ')); // Convert array -> comma-separated string
    } else {
      // Adding mode — start with empty fields
      setForm(emptyResource);
      setTagsInput('');
    }
  }, [initial, show]);

  const previewImageSrc = form.imageUrl.length > 0
    ? form.imageUrl.startsWith('http') || form.imageUrl.startsWith('/resource-images/')
      ? form.imageUrl
      : `/resource-images/${form.imageUrl}`
    : '';

  // Handles form submission (Add or Edit)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form refresh behavior

    // Parse the tags string into an array of clean tag strings
    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t): t is string => t.length > 0);

    // Payload shape expected by backend /api/resources routes
    const backendPayload = {
      title: form.title,
      category: form.category,
      tags: parsedTags,
      capacity: Number(form.capacity) || 1,
      imageUrl: form.imageUrl,
      location: form.location,
      description: form.description,
      isAvailable: form.isAvailable,
    };

    try {
      if (typeof editIndex === 'number' && initial) {
        // ---------- EDIT EXISTING RESOURCE ----------
        // Backend: PUT /api/resources/:id
        await api.updateResource(initial.id, backendPayload);

        // Construct updated Resource object for frontend context
        const updatedResource: Resource = {
          ...initial,
          ...backendPayload,
          tags: parsedTags,
          capacity: backendPayload.capacity,
          // keep existing bookedSlots + updated unavailableDates from form
          bookedSlots: form.bookedSlots,
          unavailableDates: form.unavailableDates,
        };

        // Send data back to parent via onSave()
        onSave(updatedResource, editIndex);
      } else {
        // ---------- CREATE NEW RESOURCE ----------
        // Backend: POST /api/resources
        const res = await api.createResource(backendPayload);

        // Construct new Resource object with ID from backend
        const newResource: Resource = {
          id: res.id,
          ...backendPayload,
          tags: parsedTags,
          bookedSlots: [],
          unavailableDates: form.unavailableDates || [],
        };

        // Persist any unavailability entries for this new resource
        if (form.unavailableDates && form.unavailableDates.length > 0) {
          for (const entry of form.unavailableDates) {
            try {
              await api.addResourceUnavailability(res.id, {
                date: entry.date,
                startTime: entry.startTime,
                endTime: entry.endTime,
                reason: entry.reason,
              });
            } catch (err) {
              console.error(
                '[ResourceFormModal] Failed to save unavailability for new resource:',
                err
              );
            }
          }
        }

        // Send data back to parent via onSave()
        onSave(newResource);
      }

      // Close modal after saving
      onHide();
    } catch (err) {
      console.error('[ResourceFormModal] Failed to save resource via API:', err);
      alert('Failed to save resource. Please try again.');
    }
  };

  return (
    // Bootstrap modal container, controlled by the `show` prop
    <Modal show={show} onHide={onHide} centered>
      <Form onSubmit={handleSubmit}>
        {/* ---------- MODAL HEADER ---------- */}
        <Modal.Header closeButton>
          <Modal.Title>
            {typeof editIndex === 'number' ? 'Edit Resource' : 'Add New Resource'}
          </Modal.Title>
        </Modal.Header>

        {/* ---------- MODAL BODY (Form fields) ---------- */}
        <Modal.Body>
          {/* Title input */}
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </Form.Group>

          {/* Category input */}
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
          </Form.Group>

          {/* Capacity input (numeric) */}
          <Form.Group className="mb-3">
            <Form.Label>Capacity</Form.Label>
            <Form.Control
              type="number"
              min={1}
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
              required
            />
          </Form.Group>

          {/* Location input */}
          <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Control
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </Form.Group>

          {/* Description (textarea) */}
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </Form.Group>

          {/* Image URL / Picker */}
          <Form.Group className="mb-3">
            <Form.Label>Image</Form.Label>
            <div className="d-flex align-items-center gap-3">
              {form.imageUrl && (
                <img
                  src={previewImageSrc}
                  alt="Selected"
                  style={{
                    width: '80px',
                    height: '60px',
                    objectFit: 'cover',
                    borderRadius: '5px',
                    border: '1px solid #ddd',
                  }}
                />
              )}
              <Button variant="outline-primary" onClick={() => setShowImagePicker(true)}>
                Choose Image
              </Button>
            </div>
          </Form.Group>

          <ImagePickerModal
            show={showImagePicker}
            onHide={() => setShowImagePicker(false)}
            onSelect={(img) => setForm({ ...form, imageUrl: img })}
            images={imageCatalog}
          />

          {/* Tags input */}
          <Form.Group className="mb-3">
            <Form.Label>Tags (comma-separated)</Form.Label>
            <Form.Control
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. quiet, whiteboard, TV"
            />
          </Form.Group>

          {/* Button for Unavailability Dates management */}
          <Button
            variant="outline-warning"
            size="sm"
            onClick={() => setShowUnavailabilityModal(true)}
          >
            Manage Unavailability Schedules
          </Button>

          <UnavailabilityModal
            show={showUnavailabilityModal}
            onHide={() => setShowUnavailabilityModal(false)}
            existingDates={form.unavailableDates || []}
            // Pass resourceId only for existing resources; new ones get persisted after create
            resourceId={initial?.id ?? null}
            onSave={(newEntry) => {
              setForm((prev) => ({
                ...prev,
                unavailableDates: [...(prev.unavailableDates || []), newEntry],
              }));
            }}
            onRemove={(updatedDates) => {
              setForm((prev) => ({
                ...prev,
                unavailableDates: updatedDates.filter(
                  (d) => d && d.date && (d.startTime || d.endTime)
                ),
              }));
            }}
          />
        </Modal.Body>

        {/* ---------- MODAL FOOTER ---------- */}
        <Modal.Footer>
          {/* Cancel button simply closes the modal */}
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>

          {/* Submit button — label changes based on Add/Edit mode */}
          <Button variant="primary" type="submit">
            {typeof editIndex === 'number' ? 'Save Changes' : 'Create Resource'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ResourceFormModal;
