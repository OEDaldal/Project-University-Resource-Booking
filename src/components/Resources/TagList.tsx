/**
 * TagList
 * - Displays a list of tags as small, rounded Bootstrap badges.
 * - Used to describe a resource's features or attributes (e.g., "Quiet", "Whiteboard", "Air Conditioned").
 *
 * Usage:
 * - Used inside ResourceCard.tsx to show the tags of each resource.
 * - Appears in both AdminDash and UserDash indirectly through ResourceCard → ResourceSection.
 *
 * Notes:
 * - Purely visual component — receives an array of tag strings and maps them into styled badge elements.
 * - Does not handle adding or editing tags; this is managed via ResourceFormModal.tsx.
 */

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="mb-3">
      {/* Iterate over each tag in the array and render a styled badge */}
      {tags.map((tag, index) => (
        <span
          key={index} // React key for efficient rendering
          className="badge rounded-pill bg-white text-dark me-1 border"
          // Bootstrap badge styling:
          // - rounded-pill: gives oval shape
          // - bg-white & text-dark: subtle look matching the card design
          // - me-1: small margin to space tags apart
          // - border: light outline for contrast
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

// Export component for use in ResourceCard.tsx
export default TagList;
