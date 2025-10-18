// The display of a single resource card for any of the resources in the user dashboard.
// It should have sections such as: image, type, capacity, tags, "Book Now" button etc.

import AvailabilityBadge from './AvailabilityBadge';
import TagList from './TagList';

// interface for the variables the component will receive from its parent
interface ResourceCardProps {
    title: string;
    category: string;
    tags: string[];
    capacity: number;
    imageUrl: string;
    location: string;
    isAvailable: boolean;
    description: string;
    onBook?: () => void;
}

function ResourceCard({ title, category, tags, capacity, imageUrl, location, isAvailable, description, onBook, }: ResourceCardProps) {
    return (
        <div className="resource-card">
          <img src={imageUrl} alt={title} className="img-fluid rounded-top" />
          <AvailabilityBadge available={isAvailable} />
          <h5>{title}</h5>
          <h6>{category}</h6>
          <p>{description}</p>
          <p className="bi-geo-alt"> {location}</p>
          <p className="bi-people"> Capacity: {capacity}</p>
          <TagList tags={tags} />
          <button className="btn btn-primary" onClick={onBook} disabled={!isAvailable}>
            {isAvailable ? 'Book Now' : 'Unavailable'}
          </button>
        </div>
    );
}

export default ResourceCard;