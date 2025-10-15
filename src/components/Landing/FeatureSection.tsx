import React from 'react';
import FeatureCard from './FeatureCard';

const FeaturesSection: React.FC = () => {
    const features = [
        {
            icon: 'bi-calendar-check',
            title: 'Easy Booking',
            description: 'Book resources in just a few clicks. View real-time availability and reserve your spot instantly.'
        },
        {
            icon: 'bi-clock',
            title: 'Smart Scheduling',
            description: 'Choose your preferred time slots and receive instant confirmation. Manage all your bookings in one place.'
        },
        {
            icon: 'bi-geo-alt',
            title: 'Find Locations',
            description: 'Easily locate resources across campus with detailed location information and amenities.'
        },
        {
            icon: 'bi-gear',
            title: 'Admin Controls',
            description: 'Administrators can manage resources, approve bookings, and monitor usage patterns.'
        },
        {
            icon: 'bi-people',
            title: 'Collaborative',
            description: 'Perfect for group study sessions, team projects, and collaborative work.'
        },
        {
            icon: 'bi-bell',
            title: 'Instant Updates',
            description: 'Get real-time notifications about booking confirmations and status updates.'
        }
    ];

    return (
        <section className="py-5 bg-light">
            <div className="container py-5">
                <h2 className="text-center mb-5">Everything You Need to Manage Resources</h2>
                <p className="text-center text-muted mb-5">A comprehensive platform for students, faculty, and administrators</p>

                <div className="row">
                    {features.map((feature, index) => (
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
