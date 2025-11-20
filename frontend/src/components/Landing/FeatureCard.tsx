//Displays a single feature item with an icon, title, and short description

import React from 'react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 border-0 shadow-sm">
        {/* Card content area */}
        <div className="card-body p-4 pt-3">
          {/* Icon wrapper */}
          <div className="mb-0">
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
