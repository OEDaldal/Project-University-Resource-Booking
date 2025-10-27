/**
 * - Renders a grid of ResourceCard components, one for each resource in the list.
 * - Acts as a shared layout section used by both Admin and User dashboards.
 */

import ResourceCard from './ResourceCard';
import type { Resource } from '../../context/ResourceTypes';

// Props expected from the parent (AdminDash or UserDash)
interface ResourceSectionProps {
  resources: Resource[]; // List of resources to display
  onEdit?: (index: number) => void; // Admin only — triggered when editing
  onDelete?: (index: number) => void; // Admin only — triggered when deleting
  onBook?: (index: number) => void; // User only — triggered when booking
}

// Functional component definition
function ResourceSection({ resources, onEdit, onDelete, onBook }: ResourceSectionProps) {
  return (
    <section className="py-3">
      <div className="row">
        {/* If resources exist, render them in a responsive 3-column grid */}
        {resources.length > 0 ? (
          resources.map((r, index) => (
            <div className="col-md-4 mb-4" key={index}>
              {/* Render individual resource card */}
              <ResourceCard
                {...r} // Spread operator passes all resource fields (title, tags, etc.)
                // Conditional callbacks:
                // If parent provided handlers, wrap them to include the resource index
                onEdit={onEdit ? () => onEdit(index) : undefined}
                onDelete={onDelete ? () => onDelete(index) : undefined}
                onBook={onBook ? () => onBook(index) : undefined}
              />
            </div>
          ))
        ) : (
          // If there are no resources, display a helpful message
          <p className="text-muted text-center">No resources yet. Wait for administrators to add one.</p>
        )}
      </div>
    </section>
  );
}
export default ResourceSection;
