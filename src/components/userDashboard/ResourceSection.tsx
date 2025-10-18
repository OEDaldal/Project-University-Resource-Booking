// Displays the visible resources in a grid format for the user dashboard.
// Also takes into account of filtering by category and search term.

import ResourceCard from './ResourceCard';
import LibStudyRoom101 from '../../assets/ResourceImages/LibraryStudyRoom101.png';

// interface for the variables the component will receive from its parent
const resources = [
    {
      title: "Library Study Room 101",
      category: "Study Room",
      tags: ["quiet", "group study", "whiteboard", "TV"],
      capacity: 6,
      imageUrl: LibStudyRoom101,
      location: "Library, 1st Floor",
      isAvailable: true,
      description: "A quiet study room equipped with a whiteboard and TV, perfect for group study sessions."
    }
];

function ResourceSection() {
    return (
      <section className="py-5 bg-white">
        <div className="container py-5">

          <div className="row">
            {resources.map((resource, index) => (
              <div className="col-md-5 mb-4" key={index}>
                <ResourceCard
                key={index}
                title={resource.title}
                category={resource.category}
                tags={resource.tags}
                capacity={resource.capacity}
                imageUrl={resource.imageUrl}
                location={resource.location}
                isAvailable={resource.isAvailable}
                description={resource.description}
              /></div>
            ))}
          </div>
        </div>
      </section>
    );
}

export default ResourceSection;