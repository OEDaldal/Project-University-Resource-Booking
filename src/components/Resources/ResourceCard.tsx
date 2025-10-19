/**
 * ResourceCard
 * - Displays detailed information about a single resource (like a room, lab, or gym).
 * - Shows an image, description, tags, availability, and action buttons (Book / Edit / Delete).
 *
 * Usage:
 * - Used inside ResourceSection.tsx to render each individual resource in a grid.
 * - Appears in both:
 *    → UserDash.tsx (user view: MUST IMPLEMENT "Book Now" button)
 * TODO: Enable Book now button to make booking on user Dash
 *    → AdminDash.tsx (admin view: shows "Edit" and "Delete" buttons)
 *
 * Dynamic Behavior:
 * - Determines whether to render the **user view** or **admin view** based on which props
 *   (onBook, onEdit, onDelete) are passed in.
 * - Button styling and interactivity change based on the resource's availability.
 *
 * Notes:
 * - Imports and uses TagList.tsx to display associated resource tags.
 * - Uses AvailabilityBadge.tsx to show real-time availability status.
 * - Purely a presentational component — all data and event handlers come from parent props.
 */

import { Button } from 'react-bootstrap';
// Imports the Bootstrap Button component for consistent styling.

import TagList from './TagList';
// Imports TagList component (used to display resource-related tags such as “Sports” or “Study”).

import AvailabilityBadge from './AvailabilityBadge';
// Imports AvailabilityBadge to visually indicate if the resource is available or unavailable.

// Defines the shape of data (props) the component receives from its parent.
interface ResourceCardProps {
  title: string; // Resource name (e.g., "Library Room A")
  category: string; // Category of the resource (e.g., "Study Room", "Lab")
  tags: string[]; // Array of descriptive tags related to the resource
  capacity: number; // How many people the resource can accommodate
  imageUrl: string; // Path or URL to display the resource image
  location: string; // Location string (e.g., "Building A, Floor 2")
  isAvailable: boolean; // Whether the resource is currently available for booking
  description: string; // Short text description of the resource
  onBook?: () => void; // Optional: triggers booking flow (used in UserDash)
  onEdit?: () => void; // Optional: opens edit modal (used in AdminDash)
  onDelete?: () => void; // Optional: deletes resource (used in AdminDash)
}

// Functional component definition
function ResourceCard({
  title,
  category,
  tags,
  capacity,
  imageUrl,
  location,
  isAvailable,
  description,
  onBook,
  onEdit,
  onDelete,
}: ResourceCardProps) {
  // Determine whether this card is shown in admin mode.
  // If either edit or delete handlers exist, it’s an admin view.
  const isAdminView = !!(onEdit || onDelete);

  return (
    <div className="resource-card card shadow-sm border-0 h-100">
      {/* ---------- IMAGE SECTION ---------- */}
      <div className="position-relative">
        <img
          src={imageUrl} // Displays the resource image
          alt={title} // Accessibility label for the image
          className="img-fluid rounded-top"
          style={{ objectFit: 'cover', height: '180px', width: '100%' }}
        />
        {/* Overlayed Availability Badge in the top-right corner of the image */}
        <div className="position-absolute top-0 end-0 m-2">
          <AvailabilityBadge available={isAvailable} />
        </div>
      </div>

      {/* ---------- CARD BODY SECTION ---------- */}
      <div className="card-body d-flex flex-column">
        {/* Title and category */}
        <h5 className="card-title mb-1">{title}</h5>
        <h6 className="text-muted mb-2">{category}</h6>

        {/* Description (smaller, muted text) */}
        <p className="small text-secondary mb-2">{description}</p>

        {/* Location and capacity info with Bootstrap icons */}
        <p className="bi-geo-alt small mb-1"> {location}</p>
        <p className="bi-people small mb-3"> Capacity: {capacity}</p>

        {/* Tags displayed using the imported TagList component */}
        <TagList tags={tags} />

        {/* Spacer pushes action buttons to the bottom of the card */}
        <div className="mt-auto">
          {/* ---------- USER VIEW ---------- */}
          {onBook && !isAdminView && (
            <Button
              className="w-100 mt-3"
              variant={isAvailable ? 'primary' : 'secondary'} // Primary = available, greyed out if unavailable
              onClick={onBook} // Click triggers booking
              disabled={!isAvailable} // Disabled when resource is unavailable
            >
              {isAvailable ? 'Book Now' : 'Unavailable'}
            </Button>
          )}

          {/* ---------- ADMIN VIEW ---------- */}
          {isAdminView && (
            <div className="d-flex justify-content-between mt-3">
              {/* Edit button (only shown if onEdit was passed in) */}
              {onEdit && (
                <Button variant="outline-dark" size="sm" onClick={onEdit} className="w-50 me-1">
                  Edit
                </Button>
              )}
              {/* Delete button (only shown if onDelete was passed in) */}
              {onDelete && (
                <Button variant="danger" size="sm" onClick={onDelete} className="w-50 ms-1">
                  Delete
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Export component so it can be used in ResourceSection.tsx (which maps over resources).
export default ResourceCard;
