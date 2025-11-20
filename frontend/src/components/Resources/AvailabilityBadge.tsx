// Color changing badge showing whether a resource is available or unavailable.
// The badge color and text update dynamically based on the `available` prop.

// Define an interface for props that this component expects.
// `available` is a boolean that indicates if a resource is currently available or not.
interface AvailabilityBadgeProps {
  available: boolean;
}

// Functional component definition that receives the `available` prop from its parent.
function AvailabilityBadge({ available }: AvailabilityBadgeProps) {
  return (
    <span className={`badge rounded-pill ${available ? 'bg-success' : 'bg-danger'}`}>
      {/* Text content changes dynamically based on the `available` prop */}
      {available ? 'Available' : 'Unavailable'}
    </span>
  );
}

export default AvailabilityBadge;
