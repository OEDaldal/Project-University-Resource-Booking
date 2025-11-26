// Displays detailed information about a single resource

import { Button } from 'react-bootstrap';
import TagList from './TagList';
import AvailabilityBadge from './AvailabilityBadge';
import { useState } from 'react';
import type { Resource } from '../../context/ResourceTypes';
import BookingRequestModal from './BookingRequestModal';
import { USER_TYPE_KEY } from '../../context/storageKeys.ts';


// Defines the props the component receives from its parent.
interface ResourceCardProps {
  resource: Resource; // The resource data to display
  onBook?: (resource: ResourceCardProps["resource"]) => void; //  triggers booking flow (used in UserDash)
  onEdit?: (resource: ResourceCardProps["resource"]) => void; //  opens edit modal (used in AdminDash)
  onDelete?: (resource: ResourceCardProps["resource"]) => void; // deletes resource (used in AdminDash)
}

// Functional component definition
function ResourceCard({
  resource,
  onEdit,
  onDelete,
}: ResourceCardProps) {

  // Get user type from localStorage to determine view mode
  const userType = localStorage.getItem(USER_TYPE_KEY);

  // Determine whether this card is shown in admin mode.
  // If either edit or delete handlers exist, it’s an admin view.
  const isAdminView = userType?.toLowerCase() === 'admin';

  const [showBookingModal, setShowBookingModal] = useState(false);
  const normalizedTags = Array.isArray(resource.tags) ? resource.tags : [];
  console.log("Tags Received:", resource.tags);

  return (
    <div className="resource-card card shadow-sm border-0 h-100">
      {/* ---------- IMAGE SECTION ---------- */}
      <div className="position-relative">
        <img
          src={`/resource-images/${resource.imageUrl}`}
          alt={resource.title}
          className="img-fluid rounded-top"
          style={{ objectFit: 'cover', height: '180px', width: '100%' }}
        />
        {/* Overlayed Availability Badge in the top-right corner of the image */}
        <div className="position-absolute top-0 end-0 m-2">
          <AvailabilityBadge available={resource.isAvailable}/>
        </div>
      </div>

      {/* ---------- CARD BODY SECTION ---------- */}
      <div className="card-body d-flex flex-column">
        {/* Title and category */}
        <h5 className="card-title mb-1 ms-2">{resource.title}</h5>
        <h6 className="text-muted mb-4 ms-2">{resource.category}</h6>

        {/* Description (smaller, muted text) */}
        <p className="small text-secondary 3 ms-2">{resource.description}</p>

        {/* Location and capacity info */}
        <p className="bi-geo-alt small mb-1 ms-2"> {resource.location}</p>
        <p className="bi-people small mb-3 ms-2"> Capacity: {resource.capacity}</p>

        {/* Tags displayed  */}
        <TagList tags={normalizedTags} />

        {/* Spacer pushes action buttons to the bottom of the card */}
        <div className="mt-auto">
          {/* ---------- USER VIEW ---------- */}
          {!isAdminView && (
            <Button
              variant="primary"
              disabled={!resource.isAvailable}
              onClick={() => setShowBookingModal(true)}
            >
              {resource.isAvailable ? "Book Now" : "Unavailable"}
            </Button>


          )}

          <BookingRequestModal
            show={showBookingModal}
            onHide={() => setShowBookingModal(false)}
            resource={resource}
          />

          {/* ---------- ADMIN VIEW ---------- */}
          {isAdminView && (
            <div className="d-flex justify-content-between mt-3">
              {/* Edit button (only shown if onEdit was passed in) */}
              {onEdit && (
                <Button variant="outline-dark" size="sm" onClick={() => onEdit(resource)} className="w-50 me-1">
                  Edit
                </Button>
              )}
              {/* Delete button (only shown if onDelete was passed in) */}
              {onDelete && (
                <Button variant="danger" size="sm" onClick={() => onDelete(resource)} className="w-50 ms-1">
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

export default ResourceCard;
