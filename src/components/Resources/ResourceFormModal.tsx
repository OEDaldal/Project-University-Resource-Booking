/**
 * ResourceFormModal
 * - Provides a form inside a Bootstrap modal to create or edit a resource.
 * - Handles both "Add New Resource" and "Edit Resource" modes dynamically
 *   based on the presence of `editIndex` and `initial` props.
 *
 * Usage:
 * - Used inside AdminDash.tsx, within the "Manage Resources" tab.
 * - Opened when the admin clicks “Add Resource” or edits an existing one.
 * - On submission, sends the updated resource object back to the parent via onSave().
 *
 * Dynamic Behavior:
 * - Switches between Add/Edit modes by checking if `editIndex` is defined.
 * - Automatically fills the form with existing resource data when editing.
 * - Updates local state as the admin types into form fields.
 *
 * Notes:
 * - Uses React-Bootstrap components (Modal, Button, Form) for layout and styling.
 * - Relies on Resource type from context for data structure consistency.
 * - Handles tag input as a comma-separated string, then parses it into an array.
 */

import React, { useEffect, useState } from 'react';
// useState: to track form inputs
// useEffect: to populate the form when editing an existing resource

import { Modal, Button, Form } from 'react-bootstrap';
// Imports Bootstrap components for UI layout and modal behavior

import type { Resource } from '../../context/ResourceTypes';
// Imports the Resource type so the form matches the expected structure

// Defines the props this modal expects from its parent (AdminDash)
interface ResourceFormModalProps {
  show: boolean; // Controls whether the modal is visible
  onHide: () => void; // Called when the modal is closed
  onSave: (resource: Resource, index?: number) => void; // Called on form submit
  editIndex?: number; // If defined → we’re editing an existing resource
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

  // useEffect runs when `initial` or `show` changes
  // → pre-fills the form when editing, or resets it when adding a new resource
  useEffect(() => {
    if (initial) {
      // Editing mode — load existing resource data
      setForm(initial);
      setTagsInput(initial.tags.join(', ')); // Convert array → comma-separated string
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
      .map((t) => t.trim()) // Remove extra spaces
      .filter((t): t is string => t.length > 0); // Filter out empty strings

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
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            />
          </Form.Group>

          {/* Tags input */}
          <Form.Group className="mb-3">
            <Form.Label>Tags (comma-separated)</Form.Label>
            <Form.Control
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. quiet, whiteboard, TV"
            />
          </Form.Group>

          {/* Availability toggle (switch style) */}
          <Form.Check
            type="switch"
            id="isAvailable"
            label="Available for booking"
            checked={form.isAvailable}
            onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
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

// Export component for use inside AdminDash.tsx
export default ResourceFormModal;
