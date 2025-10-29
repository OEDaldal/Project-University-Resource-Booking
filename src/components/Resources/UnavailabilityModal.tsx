/**
 * UnavailabilityModal Component
 *
 * This component renders a modal dialog that allows admins to select
 * unavailability dates using a calendar interface.
 */

import {useState, useEffect} from 'react';
import {Modal, Button, Form} from 'react-bootstrap';
import Calendar from 'react-calendar';

interface UnavailabilityModalProps {
  show: boolean;
  onHide: () => void;
  onSave: (entry: { date: string; startTime?: string; endTime?: string; reason?: string }) => void;
  onRemove: (updatedDates: { date: string; startTime?: string; endTime?: string; reason?: string }[]) => void;
  existingDates: { date: string; startTime?: string; endTime?: string; reason?: string }[];
}

function UnavailabilityModal({ show, onHide, onSave, onRemove, existingDates } : UnavailabilityModalProps) {

  // Selected date from calendar
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  // Start and end times of unavailability
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  // Reason for unavailability
  const [reason, setReason] = useState("");

  // Local copy of existing unavailability dates
  const [localExistingDates, setLocalExistingDates] = useState(existingDates || []);
  // Sync local existing dates with prop changes
  useEffect(() => {
    setLocalExistingDates(existingDates || []);
  }, [existingDates]);

  // Handle date selection from calendar
  const handleSave = () => {
    if (!selectedDate || !startTime || !endTime) {
      alert("Please select a date and time range for unavailability.");
      return;
    }

    const newEntry = {
      date: selectedDate!.toISOString().split('T')[0],
      startTime,
      endTime,
      reason: reason.trim(),
    };
    onSave(newEntry);
    setSelectedDate(null);
    setStartTime("");
    setEndTime("");
    setReason("");
  };

  // Handle removal of an existing unavailability date
  const handleRemove = (index: number) => {
    const updatedDates = localExistingDates.filter((_, i) => i !== index);
    setLocalExistingDates(updatedDates);

    if (onRemove) {
      onRemove(updatedDates);
    }
  };

  return (<Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title>Set Unavailability</Modal.Title>
    </Modal.Header>

    <Modal.Body>
      <p>Select a date and time range to mark this resource as unavailable.</p>
      <Calendar onChange={(value) => {
        if (value instanceof Date) {
          setSelectedDate(value);
        }
      }} value={selectedDate} />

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
          <ul className='list-group'>
            {localExistingDates.map((d, i) => (
              <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                <span>{d.date} - {d.reason} - {d.startTime} - {d.endTime}</span>
                <Button size="sm" variant="outline-danger" onClick={() => handleRemove(i)}>Remove</Button>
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

  </Modal>);
}

export default UnavailabilityModal;