/**
 * FeaturesSection
 * - Displays a grid of key features offered by the platform
 * - Uses multiple FeatureCard components to present icons, titles, and descriptions
 * - Serves as the main “Why use this app” section of the landing page
 *
 * Notes:
 * - The features are stored in a local array (static data for now).
 * - Uses Bootstrap grid for responsive alignment across devices.
 */

import React from 'react';
// Imports React to define a functional component.

import FeatureCard from './FeatureCard';
// Imports the FeatureCard component, which displays each individual feature box
// (icon + title + description). This keeps code reusable and clean.

// Here we define an array of objects — each object represents one feature card.
// These will later be looped through (with .map) to dynamically generate FeatureCard components.
const features = [
  {
    icon: 'bi-calendar-check', // Bootstrap Icon class for a calendar with a check mark
    title: 'Easy Booking', // The title text shown on the feature card
    description:
      'Book resources in just a few clicks. View real-time availability and reserve your spot instantly.', // Short descriptive text
  },
  {
    icon: 'bi-clock', // Bootstrap Icon class for a clock symbol
    title: 'Smart Scheduling',
    description:
      'Choose your preferred time slots and receive instant confirmation. Manage all your bookings in one place.',
  },
  {
    icon: 'bi-geo-alt', // Icon for showing location (a map pin)
    title: 'Find Locations',
    description:
      'Easily locate resources across campus with detailed location information and amenities.',
  },
  {
    icon: 'bi-gear', // Icon for settings/gear (represents admin tools)
    title: 'Admin Controls',
    description:
      'Administrators can manage resources, approve bookings, and monitor usage patterns.',
  },
  {
    icon: 'bi-people', // Icon showing a group of people
    title: 'Collaborative',
    description: 'Perfect for group study sessions, team projects, and collaborative work.',
  },
  {
    icon: 'bi-bell', // Bell icon used for notifications
    title: 'Instant Updates',
    description: 'Get real-time notifications about booking confirmations and status updates.',
  },
];

// The main component: FeaturesSection
// Displays all the features using the FeatureCard component in a grid layout.
const FeaturesSection: React.FC = () => {
  return (
    // The outer <section> defines a distinct part of the page (the features area).
    // py-5 adds vertical padding (Bootstrap spacing utility). bg-light gives it a light background.
    <section className="py-5 bg-light">
      {/* Container centers the content and adds padding for larger screens */}
      <div className="container py-5">
        {/* Section heading */}
        <h2 className="text-center mb-5">Everything You Need to Manage Resources</h2>

        {/* Subtitle text under the main heading */}
        <p className="text-center text-muted mb-5">
          A comprehensive platform for students, faculty, and administrators
        </p>

        {/* Row layout for the grid of features */}
        <div className="row">
          {/* Map over each feature in the array and render a FeatureCard for it */}
          {features.map((feature, index) => (
            // Each FeatureCard gets its own key (React uses this to track list items)
            // and props (icon, title, description)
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

// Export the component so it can be imported in Landing.tsx or other pages
export default FeaturesSection;
