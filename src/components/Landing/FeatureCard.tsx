/**
 * FeatureCard
 * - Displays a single feature item with an icon, title, and short description
 * - Used by the FeaturesSection component to showcase platform highlights
 * - Keeps layout consistent and reusable for multiple feature entries
 *
 * Notes:
 * - Accepts Bootstrap icon classes for flexibility in visual representation.
 * - Designed as a pure presentational component (no internal state or logic).
 */

import React from 'react';
// Import React so we can define and render a functional component.

interface FeatureCardProps {
  icon: string; // The Bootstrap icon class name
  title: string; // The feature title text
  description: string; // The short descriptive paragraph for the feature
}
// Defines the TypeScript interface for the props (the expected structure) that this component expects.
// This ensures that when you use <FeatureCard />, you must pass icon, title, and description as strings.

// The FeatureCard component
// React.FC<FeatureCardProps> means it's a React Functional Component using the FeatureCardProps interface.
const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  // The curly braces { icon, title, description } “destructure” props,
  // so you can use them directly instead of writing props.icon, props.title, etc.

  return (
    // col-md-4 → Bootstrap grid class that makes each card take up 1/3 of the row on medium+ screens
    // mb-4 → adds margin below each card for spacing
    <div className="col-md-4 mb-4">
      {/* Outer Bootstrap card container with shadow and no border */}
      <div className="card h-100 border-0 shadow-sm">
        {/* h-100 → makes all cards equal height
                    border-0 → removes default card border
                    shadow-sm → adds a small drop shadow for subtle depth */}

        {/* Card content area */}
        <div className="card-body p-4 pt-3">
          {/* p-4 adds padding all around, pt-3 adds slightly less padding on top */}

          {/* Icon wrapper */}
          <div className="mb-0">
            {/* The <i> element displays a Bootstrap Icon.
                            The 'bi' class activates Bootstrap Icons.
                            {icon} injects the specific icon name (like 'bi-clock').
                            fs-1 sets the font size large.
                            text-primary colors it blue (Bootstrap’s primary color).
                            aria-hidden hides icon from screen readers since it's decorative. */}
            <i className={`bi ${icon} fs-1 text-primary`} aria-hidden="true"></i>
          </div>

          {/* Card title (feature name) */}
          <h5 className="card-title mb-3">{title}</h5>

          {/* Card description text */}
          <p className="card-text text-muted">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
