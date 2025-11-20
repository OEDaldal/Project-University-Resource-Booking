// Displays a list of tags as small, rounded Bootstrap badges.

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="mb-3 ms-2">
      {/* Iterate over each tag in the array and render a styled badge */}
      {tags.map((tag, index) => (
        <span
          key={index} // React key for efficient rendering
          className="badge rounded-pill bg-white text-dark me-1 border"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

// Export component for use in ResourceCard.tsx
export default TagList;
