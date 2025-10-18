// A small section that shows the availability of the resource

// interface for the variables the component will receive from its parent
interface AvailabilityBadgeProps {
    available: boolean;
}

function AvailabilityBadge({ available }: AvailabilityBadgeProps) {
    return (
        <span className={`badge rounded-pill ${available ? 'bg-success' : 'bg-danger'}`}>
            {available ? 'Available' : 'Unavailable'}
        </span>
    );
}

export default AvailabilityBadge;