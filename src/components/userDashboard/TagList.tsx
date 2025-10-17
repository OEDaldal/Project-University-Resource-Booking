// The tags that are displayed inside the resource cards on the user dashboard

function TagList({ tags }: { tags: string[] }) {
    return (
        <div className="mb-3">
            {tags.map((tag, index) => (
                <span key={index} className="badge rounded-pill bg-white text-dark me-1 border">
                    {tag}
                </span>
            ))}
        </div>
    );
}

export default TagList;