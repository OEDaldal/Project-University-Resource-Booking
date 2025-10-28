/**
 * - Provides a form inside a Bootstrap modal to create or edit a resource.
 * - Handles both "Add New Resource" and "Edit Resource" modes dynamically
 *   based on the presence of `editIndex` and `initial` props.
 */

import React, { useEffect, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import type { Resource } from '../../context/ResourceTypes';
import ImagePickerModal from './ImagePickerModal.tsx';
import { imageCatalog } from './ImageCatalog.ts';
import UnavailabilityModal from './UnavailabilityModal.tsx';

// Defines the props this modal expects from its parent (AdminDash)
interface ResourceFormModalProps {
  show: boolean; // Controls if modal is visible
  onHide: () => void; // Called when modal is closed
  onSave: (resource: Resource, index?: number) => void; // Called on form submit
  editIndex?: number; // editing an existing resource if defined
  initial?: Resource | null; // Optional initial data for edit mode
}

// Default empty resource (used for creating new resources)
const emptyResource: Resource = {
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
      setTagsInput(initial.tags.join(', ')); // Convert array , comma-separated string
    } else {
      // Adding mode — start with empty fields
      setForm(emptyResource);
      setTagsInput('');
    }
  }, [initial, show]);

  // Handles form submission (Add or Edit)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form refresh behavior

    // Parse the tags string into an array of clean tag strings
    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t): t is string => t.length > 0);

    // Construct the final Resource object to save
    const payload: Resource = {
      ...form,
      tags: parsedTags, // Replace string with parsed array
      capacity: Number(form.capacity) || 1, // Ensure capacity is a valid number
    };

    // Send data back to parent via onSave()
    onSave(payload, editIndex);

    // Close modal after saving
    onHide();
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

          {/* Image URL input */}
          <Form.Group className="mb-3">
            <Form.Label>Image</Form.Label>
            <div className="d-flex align-items-center gap-3">
              {form.imageUrl && (
                <img
                  src={form.imageUrl}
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
