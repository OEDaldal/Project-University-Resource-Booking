// Displays a grid of key features offered by the platform as  multiple FeatureCard components

import React from 'react';
import FeatureCard from './FeatureCard';

const features = [
  {
    icon: 'bi-calendar-check',
    title: 'Easy Booking',
    description:
      'Book resources in just a few clicks. View real-time availability and reserve your spot instantly.', // Short descriptive text
  },
  {
    icon: 'bi-clock',
    title: 'Smart Scheduling',
    description:
      'Choose your preferred time slots and receive instant confirmation. Manage all your bookings in one place.',
  },
  {
    icon: 'bi-geo-alt',
    title: 'Find Locations',
    description:
      'Easily locate resources across campus with detailed location information and amenities.',
  },
  {
    icon: 'bi-gear',
    title: 'Admin Controls',
    description:
      'Administrators can manage resources, approve bookings, and monitor usage patterns.',
  },
  {
    icon: 'bi-people',
    title: 'Collaborative',
    description: 'Perfect for group study sessions, team projects, and collaborative work.',
  },
  {
    icon: 'bi-bell',
    title: 'Instant Updates',
    description: 'Get real-time notifications about booking confirmations and status updates.',
  },
];

// Displays all the features using the FeatureCard component in a grid layout.
const FeaturesSection: React.FC = () => {
  return (
    <section className="py-5 bg-light">
      {/* Container centers the content and adds padding for larger screens */}
      <div className="container py-5">
        <h2 className="text-center mb-5">Everything You Need to Manage Resources</h2>
        {/* Subtitle text under the main heading */}
        <p className="text-center text-muted mb-5">
          A comprehensive platform for students, faculty, and administrators
        </p>

        {/* Row layout for the grid of features */}
        <div className="row">
          {/* Map over each feature in the array and render a FeatureCard for it */}
          {features.map((feature, index) => (
            // Each FeatureCard gets its own key (React uses this to track list items) and props
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
