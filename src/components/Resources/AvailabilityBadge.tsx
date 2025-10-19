/**
 * AvailabilityBadge
 * - Displays a small color-coded badge showing whether a resource is available or unavailable.
 * - The badge color and text update dynamically based on the `available` prop.
 *
 * Usage:
 * - Used inside ResourceCard.tsx to visually indicate the availability status of each resource.
 *
 * Notes:
 * - Accepts a single boolean prop `available` from the parent component.
 * - Dynamically switches Bootstrap classes: `bg-success` for available and `bg-danger` for unavailable.
 * - Purely presentational; does not manage state or logic internally.
 */

// Define an interface (type contract) for props that this component expects.
// `available` is a boolean that indicates if a resource is currently available or not.
interface AvailabilityBadgeProps {
  available: boolean;
}

// Functional component definition that receives the `available` prop from its parent.
function AvailabilityBadge({ available }: AvailabilityBadgeProps) {
  return (
    // `span` element styled as a Bootstrap "badge" (small label-like UI element)
    // - `rounded-pill` makes the badge capsule-shaped
    // - We use a JavaScript template literal to toggle the background color:
    //   `bg-success` (green) if available = true, otherwise `bg-danger` (red)
    <span className={`badge rounded-pill ${available ? 'bg-success' : 'bg-danger'}`}>
      {/* The text content also changes dynamically based on the `available` prop */}
      {available ? 'Available' : 'Unavailable'}
    </span>
  );
}

// Export this component as the default export so it can be imported elsewhere (like in ResourceCard.tsx)
export default AvailabilityBadge;
