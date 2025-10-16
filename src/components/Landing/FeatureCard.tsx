import React from 'react';


// interface for the variables the component will receive from its parent
interface FeatureCardProps {
    icon: string;
    title: string;
    description: string;
}


// component definition that takes in the props defined in the interface above
const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4 pt-3">
                    <div className="mb-0">
                        <i className={`bi ${icon} fs-1 text-primary`} aria-hidden="true"></i>
                    </div>
                    <h5 className="card-title mb-3">{title}</h5>
                    <p className="card-text text-muted">{description}</p>
                </div>
            </div>
        </div>
    );
};

export default FeatureCard;
