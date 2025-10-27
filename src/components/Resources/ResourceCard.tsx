// Displays detailed information about a single resource

import { Button } from 'react-bootstrap';
import TagList from './TagList';
import AvailabilityBadge from './AvailabilityBadge';

// Defines the props the component receives from its parent.
interface ResourceCardProps {
  title: string;
  category: string;
  tags: string[];
  capacity: number;
  imageUrl: string;
  location: string;
  isAvailable: boolean;
  description: string;
  onBook?: () => void; //  triggers booking flow (used in UserDash)
  onEdit?: () => void; //  opens edit modal (used in AdminDash)
  onDelete?: () => void; // deletes resource (used in AdminDash)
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
          src={imageUrl}
          alt={title}
          className="img-fluid rounded-top"
          style={{ objectFit: 'cover', height: '180px', width: '100%' }}
        />
        {/* Overlayed Availability Badge in the top-right corner of the image */}
        <div className="position-absolute top-0 end-0 m-2">
          <AvailabilityBadge available={isAvailable}/>
        </div>
      </div>

      {/* ---------- CARD BODY SECTION ---------- */}
      <div className="card-body d-flex flex-column">
        {/* Title and category */}
        <h5 className="card-title mb-1 ms-2">{title}</h5>
        <h6 className="text-muted mb-4 ms-2">{category}</h6>

        {/* Description (smaller, muted text) */}
        <p className="small text-secondary 3 ms-2">{description}</p>

        {/* Location and capacity info */}
        <p className="bi-geo-alt small mb-1 ms-2"> {location}</p>
        <p className="bi-people small mb-3 ms-2"> Capacity: {capacity}</p>

        {/* Tags displayed  */}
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

export default ResourceCard;
