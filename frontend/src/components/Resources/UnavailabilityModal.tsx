/**
 * UnavailabilityModal Component
 *
 * This component renders a modal dialog that allows admins to select
 * unavailability dates using a calendar interface.
 *
 * UPDATED:
 * - When `resourceId` is provided (editing an existing resource):
 *   • Adding an entry calls POST /api/resources/:id/unavailability
 *   • Removing an entry with an `id` calls DELETE /api/resources/:id/unavailability/:unavailId
 * - When `resourceId` is null (creating a new resource):
 *   • Changes are kept local; they will be persisted after resource creation.
 */

import { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Calendar from 'react-calendar';
import { api } from '../../api';

interface UnavailabilityEntry {
  id?: number; // optional id from backend
  date: string;
  startTime?: string;
  endTime?: string;
  reason?: string;
}

interface UnavailabilityModalProps {
  show: boolean;
  onHide: () => void;
  onSave: (entry: UnavailabilityEntry) => void;
  onRemove: (updatedDates: UnavailabilityEntry[]) => void;
  existingDates: UnavailabilityEntry[];
  resourceId?: number | null; // null when creating a new resource
}

function UnavailabilityModal({
  show,
  onHide,
  onSave,
  onRemove,
  existingDates,
  resourceId,
}: UnavailabilityModalProps) {
  // Selected date from calendar
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  // Start and end times of unavailability
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  // Reason for unavailability
  const [reason, setReason] = useState('');

  // Local copy of existing unavailability dates
  const [localExistingDates, setLocalExistingDates] = useState<UnavailabilityEntry[]>(
    existingDates || []
  );

  // Sync local existing dates with prop changes
  useEffect(() => {
    setLocalExistingDates(existingDates || []);
  }, [existingDates]);

  // Handle date selection + save
  const handleSave = async () => {
    if (!selectedDate || !startTime || !endTime) {
      alert('Please select a date and time range for unavailability.');
      return;
    }

    const dateStr = selectedDate.toISOString().split('T')[0];

    // Base entry used for frontend
    const newEntry: UnavailabilityEntry = {
      date: dateStr,
      startTime,
      endTime,
      reason: reason.trim(),
    };

    try {
      // If resourceId is present, persist immediately to backend
      if (resourceId) {
        const res = await api.addResourceUnavailability(resourceId, {
          date: dateStr,
          startTime,
          endTime,
          reason: reason.trim(),
        });

        // Attach backend-generated id
        newEntry.id = res.id;
      }

      // Notify parent so it can update form.unavailableDates
      onSave(newEntry);

      // Reset fields
      setSelectedDate(null);
      setStartTime('');
      setEndTime('');
      setReason('');
    } catch (err) {
      console.error('[UnavailabilityModal] Failed to save unavailability:', err);
      alert('Failed to save unavailability. Please try again.');
    }
  };

  // Handle removal of an existing unavailability date
  const handleRemove = async (index: number) => {
    const target = localExistingDates[index];

    // First, if this entry exists in backend, delete it there
    if (resourceId && target?.id) {
      try {
        await api.deleteResourceUnavailability(resourceId, target.id);
      } catch (err) {
        console.error('[UnavailabilityModal] Failed to delete unavailability:', err);
        alert('Failed to delete unavailability. Please try again.');
        return;
      }
    }

    // Then update local state + notify parent
    const updatedDates = localExistingDates.filter((_, i) => i !== index);
    setLocalExistingDates(updatedDates);

    if (onRemove) {
      onRemove(updatedDates);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Set Unavailability</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>Select a date and time range to mark this resource as unavailable.</p>
        <Calendar
          onChange={(value) => {
            if (value instanceof Date) {
              setSelectedDate(value);
            }
          }}
          value={selectedDate}
        />

        <div className="d-flex gap-2 mt-3">
          <Form.Group className="flex-fill">
            <Form.Label>Start Time</Form.Label>
            <Form.Control
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="flex-fill">
            <Form.Label>End Time</Form.Label>
            <Form.Control
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </Form.Group>
        </div>

        <Form.Group className="mt-3">
          <Form.Label>Reason</Form.Label>
          <Form.Control
            type="text"
            placeholder="Blackout, Holiday, etc."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </Form.Group>

        {localExistingDates?.length > 0 && (
          <div className="mt-3">
            <h6>Existing Unavailability Dates:</h6>
            <ul className="list-group">
              {localExistingDates.map((d, i) => (
                <li
                  key={d.id ?? `${d.date}-${i}`}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    {d.date} - {d.reason} - {d.startTime} - {d.endTime}
                  </span>
                  <Button size="sm" variant="outline-danger" onClick={() => handleRemove(i)}>
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
        <Button variant="warning" onClick={handleSave}>
          Add Unavailability
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default UnavailabilityModal;
